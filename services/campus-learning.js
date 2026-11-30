// services/campus-learning.js
//
// MedhaIQ Campus v2 — learning engine (pure, no I/O except loading static
// content files). Owns: content loading + visibility gating, content
// validation, quiz scoring and progress calculation.
//
// REVIEW GATE: lessons/modules carry status 'draft' | 'approved'. Students
// only see 'approved' content unless CAMPUS_V2_SHOW_DRAFT_CONTENT=on (set on
// staging so reviewers can read drafts). Nothing here calls an AI model, and
// quiz scoring never depends on one: answer keys are fixed in content files.
//
// Learning scores are separate from interview scores. Nothing here reads or
// writes the interview_* tables.

const { SOURCES } = require('../content/campus/ai_genai_foundations/sources');

const PATHWAY_LOADERS = {
  ai_genai_foundations: () => require('../content/campus/ai_genai_foundations'),
};

const QUIZ_PASS_PERCENT = 70;

function showDraft() {
  return process.env.CAMPUS_V2_SHOW_DRAFT_CONTENT === 'on';
}
const isVisible = (item) => item.status === 'approved' || showDraft();

/** Full, unfiltered pathway (used by validation/tests). */
function getRawPathway(key) {
  const load = PATHWAY_LOADERS[key];
  return load ? load() : null;
}

/** Student-visible pathway: only approved content (or drafts when enabled). */
function getPathway(key) {
  const raw = getRawPathway(key);
  if (!raw) return null;
  const modules = raw.modules
    .filter(isVisible)
    .map((m) => ({ ...m, lessons: m.lessons.filter(isVisible) }))
    .filter((m) => m.lessons.length > 0);
  return {
    key: raw.key,
    name: raw.name,
    version: raw.version,
    weeks: raw.weeks,
    review: raw.review,
    isDraft: showDraft() && raw.modules.some((m) => m.status !== 'approved' || m.lessons.some((l) => l.status !== 'approved')),
    modules,
  };
}

function findModule(pathway, moduleKey) {
  return pathway.modules.find((m) => m.key === moduleKey) || null;
}
function findLesson(module, lessonKey) {
  const i = module.lessons.findIndex((l) => l.key === lessonKey);
  return i === -1 ? null : { lesson: module.lessons[i], prev: module.lessons[i - 1] || null, next: module.lessons[i + 1] || null };
}

/** Quiz as sent to the browser: no answer key, no explanations. */
function getPublicQuiz(module) {
  return module.quiz.map((q) => ({
    id: q.id,
    prompt: q.prompt,
    options: q.options.map((o) => ({ id: o.id, text: o.text })),
  }));
}

/** Server-side scoring. Every question must be answered with a valid option. */
function scoreQuiz(module, answers) {
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
    return { ok: false, error: 'Answers must be an object.' };
  }
  const results = [];
  const clean = {};
  let correct = 0;
  for (const q of module.quiz) {
    const sel = answers[q.id];
    if (!q.options.some((o) => o.id === sel)) {
      return { ok: false, error: 'Please answer every question.' };
    }
    clean[q.id] = sel;
    const isCorrect = sel === q.correct;
    if (isCorrect) correct += 1;
    results.push({
      id: q.id,
      selected: sel,
      correct: q.correct,
      isCorrect,
      explanation: q.explanation,
      lessonKey: q.lesson,
    });
  }
  const total = module.quiz.length;
  const scorePct = Math.round((correct / total) * 10000) / 100;
  return { ok: true, answers: clean, correct, total, scorePct, passed: scorePct >= QUIZ_PASS_PERCENT, results };
}

/**
 * Progress for a visible pathway.
 *   module % = (lessons done + quiz passed) / (lessons + 1)
 *   overall % = same ratio across all visible modules
 * A module is 'completed' when every lesson is done AND its quiz is passed.
 */
function computeProgress(pathway, completedLessonKeys, passedModuleKeys) {
  const done = completedLessonKeys instanceof Set ? completedLessonKeys : new Set(completedLessonKeys || []);
  const passed = passedModuleKeys instanceof Set ? passedModuleKeys : new Set(passedModuleKeys || []);
  let doneUnits = 0;
  let totalUnits = 0;
  const modules = pathway.modules.map((m) => {
    const lessonsDone = m.lessons.filter((l) => done.has(l.key)).length;
    const quizPassed = passed.has(m.key);
    const units = m.lessons.length + 1;
    const got = lessonsDone + (quizPassed ? 1 : 0);
    doneUnits += got;
    totalUnits += units;
    const status = got === units ? 'completed' : got === 0 ? 'not_started' : 'in_progress';
    return {
      key: m.key,
      lessonsDone,
      lessonsTotal: m.lessons.length,
      quizPassed,
      percent: Math.round((got / units) * 100),
      status,
    };
  });
  return {
    overallPercent: totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0,
    modulesCompleted: modules.filter((m) => m.status === 'completed').length,
    modulesTotal: modules.length,
    modules,
  };
}

