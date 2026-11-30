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

const ASSESSMENT_VERSION = 'baseline-v1';

const EDUCATION_LEVELS = [
  { id: 'btech_final', label: 'B.E. / B.Tech — final year' },
  { id: 'btech_other', label: 'B.E. / B.Tech — earlier year' },
  { id: 'graduate_fresh', label: 'Recent graduate (0–1 year)' },
  { id: 'mtech', label: 'M.E. / M.Tech / MCA' },
  { id: 'other', label: 'Other' },
];

const BRANCHES = [
  'Computer Science & Engineering', 'Information Technology', 'AI & Data Science',
  'Electronics & Communication', 'Electrical & Electronics', 'Mechanical',
  'Civil', 'Other',
];

const SKILL_OPTIONS = [
  'Python', 'Java', 'C / C++', 'JavaScript', 'SQL', 'Data structures & algorithms',
  'Machine learning basics', 'Git / GitHub', 'Cloud basics', 'Web development',
];

const TARGET_ROLES = [
  'AI / ML Engineer', 'Generative AI Engineer', 'Data Analyst', 'Data Scientist',
  'Software Engineer', 'Full-Stack Developer', 'Cloud / DevOps Engineer', 'Not sure yet',
];

const CAREER_INTERESTS = [
  'Generative AI & LLMs', 'Machine learning', 'Data analytics', 'Software product development',
  'Cloud & infrastructure', 'Cybersecurity', 'Research',
];

// Only pathway available in this release. More are added here, not in code.
const PATHWAYS = {
  ai_genai_foundations: {
    key: 'ai_genai_foundations',
    name: 'AI & Generative AI Foundations',
    weeks: 12,
    status: 'content_in_preparation', // lessons ship in Phase 2, after content review
    modules: [
      'AI Foundations',
      'Python Foundations',
      'Data and Machine Learning',
      'Generative AI and LLMs',
      'Embeddings and RAG',
      'AI Agents and Tool Calling',
      'Responsible AI',
      'Career and Interview Preparation',
    ],
  },
};
const DEFAULT_PATHWAY_KEY = 'ai_genai_foundations';

const PROJECT_TEMPLATES = [
  { key: 'rag_assistant', name: 'AI Knowledge Assistant using RAG' },
  { key: 'ai_agent', name: 'Intelligent AI Agent' },
  { key: 'career_intelligence_app', name: 'AI Career Intelligence Application' },
];

const DIMENSIONS = {
  technical: { label: 'Technical foundations', method: 'knowledge check' },
  problem_solving: { label: 'Problem-solving', method: 'knowledge check' },
  communication: { label: 'Communication', method: 'self-reported' },
  resume: { label: 'Resume readiness', method: 'self-reported' },
  interview: { label: 'Interview readiness', method: 'self-reported' },
};
const DIMENSION_ORDER = ['technical', 'problem_solving', 'communication', 'resume', 'interview'];

// Knowledge-check items: one correct option each.
const QUESTIONS = [
  {
    id: 't1', dimension: 'technical', type: 'mcq',
    prompt: 'Which data structure gives average O(1) lookup by key?',
    options: [
      { id: 'a', text: 'Hash table' }, { id: 'b', text: 'Linked list' },
      { id: 'c', text: 'Sorted array (binary search)' }, { id: 'd', text: 'Stack' },
    ],
    correct: 'a',
  },
  {
    id: 't2', dimension: 'technical', type: 'mcq',
    prompt: 'In machine learning, what does overfitting mean?',
    options: [
      { id: 'a', text: 'The model performs well on training data but poorly on unseen data' },
      { id: 'b', text: 'The model is too simple to capture the pattern in the data' },
      { id: 'c', text: 'The model trains too slowly' },
      { id: 'd', text: 'The dataset has too many rows' },
    ],
    correct: 'a',
  },
  {
    id: 't3', dimension: 'technical', type: 'mcq',
    prompt: 'Which SQL clause filters groups after aggregation?',
    options: [
      { id: 'a', text: 'WHERE' }, { id: 'b', text: 'HAVING' },
      { id: 'c', text: 'ORDER BY' }, { id: 'd', text: 'LIMIT' },
    ],
    correct: 'b',
  },
  {
    id: 't4', dimension: 'technical', type: 'mcq',
    prompt: 'What does a large language model (LLM) do at each generation step?',
    options: [
      { id: 'a', text: 'Looks up the answer in a database of facts' },
      { id: 'b', text: 'Predicts the next token from the context so far' },
      { id: 'c', text: 'Runs the user’s code and returns its output' },
      { id: 'd', text: 'Searches the internet for matching pages' },
    ],
    correct: 'b',
  },
  {
    id: 'p1', dimension: 'problem_solving', type: 'mcq',
    prompt: 'You must find whether a value exists in a sorted list of 1,000,000 numbers. Which approach is the most efficient?',
    options: [
      { id: 'a', text: 'Check every element from the start' },
      { id: 'b', text: 'Binary search' },
      { id: 'c', text: 'Sort the list again, then scan' },
      { id: 'd', text: 'Copy the list, then scan' },
    ],
    correct: 'b',
  },
  {
    id: 'p2', dimension: 'problem_solving', type: 'mcq',
    prompt: 'A program works for small inputs but is far too slow for large ones. What is the best first step?',
    options: [
      { id: 'a', text: 'Buy a faster machine' },
      { id: 'b', text: 'Rewrite it in another language' },
      { id: 'c', text: 'Identify where the time is spent and check the algorithm’s complexity' },
      { id: 'd', text: 'Remove the comments' },
    ],
    correct: 'c',
  },
  {
    id: 'p3', dimension: 'problem_solving', type: 'mcq',
    prompt: 'What is the output of the following Python code?\n\nx = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))',
    options: [
      { id: 'a', text: '3' }, { id: 'b', text: '4' },
      { id: 'c', text: 'An error' }, { id: 'd', text: '1' },
    ],
    correct: 'b',
  },
  {
    id: 'p4', dimension: 'problem_solving', type: 'mcq',
    prompt: 'A feature request is vague. What should you do first?',
    options: [
      { id: 'a', text: 'Start coding the most likely interpretation' },
      { id: 'b', text: 'Clarify the goal, users and constraints before building' },
      { id: 'c', text: 'Wait until someone else defines it' },
      { id: 'd', text: 'Copy a similar feature from another product' },
    ],
    correct: 'b',
  },
  // Self-rated items: 1 (not at all) – 5 (very confident). Reported as such.
  {
    id: 'c1', dimension: 'communication', type: 'scale',
    prompt: 'I can explain a technical concept to a non-technical person clearly.',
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
    prompt: 'I have practised answering technical interview questions out loud.',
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
  technical: 'Start the AI & Generative AI Foundations pathway, beginning with AI Foundations and Python Foundations.',
  problem_solving: 'Practise explaining your approach step by step; use a Campus interview round on programming fundamentals once available.',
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
  const pathwayKey = str(b.pathwayKey, 60) || DEFAULT_PATHWAY_KEY;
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
  PATHWAYS, DEFAULT_PATHWAY_KEY, PROJECT_TEMPLATES,
  DIMENSIONS, DIMENSION_ORDER, QUESTIONS,
  getPublicQuestions, scoreAssessment, buildRecommendations, validateProfileInput,
};
