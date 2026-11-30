// routes/campus-v2-career.js — MedhaIQ Campus v2: global certifications and
// interview preparation. Mounted by routes/campus-v2.js, so it is inert unless
// CAMPUS_V2_ENABLED=on. Read-only pages: no writes, no AI calls, no changes to
// the interview engine. Interview practice happens in the normal /interview
// setup, using the role title and job description shown here.
const express = require('express');
const router = express.Router();

const { requireAuthPage } = require('../middleware/guards');
const L = require('../services/campus-learning');
const C = require('../services/campus-career');
const learnDb = require('../db/campus-v2-learning');
const store = require('../db/campus-v2');

function renderError(req, res, tag, err) {
  console.error(`[campus-v2-career:${tag}]`, err);
  res.status(500).render('error-boundary', { url: req.url, errorMessage: 'Something went wrong. Please try again.' });
}

async function loadContext(req, res) {
  const profile = await store.getProfile(req.user.id);
  if (!profile || !profile.onboarding_completed_at) { res.redirect('/campus/onboarding'); return null; }
  const pathway = L.getPathway(profile.pathway_key);
  if (!pathway) { res.redirect('/campus'); return null; }
  const [done, passed] = await Promise.all([
    learnDb.getCompletedLessonKeys(req.user.id, pathway.key),
    learnDb.getPassedModuleKeys(req.user.id, pathway.key),
  ]);
  return { profile, pathway, done, passed };
}

router.get('/certifications', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    res.render('campus-certifications', {
      shellUser: req.user, pathway: ctx.pathway, tiers: C.TIERS, checkedOn: C.CHECKED_ON,
      certs: C.getCertifications(ctx.pathway, ctx.passed),
    });
  } catch (err) { renderError(req, res, 'certifications', err); }
});

router.get('/certifications/:key', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    const cert = C.getCertification(req.params.key, ctx.pathway, ctx.passed);
    if (!cert) return res.status(404).send('Not found');
    res.render('campus-certification', {
      shellUser: req.user, pathway: ctx.pathway, cert, prepSteps: C.PREP_STEPS, checkedOn: C.CHECKED_ON,
    });
  } catch (err) { renderError(req, res, 'certification', err); }
});

router.get('/interview-prep', requireAuthPage, async (req, res) => {
  try {
    const ctx = await loadContext(req, res); if (!ctx) return;
    res.render('campus-interview-prep', {
      shellUser: req.user, pathway: ctx.pathway, steps: C.SETUP_STEPS,
      presets: C.getPresets(ctx.pathway, ctx.passed, ctx.done),
    });
  } catch (err) { renderError(req, res, 'interview-prep', err); }
});

module.exports = router;