/** The next lesson the student has not completed (or the first module quiz). */
function nextActivity(pathway, completedLessonKeys, passedModuleKeys) {
  const done = completedLessonKeys instanceof Set ? completedLessonKeys : new Set(completedLessonKeys || []);
  const passed = passedModuleKeys instanceof Set ? passedModuleKeys : new Set(passedModuleKeys || []);
  for (const m of pathway.modules) {
    const l = m.lessons.find((x) => !done.has(x.key));
    if (l) return { type: 'lesson', module: m, lesson: l };
    if (!passed.has(m.key)) return { type: 'quiz', module: m };
  }
  return null;
}

/**
 * Structural validation of the full (unfiltered) content. Used by tests and
 * safe to call at boot. Returns an array of problem strings (empty = valid).
 */
function validatePathway(raw) {
  const problems = [];
  const bad = (m) => problems.push(m);
  if (!raw || !raw.key || !raw.version) bad('pathway needs key and version');
  const moduleKeys = new Set();
  const lessonKeys = new Set();
  const quizIds = new Set();
  const exerciseKeys = new Set();
  let weeks = 0;
  (raw.modules || []).forEach((m) => {
    if (moduleKeys.has(m.key)) bad(`duplicate module ${m.key}`);
    moduleKeys.add(m.key);
    weeks += m.weeks || 0;
    if (!['draft', 'approved'].includes(m.status)) bad(`${m.key}: bad status`);
    if (!Array.isArray(m.objectives) || m.objectives.length < 2) bad(`${m.key}: needs >=2 objectives`);
    if (!Array.isArray(m.lessons) || m.lessons.length < 1) bad(`${m.key}: needs lessons`);
    (m.lessons || []).forEach((l) => {
      const id = `${m.key}/${l.key}`;
      if (lessonKeys.has(l.key)) bad(`duplicate lesson key ${l.key}`);
      lessonKeys.add(l.key);
      if (!['draft', 'approved'].includes(l.status)) bad(`${id}: bad status`);
      if (!Array.isArray(l.objectives) || l.objectives.length < 1) bad(`${id}: needs objectives`);
      if (!Array.isArray(l.blocks) || l.blocks.length < 3) bad(`${id}: needs >=3 content blocks`);
      (l.blocks || []).forEach((b) => {
        if (!['p', 'ul', 'code', 'note'].includes(b.t)) bad(`${id}: unknown block type ${b.t}`);
        if (b.t === 'ul' ? !Array.isArray(b.x) || !b.x.length : typeof b.x !== 'string' || !b.x.trim()) bad(`${id}: empty block`);
      });
      if (!Array.isArray(l.sources) || l.sources.length < 1) bad(`${id}: needs >=1 source`);
      (l.sources || []).forEach((s) => { if (!SOURCES[s]) bad(`${id}: unknown source ${s}`); });
      if (!(l.minutes > 0)) bad(`${id}: needs minutes`);
    });
    if (!Array.isArray(m.quiz) || m.quiz.length < 4) bad(`${m.key}: needs >=4 quiz questions`);
    (m.quiz || []).forEach((q) => {
      if (quizIds.has(q.id)) bad(`duplicate quiz id ${q.id}`);
      quizIds.add(q.id);
      if (!q.options || q.options.length < 3) bad(`${q.id}: needs >=3 options`);
      const optIds = (q.options || []).map((o) => o.id);
      if (new Set(optIds).size !== optIds.length) bad(`${q.id}: duplicate option ids`);
      if (!optIds.includes(q.correct)) bad(`${q.id}: correct option missing`);
      if (!q.explanation || !q.explanation.trim()) bad(`${q.id}: needs explanation`);
      if (!(m.lessons || []).some((l) => l.key === q.lesson)) bad(`${q.id}: lesson ref "${q.lesson}" not in module`);
    });
    if (!Array.isArray(m.exercises) || m.exercises.length < 1) bad(`${m.key}: needs an exercise`);
    (m.exercises || []).forEach((e) => {
      if (exerciseKeys.has(e.key)) bad(`duplicate exercise ${e.key}`);
      exerciseKeys.add(e.key);
      if (!e.title || !e.brief || !e.deliverable) bad(`${e.key}: needs title, brief, deliverable`);
    });
  });
  if (raw && raw.weeks && weeks !== raw.weeks) bad(`module weeks sum to ${weeks}, pathway says ${raw.weeks}`);
  return problems;
}

module.exports = {
  SOURCES, QUIZ_PASS_PERCENT,
  getRawPathway, getPathway, findModule, findLesson,
  getPublicQuiz, scoreQuiz, computeProgress, nextActivity, validatePathway, showDraft,
};
