// content/campus/ai_genai_foundations/index.js
//
// AI & Generative AI Foundations — 12 weeks, 8 modules.
// VERSIONED CONTENT: bump `version` on any content change so stored progress
// and quiz attempts record which version a student saw.
//
// REVIEW STATUS: all lessons and modules are 'draft'. Drafted for review, not
// yet checked by a subject-matter expert. To publish a lesson or module set
// its `status` to 'approved' after review and record the reviewer below.

module.exports = {
  key: 'ai_genai_foundations',
  name: 'AI & Generative AI Foundations',
  version: '0.1.0-draft',
  weeks: 12,
  review: {
    status: 'draft',
    reviewedBy: null,
    reviewedAt: null,
    notes: 'Drafted for review. Verify facts, code samples, quiz answer keys and every cited source before approving.',
  },
  overview: {
    audience: 'Final-year engineering students and recent graduates preparing for AI, ML and software roles.',
    prerequisites: [
      'Some programming exposure in any language (loops, functions, variables).',
      'School-level mathematics; no advanced maths is required.',
      'A computer with internet access and the ability to install Python.',
    ],
    outcomes: [
      'Explain how machine learning systems and large language models work, and where they fail.',
      'Write Python to clean, explore and model data, and evaluate a model honestly.',
      'Build a small retrieval-augmented generation (RAG) assistant and explain its design choices.',
      'Design a tool-calling agent with sensible limits and approval steps.',
      'Assess an AI project for bias, privacy and security risks.',
      'Explain your projects and answer AI and ML interview questions with confidence.',
    ],
    weeklyHoursNote: 'Hours are an estimate: lesson reading time tripled for practice and note-taking, plus 15 minutes per knowledge check and about an hour per exercise. Your pace may differ.',
  },
  // Week-by-week plan. Validated against the modules below: every lesson,
  // quiz and exercise must appear exactly once, in module order, and the
  // weeks must run 1..12 without gaps.
  schedule: [
    { week: 1,  module: 'ai_foundations',        title: 'How AI and machine learning work',            lessons: ['ai-ml-dl-genai', 'building-ml-systems', 'ai-strengths-limits'], exercise: 'm1-ex1', quiz: true,
      outcome: 'You can place AI, ML and generative AI correctly, describe how an ML system is built, and name the main reasons models fail.' },
    { week: 2,  module: 'python_foundations',    title: 'Python core: types, control flow, functions',  lessons: ['python-basics', 'python-functions-errors'], exercise: null, quiz: false,
      outcome: 'You can write Python with lists, dictionaries, loops, functions and error handling.' },
    { week: 3,  module: 'python_foundations',    title: 'Python for data: files, NumPy and pandas',     lessons: ['python-data'], exercise: 'm2-ex1', quiz: true,
      outcome: 'You can load a CSV or JSON file, filter and summarise it, and structure code into reusable functions.' },
    { week: 4,  module: 'data_and_ml',           title: 'Preparing data and training models',           lessons: ['data-preparation', 'models-and-training'], exercise: null, quiz: false,
      outcome: 'You can prepare data without leakage and explain how common models learn and overfit.' },
    { week: 5,  module: 'data_and_ml',           title: 'Evaluating models honestly',                   lessons: ['evaluating-models'], exercise: 'm3-ex1', quiz: true,
      outcome: 'You can train a baseline and a model in scikit-learn and interpret precision, recall and imbalance.' },
    { week: 6,  module: 'genai_llms',            title: 'How LLMs work and how to prompt them',         lessons: ['how-llms-work', 'prompting'], exercise: null, quiz: false,
      outcome: 'You can explain tokens, context windows and next-token prediction, and write clear prompts.' },
    { week: 7,  module: 'genai_llms',            title: 'LLM limits and evaluating output',             lessons: ['llm-limits'], exercise: 'm4-ex1', quiz: true,
      outcome: 'You can recognise hallucination and compare prompt designs on a fixed set of test cases.' },
    { week: 8,  module: 'embeddings_rag',        title: 'Embeddings and the RAG pipeline',              lessons: ['embeddings', 'rag-architecture'], exercise: null, quiz: false,
      outcome: 'You can explain embeddings, similarity search and each stage of a RAG pipeline.' },
    { week: 9,  module: 'embeddings_rag',        title: 'Retrieval quality and your first RAG build',   lessons: ['retrieval-quality'], exercise: 'm5-ex1', quiz: true,
      outcome: 'You have a working mini RAG over five documents and can tell retrieval failures from generation failures.' },
    { week: 10, module: 'agents_tools',          title: 'Agents and tool calling',                      lessons: ['what-is-an-agent', 'tool-calling', 'reliable-agents'], exercise: 'm6-ex1', quiz: true,
      outcome: 'You can design a tool-calling agent with schemas, step limits, approval gates and injection defences.' },
    { week: 11, module: 'responsible_ai',        title: 'Responsible AI',                               lessons: ['bias-fairness', 'privacy-security', 'transparency-governance'], exercise: 'm7-ex1', quiz: true,
      outcome: 'You can review a project for bias, privacy and security, and describe the NIST AI RMF functions.' },
    { week: 12, module: 'career_interview_prep', title: 'Career and interview preparation',             lessons: ['project-stories', 'ai-resume', 'ai-interviews'], exercise: 'm8-ex1', quiz: true,
      outcome: 'You have a two-minute project explanation and strong resume bullets, ready to practise in a MedhaIQ interview.' },
  ],
  modules: [
    require('./01-ai-foundations'),
    require('./02-python-foundations'),
    require('./03-data-and-ml'),
    require('./04-generative-ai-llms'),
    require('./05-embeddings-rag'),
    require('./06-agents-tool-calling'),
    require('./07-responsible-ai'),
    require('./08-career-interview-prep'),
  ],
};
