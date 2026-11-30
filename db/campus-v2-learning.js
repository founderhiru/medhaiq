// db/campus-v2-learning.js — data access for Campus v2 learning progress.
// Reads/writes only the three tables from migration 041. Every query is
// scoped by user_id.
const { pool } = require('./index');

async function getCompletedLessonKeys(userId, pathwayKey) {
  const { rows } = await pool.query(
    'SELECT lesson_key FROM campus_lesson_progress WHERE user_id = $1 AND pathway_key = $2',
    [userId, pathwayKey]
  );
  return new Set(rows.map((r) => r.lesson_key));
}

/** Idempotent: completing a lesson twice leaves one row. */
async function markLessonComplete(userId, pathwayKey, lessonKey, version) {
  await pool.query(
    `INSERT INTO campus_lesson_progress (user_id, pathway_key, lesson_key, content_version)
     VALUES ($1,$2,$3,$4)
     ON CONFLICT (user_id, pathway_key, lesson_key) DO NOTHING`,
    [userId, pathwayKey, lessonKey, version]
  );
}

async function unmarkLesson(userId, pathwayKey, lessonKey) {
  await pool.query(
    'DELETE FROM campus_lesson_progress WHERE user_id=$1 AND pathway_key=$2 AND lesson_key=$3',
    [userId, pathwayKey, lessonKey]
  );
}

async function saveQuizAttempt(userId, pathwayKey, moduleKey, version, r) {
  const { rows } = await pool.query(
    `INSERT INTO campus_quiz_attempts
       (user_id, pathway_key, module_key, content_version, answers, correct, total, score_pct, passed)
     VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,$9) RETURNING id, created_at`,
    [userId, pathwayKey, moduleKey, version, JSON.stringify(r.answers), r.correct, r.total, r.scorePct, r.passed]
  );
  return rows[0];
}

/** Module keys the student has passed at least once (best result counts). */
async function getPassedModuleKeys(userId, pathwayKey) {
  const { rows } = await pool.query(
    `SELECT DISTINCT module_key FROM campus_quiz_attempts
     WHERE user_id=$1 AND pathway_key=$2 AND passed = true`,
    [userId, pathwayKey]
  );
  return new Set(rows.map((r) => r.module_key));
}

/** Best score and attempt count per module. */
async function getQuizSummary(userId, pathwayKey) {
  const { rows } = await pool.query(
    `SELECT module_key, MAX(score_pct) AS best, COUNT(*) AS attempts
     FROM campus_quiz_attempts WHERE user_id=$1 AND pathway_key=$2 GROUP BY module_key`,
    [userId, pathwayKey]
  );
  const out = {};
  rows.forEach((r) => { out[r.module_key] = { best: Number(r.best), attempts: Number(r.attempts) }; });
  return out;
}

async function saveExercise(userId, pathwayKey, exerciseKey, version, text) {
  await pool.query(
    `INSERT INTO campus_exercise_submissions (user_id, pathway_key, exercise_key, content_version, response_text)
     VALUES ($1,$2,$3,$4,$5)
     ON CONFLICT (user_id, pathway_key, exercise_key) DO UPDATE SET
       response_text = EXCLUDED.response_text,
       content_version = EXCLUDED.content_version,
       updated_at = NOW()`,
    [userId, pathwayKey, exerciseKey, version, text]
  );
}

async function getExercises(userId, pathwayKey) {
  const { rows } = await pool.query(
    `SELECT exercise_key, response_text, updated_at FROM campus_exercise_submissions
     WHERE user_id=$1 AND pathway_key=$2`,
    [userId, pathwayKey]
  );
  const out = {};
  rows.forEach((r) => { out[r.exercise_key] = r; });
  return out;
}

/** Exercise keys the student has saved a response for. */
async function getExerciseKeys(userId, pathwayKey) {
  const { rows } = await pool.query(
    'SELECT exercise_key FROM campus_exercise_submissions WHERE user_id=$1 AND pathway_key=$2',
    [userId, pathwayKey]
  );
  return new Set(rows.map((r) => r.exercise_key));
}

module.exports = {
  getExerciseKeys,
  getCompletedLessonKeys, markLessonComplete, unmarkLesson,
  saveQuizAttempt, getPassedModuleKeys, getQuizSummary,
  saveExercise, getExercises,
};
