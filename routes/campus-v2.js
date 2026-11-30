// routes/campus-v2.js — MedhaIQ Campus v2 (Phase 1): onboarding, dashboard,
// baseline career-readiness assessment.
//
// Mounted at /campus in server.js. Entirely OFF unless CAMPUS_V2_ENABLED=on:
// with the flag unset the router steps aside and every /campus URL falls
// through to the app's normal 404, so deploying this code changes nothing
// for production users.
//
// Reuses (does not duplicate): requireAuth/requireAuthPage guards (existing
// cookie identity), workspace shell views, db/interview.getUserSessions for a
// READ-ONLY view of interview history. Writes only to the campus_v2 tables.
const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

const { requireAuth, requireAuthPage } = require('../middleware/guards');
const cfg = require('../config/campus-v2');
const store = require('../db/campus-v2');
const { getUserSessions } = require('../db/interview');
const L = require('../services/campus-learning');
const learnDb = require('../db/campus-v2-learning');

router.use((req, res, next) => {
  if (process.env.CAMPUS_V2_ENABLED !== 'on') return next('router');
  next();
});

// Phase 2: learning pathway pages + progress APIs (same flag, same guards).
router.use('/learn', require('./campus-v2-learn'));
router.use('/', require('./campus-v2-career'));

// Burst brake for write endpoints, keyed per user when known (cookie id).
const writeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String((req.user && req.user.id) || req.ip || 'unknown'),
  handler: (_req, res) => res.status(429).json({ error: 'Too many requests. Please try again later.' }),
});

const jsonOnly = (req, res, next) =>
  req.is('application/json') ? next() : res.status(415).json({ error: 'JSON required.' });

function renderError(req, res, tag, err) {
  console.error(`[campus-v2:${tag}]`, err);
  res.status(500).render('error-boundary', { url: req.url, errorMessage: 'Something went wrong. Please try again.' });
}

// ── Pages ──────────────────────────────────────────────────────────────────

router.get('/', requireAuthPage, async (req, res) => {
  try {
    const profile = await store.getProfile(req.user.id);
    if (!profile || !profile.onboarding_completed_at) return res.redirect('/campus/onboarding');

    const [assessment, snapshots, sessions] = await Promise.all([
      store.getLatestAssessment(req.user.id),
      store.getSnapshots(req.user.id, 8),
      getUserSessions(req.user.id, { limit: 3 }).catch(() => []),
    ]);
    // Learning progress (Phase 2). If no content is visible yet (all drafts and
    // preview off) learning is null and the dashboard shows the honest
    // "being prepared" state instead of a progress bar.
    let learning = null;
    const lp = L.getPathway(profile.pathway_key);
    if (lp && lp.modules.length) {
      const [done, passed] = await Promise.all([
        learnDb.getCompletedLessonKeys(req.user.id, lp.key),
        learnDb.getPassedModuleKeys(req.user.id, lp.key),
      ]);
      learning = { pathway: lp, progress: L.computeProgress(lp, done, passed), next: L.nextActivity(lp, done, passed) };
    }
    res.render('campus-dashboard', {
      shellUser: req.user,
      cfg,
      profile,
      learning,
      pathway: cfg.PATHWAYS[profile.pathway_key] || cfg.PATHWAYS[cfg.DEFAULT_PATHWAY_KEY],
      assessment,
      snapshots,
      recentInterviews: sessions,
    });
  } catch (err) {
    renderError(req, res, 'dashboard', err);
  }
});

router.get('/onboarding', requireAuthPage, async (req, res) => {
  try {
    const profile = await store.getProfile(req.user.id);
    res.render('campus-onboarding', { shellUser: req.user, cfg, profile, thisYear: new Date().getFullYear() });
  } catch (err) {
    renderError(req, res, 'onboarding', err);
  }
});

router.get('/assessment', requireAuthPage, async (req, res) => {
  try {
    const profile = await store.getProfile(req.user.id);
    if (!profile || !profile.onboarding_completed_at) return res.redirect('/campus/onboarding');
    res.render('campus-assessment', {
      shellUser: req.user,
      cfg,
      questions: cfg.getPublicQuestions(),
    });
  } catch (err) {
    renderError(req, res, 'assessment', err);
  }
});

// ── API (JSON only; SameSite=Lax cookie auth, as elsewhere in the app) ──────

router.post('/api/profile', requireAuth, writeLimiter, jsonOnly, async (req, res) => {
  const checked = cfg.validateProfileInput(req.body);
  if (!checked.ok) return res.status(400).json({ error: checked.error });
  try {
    await store.upsertProfile(req.user.id, checked.value);
    res.json({ ok: true, next: '/campus/assessment' });
  } catch (err) {
    console.error('[campus-v2:profile]', err);
    res.status(500).json({ error: 'Could not save your profile.' });
  }
});

router.post('/api/assessment', requireAuth, writeLimiter, jsonOnly, async (req, res) => {
  try {
    const profile = await store.getProfile(req.user.id);
    if (!profile || !profile.onboarding_completed_at) {
      return res.status(409).json({ error: 'Complete onboarding first.' });
    }
    const result = cfg.scoreAssessment(req.body && req.body.responses);
    if (!result.ok) return res.status(400).json({ error: result.error });
    await store.saveAssessment(req.user.id, {
      version: cfg.ASSESSMENT_VERSION,
      responses: result.responses,
      dimensionScores: result.dimensionScores,
      overallScore: result.overallScore,
      recommendations: result.recommendations,
    });
    res.json({ ok: true, next: '/campus' });
  } catch (err) {
    console.error('[campus-v2:assessment]', err);
    res.status(500).json({ error: 'Could not save your assessment.' });
  }
});

module.exports = router;
