// routes/campus-v2-learn.js — MedhaIQ Campus v2 Phase 2: learning pathway pages
// and progress APIs. Mounted by routes/campus-v2.js at /campus/learn, AFTER
// that router's feature-flag check, so it is inert unless CAMPUS_V2_ENABLED=on.
//
// Scores here are LEARNING scores (quizzes). They are never combined with, or
// written into, interview scores. Quiz marking is server-side; the browser
// never receives answer keys before submission.
const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const { requireAuth, requireAuthPage } = require('../middleware/guards');
const L = require('../services/campus-learning');
const learnDb = require('../db/campus-v2-learning');
const store = require('../db/campus-v2');

const writeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, max: 200, standardHeaders: true, legacyHeaders: false,
  keyGenerator: (req) => String((req.user && req.user.id) || req.ip || 'unknown'),
  handler: (_req, res) => res.status(429).json({ error: 'Too many requests. Please try again later.' }),
});
const jsonOnly = (req, res, next) =>
  req.is('application/json') ? next() : res.status(415).json({ error: 'JSON required.' });

const MAX_EXERCISE_CHARS = 8000;

function notFound(res) {
  return res.status(404).send('Not found');
}
function renderError(req, res, tag, err) {
  console.error(`[campus-v2-learn:${tag}]`, err);
  res.status(500).render('error-boundary', { url: req.url, errorMessage: 'Something went wrong. Please try again.' });
}

/** Loads the student's pathway, progress and profile, or redirects. */
async function loadContext(req, res) {
  const profile = await store.getProfile(req.user.id);
  if (!profile || !profile.onboarding_completed_at) { res.redirect('/campus/onboarding'); return null; }
  const pathway = L.getPathway(profile.pathway_key);
  if (!pathway) { res.redirect('/campus'); return null; }
  const [done, passed] = await Promise.all([
    learnDb.getCompletedLessonKeys(req.user.id, pathway.key),
    learnDb.getPassedModuleKeys(req.user.id, pathway.key),
  ]);
  return { profile, pathway, done, passed, progress: L.computeProgress(pathway, done, passed) };
}

const base = { SOURCES: L.SOURCES, passPercent: L.QUIZ_PASS_PERCENT };

// ── Pages ──────────────────────────────────────────────────────────────────

router.get('/', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const quizSummary = await learnDb.getQuizSummary(req.user.id, ctx.pathway.key);
    res.render('campus-learn-pathway', {
      ...base, shellUser: req.user, pathway: ctx.pathway, progress: ctx.progress,
      next: L.nextActivity(ctx.pathway, ctx.done, ctx.passed), quizSummary,
    });
  } catch (err) { renderError(req, res, 'pathway', err); }
});

router.get('/syllabus', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const exKeys = await learnDb.getExerciseKeys(req.user.id, ctx.pathway.key);
    const syllabus = L.buildSyllabus(ctx.pathway, ctx.done, ctx.passed, exKeys);
    res.render('campus-learn-syllabus', {
      ...base, shellUser: req.user, pathway: ctx.pathway, syllabus, progress: ctx.progress,
    });
  } catch (err) { renderError(req, res, 'syllabus', err); }
});

router.get('/:module', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const module_ = L.findModule(ctx.pathway, req.params.module);
    if (!module_) return notFound(res);
    const [exercises, quizSummary] = await Promise.all([
      learnDb.getExercises(req.user.id, ctx.pathway.key),
      learnDb.getQuizSummary(req.user.id, ctx.pathway.key),
    ]);
    res.render('campus-learn-module', {
      ...base, shellUser: req.user, pathway: ctx.pathway, module: module_,
      done: ctx.done, passed: ctx.passed, modProgress: ctx.progress.modules.find((m) => m.key === module_.key),
      exercises, quiz: quizSummary[module_.key] || null,
    });
  } catch (err) { renderError(req, res, 'module', err); }
});

router.get('/:module/quiz', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const module_ = L.findModule(ctx.pathway, req.params.module);
    if (!module_) return notFound(res);
    res.render('campus-learn-quiz', {
      ...base, shellUser: req.user, pathway: ctx.pathway, module: module_, questions: L.getPublicQuiz(module_),
    });
  } catch (err) { renderError(req, res, 'quiz', err); }
});

