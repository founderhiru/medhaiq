// services/campus-career.js — certifications and interview-prep helpers.
// Pure functions over static content; no I/O. Readiness here means "how much
// of the related MedhaIQ learning the student has finished". It is NOT a
// prediction of an exam or interview result and must never be worded as one.
const { CHECKED_ON, TIERS, CERTIFICATIONS, PREP_STEPS } = require('../content/campus/certifications');
const { PRESETS, SETUP_STEPS } = require('../config/campus-interview-prep');
const L = require('./campus-learning');

const isVisible = (item) => item.status === 'approved' || L.showDraft();

function moduleTitle(pathway, key) {
  const m = pathway && pathway.modules.find((x) => x.key === key);
  return m ? m.title : null;
}

/** Decorates a certification with module titles and the student's progress. */
function describeCertification(cert, pathway, passedModuleKeys) {
  const passed = passedModuleKeys instanceof Set ? passedModuleKeys : new Set(passedModuleKeys || []);
  const mapping = cert.mapping
    .map((m) => ({ ...m, title: moduleTitle(pathway, m.module), passed: passed.has(m.module) }))
    .filter((m) => m.title);
  const strong = mapping.filter((m) => m.coverage === 'strong');
  const strongDone = strong.filter((m) => m.passed).length;
  const allDone = mapping.filter((m) => m.passed).length;
  let readiness = 'not_started';
  if (strong.length && strongDone === strong.length) readiness = 'foundation_covered';
  else if (allDone > 0) readiness = 'building';
  return { ...cert, mapping, strongDone, strongTotal: strong.length, readiness };
}

function getCertifications(pathway, passed) {
  return CERTIFICATIONS.filter(isVisible).map((c) => describeCertification(c, pathway, passed));
}
function getCertification(key, pathway, passed) {
  const c = CERTIFICATIONS.find((x) => x.key === key && isVisible(x));
  return c ? describeCertification(c, pathway, passed) : null;
}

function getPresets(pathway, passedModuleKeys, doneLessons) {
  const passed = passedModuleKeys instanceof Set ? passedModuleKeys : new Set(passedModuleKeys || []);
  return PRESETS.filter(isVisible).map((p) => {
    const related = p.relatedModules
      .map((k) => ({ key: k, title: moduleTitle(pathway, k), passed: passed.has(k) }))
      .filter((m) => m.title);
    const doneCount = related.filter((m) => m.passed).length;
    return { ...p, related, relatedDone: doneCount, suggested: related.length > 0 && doneCount === related.length };
  });
}

/** Content integrity checks, run by tests and safe to run at boot in dev. */
function validateCareerContent(pathway) {
  const problems = [];
  const bad = (m) => problems.push(m);
  const modKeys = new Set(pathway.modules.map((m) => m.key));
  const tierKeys = new Set(TIERS.map((t) => t.key));
  const seen = new Set();
  CERTIFICATIONS.forEach((c) => {
    if (seen.has(c.key)) bad(`duplicate certification ${c.key}`); seen.add(c.key);
    if (!tierKeys.has(c.tier)) bad(`${c.key}: unknown tier`);
    if (!/^https:\/\//.test(c.officialUrl || '')) bad(`${c.key}: officialUrl must be https`);
    (c.studyUrls || []).forEach((s) => { if (!/^https:\/\//.test(s.url || '')) bad(`${c.key}: study url must be https`); });
    if (!c.name || !c.provider || !c.summary || !c.audience) bad(`${c.key}: missing basics`);
    if (!c.mapping.length || !c.mapping.some((m) => m.coverage === 'strong')) bad(`${c.key}: needs a strong module mapping`);
    c.mapping.forEach((m) => { if (!modKeys.has(m.module)) bad(`${c.key}: unknown module ${m.module}`); if (!['strong', 'partial'].includes(m.coverage)) bad(`${c.key}: bad coverage`); });
    if (!c.gaps.length) bad(`${c.key}: list the gaps`);
    if (/\$|₹|€|£|\bUSD\b|\bINR\b/.test(JSON.stringify(c))) bad(`${c.key}: do not store fees; they vary by country`);
  });
  const pk = new Set();
  PRESETS.forEach((p) => {
    if (pk.has(p.key)) bad(`duplicate preset ${p.key}`); pk.add(p.key);
    if (!p.roleTitle || !p.jdText || p.jdText.length < 200 || p.jdText.length > 2500) bad(`${p.key}: jdText length`);
    if (p.beReady.length < 5) bad(`${p.key}: needs at least 5 prompts`);
    if (!p.afterWeek || p.afterWeek < 1 || p.afterWeek > 12) bad(`${p.key}: afterWeek`);
    p.relatedModules.forEach((k) => { if (!modKeys.has(k)) bad(`${p.key}: unknown module ${k}`); });
  });
  return problems;
}

module.exports = { CHECKED_ON, TIERS, PREP_STEPS, SETUP_STEPS, getCertifications, getCertification, getPresets, describeCertification, validateCareerContent };
