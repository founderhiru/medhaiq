// config/campus-v2.js
//
// MedhaIQ Campus v2 — static, versioned Phase 1 content: onboarding option
// lists, the baseline career-readiness assessment, and the pathway outline.
// Pure data + pure scoring functions (no I/O) so it is unit-testable and the
// content can be reviewed as a file before it ever reaches a student.
//
// CONTENT RULE: nothing in here is AI-generated at request time. Questions
// and answer keys are fixed and versioned (ASSESSMENT_VERSION). Change the
// content => bump the version, so stored assessments stay interpretable.
//
// SCORING RULE: Campus readiness (0–100) is a separate measure from the
// five-vector interview score. They are never combined or stored together.

const ASSESSMENT_VERSION = 'baseline-v2';

const EDUCATION_LEVELS = [
  { id: 'btech_final', label: 'B.E. / B.Tech — final year' },
  { id: 'btech_other', label: 'B.E. / B.Tech — earlier year' },
  { id: 'graduate_fresh', label: 'Recent graduate (0–1 year)' },
  { id: 'mtech', label: 'M.E. / M.Tech / MCA' },
  { id: 'degree_ug', label: 'Undergraduate (B.Sc. / B.Com. / BBA / B.A.)' },
  { id: 'other', label: 'Other' },
];

const BRANCHES = [
  'Computer Science & Engineering', 'Information Technology', 'AI & Data Science',
  'Electronics & Communication', 'Electrical & Electronics', 'Mechanical',
  'Civil', 'Commerce / Management', 'Science', 'Arts & Humanities', 'Other',
];

const SKILL_OPTIONS = [
  'Python', 'Java', 'C / C++', 'JavaScript', 'SQL', 'Data structures & algorithms',
  'Machine learning basics', 'Git / GitHub', 'Cloud basics', 'Web development',
  'Using ChatGPT or similar tools', 'Excel / Sheets', 'Presentations', 'Writing and communication',
];

const TARGET_ROLES = [
  'AI / ML Engineer', 'Generative AI Engineer', 'Data Analyst', 'Data Scientist',
  'Software Engineer', 'Full-Stack Developer', 'Cloud / DevOps Engineer',
  'Business / Operations Analyst', 'Marketing & Content', 'Product / Project Management',
  'Consulting / Strategy', 'Not sure yet',
];

const CAREER_INTERESTS = [
  'Generative AI & LLMs', 'Machine learning', 'Data analytics', 'Software product development',
  'Cloud & infrastructure', 'Cybersecurity', 'Research',
  'Business & operations', 'Marketing & content', 'Product & project management',
];

// Only pathway offered in this release. Profiles saved with the earlier
// 'ai_genai_foundations' key are mapped to it (services/campus-learning.js).
const PATHWAYS = {
  ai_career_ready: {
    key: 'ai_career_ready',
    name: 'AI Career Ready',
    weeks: 5,
    status: 'content_in_preparation',
    modules: [
      'What AI is and how it works',
      'Using AI responsibly',
      'Prompting and checking AI output',
      'Choosing and using AI assistants',
      'Research and learning tools',
      'Workplace and creation tools',
      'Research and document analysis',
      'Presentations, data insights and productivity',
      'AI careers and CV evidence',
      'AI interviews and your certification plan',
    ],
  },
};
const DEFAULT_PATHWAY_KEY = 'ai_career_ready';
const LEGACY_PATHWAY_KEYS = { ai_genai_foundations: 'ai_career_ready' };

const PROJECT_TEMPLATES = [
  { key: 'rag_assistant', name: 'AI Knowledge Assistant using RAG' },
  { key: 'ai_agent', name: 'Intelligent AI Agent' },
  { key: 'career_intelligence_app', name: 'AI Career Intelligence Application' },
];

const DIMENSIONS = {
  technical: { label: 'AI awareness', method: 'knowledge check' },
  problem_solving: { label: 'Judgment with AI', method: 'knowledge check' },
  communication: { label: 'Communication', method: 'self-reported' },
  resume: { label: 'Resume readiness', method: 'self-reported' },
  interview: { label: 'Interview readiness', method: 'self-reported' },
};
const DIMENSION_ORDER = ['technical', 'problem_solving', 'communication', 'resume', 'interview'];

