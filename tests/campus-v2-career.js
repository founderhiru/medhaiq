// tests/campus-v2-career.js — certifications and interview-prep content and logic.
// Run with: node tests/campus-v2-career.js
process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT = 'on';
const assert = require('assert');
const L = require('../services/campus-learning');
const C = require('../services/campus-career');
const { CERTIFICATIONS } = require('../content/campus/certifications');

let passed = 0, failed = 0;
function check(name, fn) {
  try { fn(); console.log('  ✓ ' + name); passed++; }
  catch (e) { console.log('  ✗ ' + name + '\n      ' + e.message.split('\n')[0]); failed++; }
}
const pathway = L.getPathway('ai_genai_foundations');

check('career content passes validation', () => assert.deepStrictEqual(C.validateCareerContent(L.getRawPathway('ai_genai_foundations')), []));
check('every certification links to an https official page', () => CERTIFICATIONS.forEach((c) => assert.ok(/^https:\/\//.test(c.officialUrl))));
check('no fees are stored (they vary by country)', () => assert.ok(!/[$₹€£]/.test(JSON.stringify(CERTIFICATIONS))));
check('Microsoft entry points to AI-901 and notes the AI-900 retirement', () => {
  const m = CERTIFICATIONS.find((c) => c.key === 'azure-ai-fundamentals');
  assert.strictEqual(m.code, 'AI-901'); assert.ok(m.notes.join(' ').includes('AI-900'));
});
check('readiness starts at not_started', () => {
  const list = C.getCertifications(pathway, new Set());
  assert.ok(list.length === 6 && list.every((c) => c.readiness === 'not_started'));
});
check('passing every core module marks the foundation covered', () => {
  const cert = CERTIFICATIONS.find((c) => c.key === 'aws-ai-practitioner');
  const core = cert.mapping.filter((m) => m.coverage === 'strong').map((m) => m.module);
  assert.strictEqual(C.getCertification('aws-ai-practitioner', pathway, new Set(core)).readiness, 'foundation_covered');
  assert.strictEqual(C.getCertification('aws-ai-practitioner', pathway, new Set([core[0]])).readiness, 'building');
});
check('unknown certification returns null', () => assert.strictEqual(C.getCertification('nope', pathway, new Set()), null));
check('presets suggest practice only when related modules are passed', () => {
  const none = C.getPresets(pathway, new Set(), new Set());
  assert.ok(none.length === 5 && none.every((p) => !p.suggested));
  const p = none.find((x) => x.key === 'ml-engineer');
  const all = C.getPresets(pathway, new Set(p.relatedModules), new Set()).find((x) => x.key === 'ml-engineer');
  assert.ok(all.suggested);
});
check('validation catches broken content', () => {
  const orig = CERTIFICATIONS[0].officialUrl; CERTIFICATIONS[0].officialUrl = 'http://x';
  const probs = C.validateCareerContent(L.getRawPathway('ai_genai_foundations'));
  CERTIFICATIONS[0].officialUrl = orig;
  assert.ok(probs.some((p) => /officialUrl must be https/.test(p)));
});
check('draft content is hidden when preview is off', () => {
  delete process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT;
  const hidden = C.getCertifications(pathway, new Set()).length + C.getPresets(pathway, new Set()).length;
  process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT = 'on';
  assert.strictEqual(hidden, 0);
});
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
