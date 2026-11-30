// db/campus-v2.js — data access for MedhaIQ Campus v2 (Phase 1).
// Reads/writes ONLY the three campus_v2 tables from migration 040.
// Every query is scoped by user_id; there is no cross-user read here.
const { pool } = require('./index');

async function getProfile(userId) {
  const { rows } = await pool.query(
    'SELECT * FROM campus_student_profiles WHERE user_id = $1',
    [userId]
  );
  return rows[0] || null;
}

async function upsertProfile(userId, v) {
  const { rows } = await pool.query(
    `INSERT INTO campus_student_profiles
       (user_id, education_level, graduation_year, branch, college, university,
        current_skills, target_role, career_interests, pathway_key, onboarding_completed_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9::jsonb,$10, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       education_level = EXCLUDED.education_level,
       graduation_year = EXCLUDED.graduation_year,
       branch = EXCLUDED.branch,
       college = EXCLUDED.college,
       university = EXCLUDED.university,
       current_skills = EXCLUDED.current_skills,
       target_role = EXCLUDED.target_role,
       career_interests = EXCLUDED.career_interests,
       pathway_key = EXCLUDED.pathway_key,
       onboarding_completed_at = COALESCE(campus_student_profiles.onboarding_completed_at, NOW()),
       updated_at = NOW()
     RETURNING *`,
    [
      userId, v.educationLevel, v.graduationYear, v.branch, v.college, v.university || null,
      JSON.stringify(v.currentSkills), v.targetRole, JSON.stringify(v.careerInterests), v.pathwayKey,
    ]
  );
  return rows[0];
}

/** Stores a completed assessment and its snapshot in one transaction. */
async function saveAssessment(userId, { version, responses, dimensionScores, overallScore, recommendations }) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const a = await client.query(
      `INSERT INTO campus_readiness_assessments
         (user_id, kind, content_version, responses, dimension_scores, overall_score, recommendations)
       VALUES ($1,'baseline',$2,$3::jsonb,$4::jsonb,$5,$6::jsonb)
       RETURNING *`,
      [userId, version, JSON.stringify(responses), JSON.stringify(dimensionScores), overallScore, JSON.stringify(recommendations)]
    );
    await client.query(
      `INSERT INTO campus_readiness_snapshots (user_id, assessment_id, overall_score, dimension_scores)
       VALUES ($1,$2,$3,$4::jsonb)`,
      [userId, a.rows[0].id, overallScore, JSON.stringify(dimensionScores)]
    );
    await client.query('COMMIT');
    return a.rows[0];
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function getLatestAssessment(userId) {
  const { rows } = await pool.query(
    `SELECT * FROM campus_readiness_assessments
     WHERE user_id = $1 ORDER BY completed_at DESC, id DESC LIMIT 1`,
    [userId]
  );
  return rows[0] || null;
}

async function getSnapshots(userId, limit = 10) {
  const { rows } = await pool.query(
    `SELECT id, overall_score, dimension_scores, created_at
     FROM campus_readiness_snapshots
     WHERE user_id = $1 ORDER BY created_at DESC, id DESC LIMIT $2`,
    [userId, limit]
  );
  return rows;
}

module.exports = { getProfile, upsertProfile, saveAssessment, getLatestAssessment, getSnapshots };