// Knowledge-check items: one correct option each.
const QUESTIONS = [
  {
    id: 't1', dimension: 'technical', type: 'mcq',
    prompt: 'Which statement about generative AI is most accurate?',
    options: [
      { id: 'a', text: 'It looks up verified facts in a database and never makes mistakes' },
      { id: 'b', text: 'It generates new text, images or other content from patterns learned in training, and can be wrong' },
      { id: 'c', text: 'It always lists the sources behind its answers' },
      { id: 'd', text: 'It understands topics exactly as a person does' },
    ],
    correct: 'b',
  },
  {
    id: 't2', dimension: 'technical', type: 'mcq',
    prompt: 'What is a “hallucination” in AI output?',
    options: [
      { id: 'a', text: 'A spelling mistake in your prompt' },
      { id: 'b', text: 'A slow response from the tool' },
      { id: 'c', text: 'A plausible-sounding answer that is incorrect or invented' },
      { id: 'd', text: 'A software update to the model' },
    ],
    correct: 'c',
  },
  {
    id: 't3', dimension: 'technical', type: 'mcq',
    prompt: 'What is a prompt?',
    options: [
      { id: 'a', text: 'The instruction and context you give an AI tool' },
      { id: 'b', text: 'The licence for using the tool' },
      { id: 'c', text: 'The data used to train the model' },
      { id: 'd', text: 'The tool’s memory of past users' },
    ],
    correct: 'a',
  },
  {
    id: 't4', dimension: 'technical', type: 'mcq',
    prompt: 'Why should you avoid pasting confidential or personal data into a public AI tool?',
    options: [
      { id: 'a', text: 'It makes the answers longer' },
      { id: 'b', text: 'The tool cannot read text' },
      { id: 'c', text: 'It changes your grammar settings' },
      { id: 'd', text: 'The data may be stored or used under the tool’s terms, so private information could be exposed' },
    ],
    correct: 'd',
  },
  {
    id: 'p1', dimension: 'problem_solving', type: 'mcq',
    prompt: 'An AI tool gives you a statistic for your report. What is the best next step?',
    options: [
      { id: 'a', text: 'Use it, as the tool sounded confident' },
      { id: 'b', text: 'Check it against a reliable primary source before using it' },
      { id: 'c', text: 'Ask the tool to say it again more confidently' },
      { id: 'd', text: 'Round it so it looks less specific' },
    ],
    correct: 'b',
  },
  {
    id: 'p2', dimension: 'problem_solving', type: 'mcq',
    prompt: 'The first AI answer is vague and generic. What is the best next step?',
    options: [
      { id: 'a', text: 'Accept it and move on' },
      { id: 'b', text: 'Switch to a different tool without changing the question' },
      { id: 'c', text: 'Add context to your prompt: the audience, the format and what a good answer looks like' },
      { id: 'd', text: 'Ask the same short question again' },
    ],
    correct: 'c',
  },
  {
    id: 'p3', dimension: 'problem_solving', type: 'mcq',
    prompt: 'Your college allows AI for brainstorming but not for writing submitted answers. You are unsure whether drafting a summary counts. What is right?',
    options: [
      { id: 'a', text: 'Draft it with AI and submit it as your own' },
      { id: 'b', text: 'Follow the stated policy and ask your instructor when you are unsure' },
      { id: 'c', text: 'Use AI and hide it so no one asks' },
      { id: 'd', text: 'Assume anything is allowed unless it is banned by name' },
    ],
    correct: 'b',
  },
  {
    id: 'p4', dimension: 'problem_solving', type: 'mcq',
    prompt: 'You want to compare two AI tools for a task. What is the fairest way?',
    options: [
      { id: 'a', text: 'Choose the one with the nicer design' },
      { id: 'b', text: 'Give both the same prompt and material, compare against your own criteria and check the facts' },
      { id: 'c', text: 'Read one review and decide' },
      { id: 'd', text: 'Use whichever answers faster once' },
    ],
    correct: 'b',
  },
  // Self-rated items: 1 (not at all) – 5 (very confident). Reported as such.
  {
    id: 'c1', dimension: 'communication', type: 'scale',
    prompt: 'I can explain how an AI tool works, and what its limits are, to someone who is not technical.',
  },
  {
    id: 'c2', dimension: 'communication', type: 'scale',
    prompt: 'I can describe a project I built, including my own contribution, in two minutes.',
  },
  {
    id: 'r1', dimension: 'resume', type: 'scale',
    prompt: 'I have a current resume that is tailored to the roles I want.',
  },
  {
    id: 'r2', dimension: 'resume', type: 'scale',
    prompt: 'Each project on my resume shows what I did and the result, not just the tools used.',
  },
  {
    id: 'i1', dimension: 'interview', type: 'scale',
    prompt: 'I have practised answering interview questions out loud, including questions about AI.',
  },
  {
    id: 'i2', dimension: 'interview', type: 'scale',
    prompt: 'I can structure an answer to a behavioural question (situation, action, result).',
  },
];

// ── Pure helpers ───────────────────────────────────────────────────────────

/** Public question shape: never includes the answer key. */
function getPublicQuestions() {
  return QUESTIONS.map(({ correct, ...q }) => q);
}

/**
 * Scores a set of responses ({ questionId: optionId | 1..5 }). Every
 * question must be answered. Returns { ok:false, error } on invalid input,
 * otherwise per-dimension scores (0–100), an overall score (simple mean of
 * the five dimensions) and ranked recommendations.
 */
