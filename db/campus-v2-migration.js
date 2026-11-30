// db/campus-v2-migration.js
//
// Migration 040 — MedhaIQ Campus v2, Phase 1 (student profile + baseline
// career-readiness assessment). Additive only: three NEW tables, no change
// to any existing table (users, interview_*, package_*, credit_ledger,
// institutions, campus_* from migration 031 are all untouched).
//
// Backward compatible: nothing in the live app reads these tables unless
// CAMPUS_V2_ENABLED=on (see routes/campus-v2.js).
//
// user_id is INTEGER REFERENCES users(id) — the same type the Campus Ready
// tables in migration 031 use. If a target environment has a different
// users.id type (see migration 032's note), this migration fails inside its
// own transaction and rolls back without affecting anything else.
//
// REVERSIBLE: `down` drops only the three tables created here and removes
// this migration's row. Run manually, staging only:
//   node db/campus-v2-migration.js down
// (requires DATABASE_URL). Dropping deletes any student data stored here.

const NAME = '040_campus_v2_phase1';

module.exports = {
  name: NAME,
  up: async (c) => {
    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_student_profiles (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        education_level VARCHAR(40),
        graduation_year INTEGER,
        branch VARCHAR(120),
        college VARCHAR(255),
        university VARCHAR(255),
        current_skills JSONB NOT NULL DEFAULT '[]'::jsonb,
        target_role VARCHAR(120),
        career_interests JSONB NOT NULL DEFAULT '[]'::jsonb,
        pathway_key VARCHAR(60),
        onboarding_completed_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS campus_student_profiles_user_idx
      ON campus_student_profiles (user_id)
    `);

    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_readiness_assessments (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        kind VARCHAR(20) NOT NULL DEFAULT 'baseline',
        content_version VARCHAR(40) NOT NULL,
        responses JSONB NOT NULL DEFAULT '{}'::jsonb,
        dimension_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
        overall_score NUMERIC(5,2),
        recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
        completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE INDEX IF NOT EXISTS campus_readiness_assessments_user_idx
      ON campus_readiness_assessments (user_id, completed_at DESC)
    `);

    // One row per completed assessment, kept separately so the history view
    // and the future Career Readiness Passport read a stable shape even if
    // assessment content changes version. Never mixed with interview scores.
    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_readiness_snapshots (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        assessment_id INTEGER REFERENCES campus_readiness_assessments(id) ON DELETE SET NULL,
        overall_score NUMERIC(5,2),
        dimension_scores JSONB NOT NULL DEFAULT '{}'::jsonb,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE INDEX IF NOT EXISTS campus_readiness_snapshots_user_idx
      ON campus_readiness_snapshots (user_id, created_at DESC)
    `);
    console.log('[migrate] 040: campus v2 phase 1 tables created.');
  },

  down: async (c) => {
    await c.query('DROP TABLE IF EXISTS campus_readiness_snapshots');
    await c.query('DROP TABLE IF EXISTS campus_readiness_assessments');
    await c.query('DROP TABLE IF EXISTS campus_student_profiles');
    await c.query('DELETE FROM _migrations WHERE name = $1', [NAME]);
    console.log('[migrate] 040: campus v2 phase 1 tables dropped.');
  },
};

// Manual rollback runner: `node db/campus-v2-migration.js down`
if (require.main === module) {
  (async () => {
    if (process.argv[2] !== 'down') {
      console.error('Usage: node db/campus-v2-migration.js down');
      process.exit(1);
    }
    try { require('dotenv').config({ path: '.env' }); } catch (_) { /* no-op */ }
    if (!process.env.DATABASE_URL) { console.error('DATABASE_URL not set'); process.exit(1); }
    const { Pool } = require('pg');
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await module.exports.down(client);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('Rollback failed:', err.message);
      process.exitCode = 1;
    } finally {
      client.release();
      await pool.end();
    }
  })();
}