router.get('/:module/:lesson', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const module_ = L.findModule(ctx.pathway, req.params.module);
    if (!module_) return notFound(res);
    const found = L.findLesson(module_, req.params.lesson);
    if (!found) return notFound(res);
    res.render('campus-learn-lesson', {
      ...base, shellUser: req.user, pathway: ctx.pathway, module: module_,
      lesson: found.lesson, prev: found.prev, next: found.next, completed: ctx.done.has(found.lesson.key),
    });
  } catch (err) { renderError(req, res, 'lesson', err); }
});

// ── API (JSON only) ────────────────────────────────────────────────────────

async function resolveApi(req, res) {
  const profile = await store.getProfile(req.user.id);
  if (!profile || !profile.onboarding_completed_at) { res.status(409).json({ error: 'Complete onboarding first.' }); return null; }
  const pathway = L.getPathway(profile.pathway_key);
  if (!pathway) { res.status(404).json({ error: 'Pathway not available.' }); return null; }
  return { profile, pathway };
}

router.post('/api/lesson-complete', requireAuth, writeLimiter, jsonOnly, async (req, res) => {
  try {
    const ctx = await resolveApi(req, res); if (!ctx) return;
    const { moduleKey, lessonKey, completed } = req.body || {};
    const m = L.findModule(ctx.pathway, String(moduleKey));
    if (!m || !L.findLesson(m, String(lessonKey))) return res.status(404).json({ error: 'Lesson not found.' });
    if (completed === false) await learnDb.unmarkLesson(req.user.id, ctx.pathway.key, lessonKey);
    else await learnDb.markLessonComplete(req.user.id, ctx.pathway.key, lessonKey, ctx.pathway.version);
    res.json({ ok: true });
  } catch (err) {
    console.error('[campus-v2-learn:lesson-complete]', err);
    res.status(500).json({ error: 'Could not save progress.' });
  }
});

router.post('/api/quiz', requireAuth, writeLimiter, jsonOnly, async (req, res) => {
  try {
    const ctx = await resolveApi(req, res); if (!ctx) return;
    const { moduleKey, answers } = req.body || {};
    const m = L.findModule(ctx.pathway, String(moduleKey));
    if (!m) return res.status(404).json({ error: 'Module not found.' });
    const result = L.scoreQuiz(m, answers);
    if (!result.ok) return res.status(400).json({ error: result.error });
    await learnDb.saveQuizAttempt(req.user.id, ctx.pathway.key, m.key, ctx.pathway.version, result);
    res.json({
      ok: true, correct: result.correct, total: result.total, scorePct: result.scorePct,
      passed: result.passed, passPercent: L.QUIZ_PASS_PERCENT, results: result.results,
    });
  } catch (err) {
    console.error('[campus-v2-learn:quiz]', err);
    res.status(500).json({ error: 'Could not save your quiz.' });
  }
});

router.post('/api/exercise', requireAuth, writeLimiter, jsonOnly, async (req, res) => {
  try {
    const ctx = await resolveApi(req, res); if (!ctx) return;
    const { moduleKey, exerciseKey, response } = req.body || {};
    const m = L.findModule(ctx.pathway, String(moduleKey));
    if (!m || !m.exercises.some((e) => e.key === exerciseKey)) return res.status(404).json({ error: 'Exercise not found.' });
    const text = typeof response === 'string' ? response.trim() : '';
    if (text.length < 20) return res.status(400).json({ error: 'Please write a fuller response (at least 20 characters).' });
    if (text.length > MAX_EXERCISE_CHARS) return res.status(400).json({ error: `Please keep your response under ${MAX_EXERCISE_CHARS} characters.` });
    await learnDb.saveExercise(req.user.id, ctx.pathway.key, exerciseKey, ctx.pathway.version, text);
    res.json({ ok: true });
  } catch (err) {
    console.error('[campus-v2-learn:exercise]', err);
    res.status(500).json({ error: 'Could not save your response.' });
  }
});

module.exports = router;