function scoreAssessment(responses) {
  if (!responses || typeof responses !== 'object' || Array.isArray(responses)) {
    return { ok: false, error: 'Responses must be an object.' };
  }
  const sums = {};
  const counts = {};
  const clean = {};
  for (const q of QUESTIONS) {
    const raw = responses[q.id];
    let points;
    if (q.type === 'mcq') {
      const valid = q.options.some((o) => o.id === raw);
      if (!valid) return { ok: false, error: `Answer required for ${q.id}.` };
      clean[q.id] = raw;
      points = raw === q.correct ? 100 : 0;
    } else {
      const n = Number(raw);
      if (!Number.isInteger(n) || n < 1 || n > 5) {
        return { ok: false, error: `Rating 1–5 required for ${q.id}.` };
      }
      clean[q.id] = n;
      points = ((n - 1) / 4) * 100;
    }
    sums[q.dimension] = (sums[q.dimension] || 0) + points;
    counts[q.dimension] = (counts[q.dimension] || 0) + 1;
  }
  const dimensionScores = {};
  for (const d of DIMENSION_ORDER) {
    dimensionScores[d] = Math.round((sums[d] / counts[d]) * 100) / 100;
  }
  const overall =
    Math.round(
      (DIMENSION_ORDER.reduce((a, d) => a + dimensionScores[d], 0) / DIMENSION_ORDER.length) * 100
    ) / 100;
  return {
    ok: true,
    responses: clean,
    dimensionScores,
    overallScore: overall,
    recommendations: buildRecommendations(dimensionScores),
  };
}

const ACTIONS = {
  technical: 'Start the AI Career Ready pathway with Week 1: what AI is and how it works.',
  problem_solving: 'Work through Week 2, prompting and checking AI output, and practise verifying every AI answer against a reliable source.',
  communication: 'Practise a two-minute explanation of one project you built, covering the problem, your part and the result.',
  resume: 'Upload your resume to Resume Intelligence and rewrite project bullets to show your contribution and outcome.',
  interview: 'Run a practice interview to get your first five-vector feedback report.',
};

/** Lowest-scoring three dimensions, with a concrete next action each. */
function buildRecommendations(dimensionScores) {
  return DIMENSION_ORDER
    .map((d) => ({ dimension: d, score: dimensionScores[d] }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map(({ dimension, score }) => ({
      dimension,
      label: DIMENSIONS[dimension].label,
      score,
      action: ACTIONS[dimension],
    }));
}

/** Validates and normalises onboarding input. Returns { ok, value | error }. */
function validateProfileInput(body) {
  const b = body || {};
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const list = (v, allowed) =>
    Array.isArray(v) ? [...new Set(v.filter((x) => typeof x === 'string' && allowed.includes(x)))] : [];

  const educationLevel = str(b.educationLevel, 40);
  if (!EDUCATION_LEVELS.some((e) => e.id === educationLevel)) {
    return { ok: false, error: 'Please choose your education level.' };
  }
  const graduationYear = Number(b.graduationYear);
  const thisYear = new Date().getFullYear();
  if (!Number.isInteger(graduationYear) || graduationYear < thisYear - 5 || graduationYear > thisYear + 8) {
    return { ok: false, error: 'Please enter a valid graduation year.' };
  }
  const branch = str(b.branch, 120);
  if (!BRANCHES.includes(branch)) return { ok: false, error: 'Please choose your branch.' };
  const college = str(b.college, 255);
  if (!college) return { ok: false, error: 'Please enter your college.' };
  const targetRole = str(b.targetRole, 120);
  if (!TARGET_ROLES.includes(targetRole)) return { ok: false, error: 'Please choose a target role.' };
  const rawKey = str(b.pathwayKey, 60) || DEFAULT_PATHWAY_KEY;
  const pathwayKey = LEGACY_PATHWAY_KEYS[rawKey] || rawKey;
  if (!PATHWAYS[pathwayKey]) return { ok: false, error: 'Unknown learning pathway.' };

  return {
    ok: true,
    value: {
      educationLevel,
      graduationYear,
      branch,
      college,
      university: str(b.university, 255),
      currentSkills: list(b.currentSkills, SKILL_OPTIONS),
      targetRole,
      careerInterests: list(b.careerInterests, CAREER_INTERESTS),
      pathwayKey,
    },
  };
}

module.exports = {
  ASSESSMENT_VERSION,
  EDUCATION_LEVELS, BRANCHES, SKILL_OPTIONS, TARGET_ROLES, CAREER_INTERESTS,
  PATHWAYS, DEFAULT_PATHWAY_KEY, LEGACY_PATHWAY_KEYS, PROJECT_TEMPLATES,
  DIMENSIONS, DIMENSION_ORDER, QUESTIONS,
  getPublicQuestions, scoreAssessment, buildRecommendations, validateProfileInput,
};
