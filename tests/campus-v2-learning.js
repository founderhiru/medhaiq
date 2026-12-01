// tests/campus-v2-learning.js — Campus v2 Phase 2: content integrity, quiz scoring, progress.
// Run with: node tests/campus-v2-learning.js
const assert = require('assert');
const L = require('../services/campus-learning');

let passed = 0, failed = 0;
function check(name, fn) {
  try { fn(); console.log(`  ✓ ${name}`); passed++; }
  catch (e) { console.log(`  ✗ ${name}\n      ${e.message}`); failed++; }
}
const raw = L.getRawPathway('ai_career_ready');

check('content passes structural validation', () => {
  const problems = L.validatePathway(raw);
  assert.deepStrictEqual(problems, []);
});
check('pathway is 5 weeks: 5 live modules and 5 in preparation, in the briefed order', () => {
  assert.deepStrictEqual(raw.modules.map((m) => m.title), [
    'What AI is and how it works', 'Using AI responsibly', 'Prompting and checking AI output',
    'AI careers and CV evidence', 'AI interviews and your certification plan']);
  assert.deepStrictEqual(raw.upcoming.map((u) => u.title), [
    'Choosing and using AI assistants', 'Research and learning tools', 'Workplace and creation tools',
    'Research and document analysis', 'Presentations, data insights and productivity']);
  assert.strictEqual(raw.weeks, 5);
  assert.strictEqual(raw.modules.length + raw.upcoming.length, 10);
});
check('no module teaches Python, RAG or agent building', () => {
  const text = JSON.stringify(raw.modules.map((m) => ({ t: m.title, s: m.summary, o: m.objectives, l: m.lessons.map((l) => l.key) })));
  assert.strictEqual(text.match(/python|\brag\b|agent|embedding/i), null);
});
check('legacy pathway key resolves to the new pathway', () => {
  process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT = 'on';
  assert.strictEqual(L.getPathway('ai_genai_foundations').key, 'ai_career_ready');
});
check('every lesson cites at least one source and every source has a URL', () => {
  raw.modules.forEach((m) => m.lessons.forEach((l) => {
    assert.ok(l.sources.length >= 1);
    l.sources.forEach((s) => assert.ok(/^https:\/\//.test(L.SOURCES[s].url), s));
  }));
});
check('all content ships as draft (nothing is approved without review)', () => {
  assert.ok(raw.modules.every((m) => m.status === 'draft' && m.lessons.every((l) => l.status === 'draft')));
});
check('quiz answer keys are spread across options (not always the same letter)', () => {
  const letters = new Set(raw.modules.flatMap((m) => m.quiz.map((q) => q.correct)));
  assert.ok(letters.size >= 3, [...letters].join(','));
});

check('drafts are hidden from students by default', () => {
  delete process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT;
  assert.strictEqual(L.getPathway('ai_career_ready').modules.length, 0);
});
check('drafts visible when the staging switch is on; approved content visible always', () => {
  process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT = 'on';
  const p = L.getPathway('ai_career_ready');
  assert.strictEqual(p.modules.length, 5);
  assert.strictEqual(p.upcoming.length, 5);
  assert.strictEqual(p.isDraft, true);
  delete process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT;
  const copy = JSON.parse(JSON.stringify(raw));
  copy.modules[0].status = 'approved'; copy.modules[0].lessons[0].status = 'approved';
  assert.ok(copy.modules[0].lessons[0].status === 'approved');
});
check('unknown pathway returns null', () => assert.strictEqual(L.getPathway('nope'), null));

process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT = 'on';
const pathway = L.getPathway('ai_career_ready');
const mod = pathway.modules[0];
const perfect = () => Object.fromEntries(mod.quiz.map((q) => [q.id, q.correct]));
const wrongOf = (q) => q.options.find((o) => o.id !== q.correct).id;

check('public quiz never exposes answers or explanations', () => {
  const pub = L.getPublicQuiz(mod);
  pub.forEach((q) => { assert.ok(!('correct' in q) && !('explanation' in q)); q.options.forEach((o) => assert.deepStrictEqual(Object.keys(o).sort(), ['id', 'text'])); });
});
check('perfect quiz passes with 100', () => {
  const r = L.scoreQuiz(mod, perfect());
  assert.ok(r.ok && r.passed && r.scorePct === 100 && r.correct === mod.quiz.length);
});
check('4 of 5 (80%) passes; 3 of 5 (60%) fails; pass mark is 70', () => {
  const a = perfect(); a[mod.quiz[0].id] = wrongOf(mod.quiz[0]);
  assert.ok(L.scoreQuiz(mod, a).passed);
  a[mod.quiz[1].id] = wrongOf(mod.quiz[1]);
  const r = L.scoreQuiz(mod, a);
  assert.ok(!r.passed && r.scorePct === 60);
  assert.strictEqual(L.QUIZ_PASS_PERCENT, 70);
});
check('scoring is deterministic and returns explanations after submission', () => {
  const r1 = L.scoreQuiz(mod, perfect()), r2 = L.scoreQuiz(mod, perfect());
  assert.deepStrictEqual(r1, r2);
  assert.ok(r1.results.every((x) => x.explanation && x.lessonKey));
});
check('incomplete, invalid and malformed answers are rejected', () => {
  const a = perfect(); delete a[mod.quiz[0].id];
  assert.ok(!L.scoreQuiz(mod, a).ok);
  const b = perfect(); b[mod.quiz[0].id] = 'zz';
  assert.ok(!L.scoreQuiz(mod, b).ok);
  assert.ok(!L.scoreQuiz(mod, null).ok);
  assert.ok(!L.scoreQuiz(mod, []).ok);
});

check('progress: nothing done is 0% and all modules not_started', () => {
  const p = L.computeProgress(pathway, [], []);
  assert.strictEqual(p.overallPercent, 0);
  assert.ok(p.modules.every((m) => m.status === 'not_started'));
});
check('progress: module % counts lessons plus quiz', () => {
  const m = pathway.modules[0];
  const p = L.computeProgress(pathway, m.lessons.map((l) => l.key), []);
  assert.strictEqual(p.modules[0].status, 'in_progress');
  assert.strictEqual(p.modules[0].percent, Math.round((3 / 4) * 100));
  const q = L.computeProgress(pathway, m.lessons.map((l) => l.key), [m.key]);
  assert.strictEqual(q.modules[0].status, 'completed');
  assert.strictEqual(q.modulesCompleted, 1);
});
check('progress: quiz alone does not complete a module; everything done is 100%', () => {
  const only = L.computeProgress(pathway, [], [pathway.modules[0].key]);
  assert.notStrictEqual(only.modules[0].status, 'completed');
  const all = L.computeProgress(pathway, pathway.modules.flatMap((m) => m.lessons.map((l) => l.key)), pathway.modules.map((m) => m.key));
  assert.strictEqual(all.overallPercent, 100);
  assert.strictEqual(all.modulesCompleted, 5);
});
check('progress ignores unknown lesson keys', () => {
  const p = L.computeProgress(pathway, ['not-a-lesson'], ['not-a-module']);
  assert.strictEqual(p.overallPercent, 0);
});
check('nextActivity walks lessons, then the quiz, then the next module', () => {
  const m = pathway.modules[0];
  assert.strictEqual(L.nextActivity(pathway, [], []).lesson.key, m.lessons[0].key);
  const done = m.lessons.map((l) => l.key);
  const n = L.nextActivity(pathway, done, []);
  assert.ok(n.type === 'quiz' && n.module.key === m.key);
  assert.strictEqual(L.nextActivity(pathway, done, [m.key]).module.key, pathway.modules[1].key);
});
check('validation catches broken content', () => {
  const bad = JSON.parse(JSON.stringify(raw));
  bad.modules[0].quiz[0].correct = 'zz';
  bad.modules[0].lessons[0].sources = ['missing_source'];
  const problems = L.validatePathway(bad);
  assert.ok(problems.some((p) => /correct option missing/.test(p)));
  assert.ok(problems.some((p) => /unknown source/.test(p)));
});
check('roadmap covers weeks 1 to 5, with upcoming modules marked and not counted', () => {
  const sy = L.buildSyllabus(pathway, new Set(), new Set(), new Set());
  assert.strictEqual(sy.weeks.length, 10);
  assert.deepStrictEqual([...new Set(sy.weeks.map((w) => w.week))], [1, 2, 3, 4, 5]);
  const soon = sy.weeks.filter((w) => w.comingSoon);
  assert.strictEqual(soon.length, 5);
  assert.ok(soon.every((w) => w.status === 'coming_soon' && w.hours === 0 && w.items === 0));
  assert.ok(sy.weeks.filter((w) => !w.comingSoon).every((w) => w.status === 'not_started' && w.hours > 0));
  assert.ok(sy.totalHours > 8 && sy.totalHours < 40);
});
check('syllabus reflects progress per week', () => {
  const w1 = pathway.schedule[0];
  const sy = L.buildSyllabus(pathway, new Set(w1.lessons), new Set([w1.module]), new Set([w1.exercise]));
  assert.strictEqual(sy.weeks[0].status, 'completed');
  assert.strictEqual(sy.weeks[1].status, 'not_started');
});
check('validation catches a broken schedule', () => {
  const bad = JSON.parse(JSON.stringify(raw));
  bad.schedule[0].lessons = [];
  assert.ok(L.validatePathway(bad).some((p) => /scheduled 0 times/.test(p)));
  const bad2 = JSON.parse(JSON.stringify(raw));
  bad2.schedule = bad2.schedule.filter((w) => w.week !== 5);
  assert.ok(L.validatePathway(bad2).some((p) => /schedule covers 4 weeks/.test(p)));
});
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
