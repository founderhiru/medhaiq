// db/campus-v2-learning-migration.js
//
// Migration 041 — MedhaIQ Campus v2, Phase 2 (learning progress). Additive
// only: three NEW tables, no change to any existing table. Content itself
// lives in versioned files (content/campus/), not in the database; these
// tables record only what each student did, tagged with the content version.
//
// Learning data is kept apart from interview data on purpose: nothing here
// references interview_* tables.
//
// REVERSIBLE: `down` drops only these three tables and this migration's row.
//   node db/campus-v2-learning-migration.js down     (needs DATABASE_URL)
// Dropping deletes the student learning records stored here.

const NAME = '041_campus_v2_phase2';

module.exports = {
  name: NAME,
  up: async (c) => {
    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_lesson_progress (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        pathway_key VARCHAR(60) NOT NULL,
        lesson_key VARCHAR(80) NOT NULL,
        content_version VARCHAR(40) NOT NULL,
        completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS campus_lesson_progress_uniq
      ON campus_lesson_progress (user_id, pathway_key, lesson_key)
    `);

    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_quiz_attempts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        pathway_key VARCHAR(60) NOT NULL,
        module_key VARCHAR(80) NOT NULL,
        content_version VARCHAR(40) NOT NULL,
        answers JSONB NOT NULL DEFAULT '{}'::jsonb,
        correct INTEGER NOT NULL,
        total INTEGER NOT NULL,
        score_pct NUMERIC(5,2) NOT NULL,
        passed BOOLEAN NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE INDEX IF NOT EXISTS campus_quiz_attempts_user_idx
      ON campus_quiz_attempts (user_id, pathway_key, module_key, created_at DESC)
    `);

    // Exercise responses are the student's own work, self-assessed. They are
    // evidence for the future Passport, never auto-graded or claimed by AI.
    await c.query(`
      CREATE TABLE IF NOT EXISTS campus_exercise_submissions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        pathway_key VARCHAR(60) NOT NULL,
        exercise_key VARCHAR(80) NOT NULL,
        content_version VARCHAR(40) NOT NULL,
        response_text TEXT NOT NULL,
        submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await c.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS campus_exercise_submissions_uniq
      ON campus_exercise_submissions (user_id, pathway_key, exercise_key)
    `);
    console.log('[migrate] 041: campus v2 phase 2 tables created.');
  },

  down: async (c) => {
    await c.query('DROP TABLE IF EXISTS campus_exercise_submissions');
    await c.query('DROP TABLE IF EXISTS campus_quiz_attempts');
    await c.query('DROP TABLE IF EXISTS campus_lesson_progress');
    await c.query('DELETE FROM _migrations WHERE name = $1', [NAME]);
    console.log('[migrate] 041: campus v2 phase 2 tables dropped.');
  },
};

if (require.main === module) {
  (async () => {
    if (process.argv[2] !== 'down') {
      console.error('Usage: node db/campus-v2-learning-migration.js down');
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
