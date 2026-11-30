// tests/campus-v2-scoring.js — Campus v2 Phase 1: assessment scoring + input validation.
// Run with: node tests/campus-v2-scoring.js
const assert = require('assert');
const cfg = require('../config/campus-v2');

let passed = 0, failed = 0;
function check(name, fn) {
  try { fn(); console.log(`  ✓ ${name}`); passed++; }
  catch (e) { console.log(`  ✗ ${name}\n      ${e.message}`); failed++; }
}
const allCorrect = () => Object.fromEntries(cfg.QUESTIONS.map((q) => [q.id, q.type === 'mcq' ? q.correct : 5]));
const allWrongLow = () => Object.fromEntries(cfg.QUESTIONS.map((q) => [q.id, q.type === 'mcq' ? q.options.find((o) => o.id !== q.correct).id : 1]));

check('every mcq has exactly one valid correct option', () => {
  cfg.QUESTIONS.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.strictEqual(q.options.filter((o) => o.id === q.correct).length, 1, q.id);
  });
});
check('question ids are unique and every dimension has questions', () => {
  const ids = cfg.QUESTIONS.map((q) => q.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  cfg.DIMENSION_ORDER.forEach((d) => assert.ok(cfg.QUESTIONS.some((q) => q.dimension === d), d));
});
check('public questions never expose the answer key', () => {
  assert.ok(cfg.getPublicQuestions().every((q) => !('correct' in q)));
});
check('perfect responses score 100 overall and per dimension', () => {
  const r = cfg.scoreAssessment(allCorrect());
  assert.ok(r.ok); assert.strictEqual(r.overallScore, 100);
  cfg.DIMENSION_ORDER.forEach((d) => assert.strictEqual(r.dimensionScores[d], 100));
});
check('worst responses score 0', () => {
  const r = cfg.scoreAssessment(allWrongLow());
  assert.ok(r.ok); assert.strictEqual(r.overallScore, 0);
});
check('scoring is deterministic', () => {
  const a = cfg.scoreAssessment(allCorrect()), b = cfg.scoreAssessment(allCorrect());
  assert.deepStrictEqual(a, b);
});
check('rating 3 maps to 50', () => {
  const resp = allWrongLow(); resp.c1 = 3; resp.c2 = 3;
  assert.strictEqual(cfg.scoreAssessment(resp).dimensionScores.communication, 50);
});
check('missing, unknown-option and out-of-range answers are rejected', () => {
  const r1 = allCorrect(); delete r1.t1;
  assert.strictEqual(cfg.scoreAssessment(r1).ok, false);
  const r2 = allCorrect(); r2.t1 = 'z';
  assert.strictEqual(cfg.scoreAssessment(r2).ok, false);
  const r3 = allCorrect(); r3.c1 = 6;
  assert.strictEqual(cfg.scoreAssessment(r3).ok, false);
  const r4 = allCorrect(); r4.c1 = 2.5;
  assert.strictEqual(cfg.scoreAssessment(r4).ok, false);
  assert.strictEqual(cfg.scoreAssessment(null).ok, false);
  assert.strictEqual(cfg.scoreAssessment([]).ok, false);
});
check('recommendations are the 3 lowest dimensions, lowest first', () => {
  const resp = allCorrect(); resp.r1 = 1; resp.r2 = 1; resp.i1 = 2; resp.i2 = 2;
  const rec = cfg.scoreAssessment(resp).recommendations;
  assert.strictEqual(rec.length, 3);
  assert.strictEqual(rec[0].dimension, 'resume');
  assert.strictEqual(rec[1].dimension, 'interview');
});
const good = { educationLevel: 'btech_final', graduationYear: new Date().getFullYear() + 1, branch: 'Information Technology', college: ' ABC College ', targetRole: 'AI / ML Engineer', currentSkills: ['Python', 'Nope'], careerInterests: ['Machine learning'] };
check('valid profile is normalised; unknown options dropped; pathway defaults', () => {
  const v = cfg.validateProfileInput(good);
  assert.ok(v.ok); assert.strictEqual(v.value.college, 'ABC College');
  assert.deepStrictEqual(v.value.currentSkills, ['Python']);
  assert.strictEqual(v.value.pathwayKey, cfg.DEFAULT_PATHWAY_KEY);
});
check('invalid profiles are rejected', () => {
  assert.strictEqual(cfg.validateProfileInput({ ...good, educationLevel: 'x' }).ok, false);
  assert.strictEqual(cfg.validateProfileInput({ ...good, graduationYear: 1999 }).ok, false);
  assert.strictEqual(cfg.validateProfileInput({ ...good, branch: 'Astrology' }).ok, false);
  assert.strictEqual(cfg.validateProfileInput({ ...good, college: '  ' }).ok, false);
  assert.strictEqual(cfg.validateProfileInput({ ...good, targetRole: 'CEO' }).ok, false);
  assert.strictEqual(cfg.validateProfileInput({ ...good, pathwayKey: 'nope' }).ok, false);
  assert.strictEqual(cfg.validateProfileInput(undefined).ok, false);
});
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
