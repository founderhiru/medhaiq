// content/campus/ai_career_ready/index.js
//
// AI Career Ready — 5 weeks, 10 short modules, for any final-year student or
// fresh graduate. Not a coding course.
//
// Phase A: five modules reuse lessons already drafted in the earlier
// pathway (by lesson key). Five tool and applied-skills modules are listed as
// `upcoming` and shown honestly as "in preparation"; they carry no lessons,
// quizzes or progress until they are written and reviewed.
//
// VERSIONED CONTENT: bump `version` on any content change.
// REVIEW STATUS: every lesson is 'draft' until a named reviewer approves it.

const old = require('../ai_genai_foundations');

const lessonIndex = {};
const exerciseIndex = {};
const quizIndex = {};
old.modules.forEach((m) => {
  m.lessons.forEach((l) => { lessonIndex[l.key] = l; });
  m.exercises.forEach((e) => { exerciseIndex[e.key] = e; });
  m.quiz.forEach((q) => { quizIndex[q.id] = q; });
});
const lessons = (...keys) => keys.map((k) => {
  if (!lessonIndex[k]) throw new Error(`ai_career_ready: unknown lesson ${k}`);
  return lessonIndex[k];
});
const exercises = (...keys) => keys.map((k) => {
  if (!exerciseIndex[k]) throw new Error(`ai_career_ready: unknown exercise ${k}`);
  return exerciseIndex[k];
});
const quiz = (...ids) => ids.map((i) => {
  if (!quizIndex[i]) throw new Error(`ai_career_ready: unknown quiz item ${i}`);
  return quizIndex[i];
});

const opt = (a, b, c) => [{ id: 'a', text: a }, { id: 'b', text: b }, { id: 'c', text: c }];

module.exports = {
  key: 'ai_career_ready',
  name: 'AI Career Ready',
  version: '0.1.0-draft',
  weeks: 5,
  review: {
    status: 'draft',
    reviewedBy: null,
    reviewedAt: null,
    notes: 'Drafted for review. A named human reviewer must check facts, quiz answer keys and every cited source before any lesson is approved.',
  },
  overview: {
    audience: 'University students, final-year students and fresh graduates from any branch who want to use AI well, prepare for AI-related interviews and plan a recognised certification.',
    prerequisites: [
      'No programming is needed.',
      'A computer or phone with internet access.',
      'Free accounts for the AI tools used in later modules; every core resource is free.',
    ],
    outcomes: [
      'Explain in plain language what AI and large language models can and cannot do.',
      'Use AI tools responsibly: protect private data, respect your college’s rules and check output before relying on it.',
      'Write clear prompts and judge whether an AI answer is reliable.',
      'Describe your AI skills with evidence on a CV and in interviews.',
      'Choose a global AI certification and build a study plan for it.',
    ],
    weeklyHoursNote: 'Hours cover the modules published so far: lesson reading time tripled for practice and note-taking, plus 15 minutes per knowledge check and about an hour per exercise. Free external courses recommended alongside are extra.',
  },
  schedule: [
    { week: 1, module: 'ai_basics', title: 'What AI is and how it works', lessons: ['ai-ml-dl-genai', 'ai-strengths-limits', 'how-llms-work'], exercise: 'm1-ex1', quiz: true,
      outcome: 'You can explain AI, machine learning and generative AI in plain language, and say where AI is strong and where it fails.' },
    { week: 1, module: 'ai_responsibly', title: 'Using AI responsibly', lessons: ['bias-fairness', 'privacy-security', 'transparency-governance'], exercise: 'm7-ex1', quiz: true,
      outcome: 'You can protect private data, spot bias risks and describe what responsible AI use looks like at study and at work.' },
    { week: 2, module: 'prompting_checking', title: 'Prompting and checking AI output', lessons: ['prompting', 'llm-limits'], exercise: 'm4-ex1', quiz: true,
      outcome: 'You can write a clear prompt, recognise a hallucination and verify an AI answer before you use it.' },
    { week: 2, upcoming: 'ai_assistants', title: 'Choosing and using AI assistants', outcome: 'You will compare ChatGPT, Claude and Gemini on the same task and choose the right one for the job.' },
    { week: 3, upcoming: 'research_tools', title: 'Research and learning tools', outcome: 'You will use Perplexity and NotebookLM to research a topic and study from your own notes, with sources.' },
    { week: 3, upcoming: 'workplace_creation_tools', title: 'Workplace and creation tools', outcome: 'You will use Microsoft Copilot and Canva AI for everyday office and design tasks.' },
    { week: 4, upcoming: 'research_documents', title: 'Research and document analysis', outcome: 'You will summarise, compare and extract insights from documents, and check what the AI got wrong.' },
    { week: 4, upcoming: 'presentations_data_productivity', title: 'Presentations, data insights and productivity', outcome: 'You will build a presentation, read a simple dataset with AI help and automate one routine task without code.' },
    { week: 5, module: 'career_cv', title: 'AI careers and CV evidence', lessons: ['ai-resume', 'project-stories'], exercise: 'm8-ex1', quiz: true,
      outcome: 'You can describe your AI skills with evidence, and explain a project or assignment in two minutes.' },
    { week: 5, module: 'interviews_certification', title: 'AI interviews and your certification plan', lessons: ['ai-interviews'], exercise: 'm10-ex1', quiz: true,
      outcome: 'You can answer AI-related interview questions honestly and you have a written plan for one global certification.' },
  ],
  upcoming: [
    { key: 'ai_assistants', title: 'Choosing and using AI assistants', week: 2,
      summary: 'ChatGPT, Claude and Gemini: what each is good at, free-tier limits, and how to compare them fairly.',
      topics: ['ChatGPT', 'Claude', 'Gemini', 'Comparing assistants on one task'] },
    { key: 'research_tools', title: 'Research and learning tools', week: 3,
      summary: 'Finding, reading and studying with AI while keeping track of sources.',
      topics: ['Perplexity', 'NotebookLM', 'Citing and checking sources'] },
    { key: 'workplace_creation_tools', title: 'Workplace and creation tools', week: 3,
      summary: 'Everyday office and design work with AI.',
      topics: ['Microsoft Copilot', 'Canva AI', 'Free-tier and access notes'] },
    { key: 'research_documents', title: 'Research and document analysis', week: 4,
      summary: 'Summarising, comparing and extracting from documents, then checking the result.',
      topics: ['Summaries', 'Comparisons', 'Fact-checking AI output'] },
    { key: 'presentations_data_productivity', title: 'Presentations, data insights and productivity', week: 4,
      summary: 'Presentations, simple data insight and no-code workflow automation.',
      topics: ['Presentations', 'Reading a dataset with AI', 'No-code automation'] },
  ],
  modules: [
    {
      key: 'ai_basics', title: 'What AI is and how it works', weeks: 0.5, status: 'draft',
      summary: 'A plain-language foundation: what AI, machine learning and generative AI mean, how chatbots produce text, and where they go wrong.',
      objectives: [
        'Explain AI, machine learning, deep learning and generative AI in plain language.',
        'Describe what a large language model does at each step and what a context window limits.',
        'Name the main strengths and limits of AI systems.',
      ],
      lessons: lessons('ai-ml-dl-genai', 'ai-strengths-limits', 'how-llms-work'),
      quiz: quiz('m1q1', 'm1q2', 'm1q4', 'm4q1', 'm4q4'),
      exercises: exercises('m1-ex1'),
    },
    {
      key: 'ai_responsibly', title: 'Using AI responsibly', weeks: 0.5, status: 'draft',
      summary: 'Protect private data, notice bias, and use AI honestly in study and work.',
      objectives: [
        'Explain why performance should be checked across different groups of people.',
        'Apply data minimisation when using AI tools.',
        'Describe the NIST AI Risk Management Framework at a high level.',
      ],
      lessons: lessons('bias-fairness', 'privacy-security', 'transparency-governance'),
      quiz: [
        ...quiz('m7q1', 'm7q2', 'm7q3'),
        {
          id: 'cr-r1', lesson: 'privacy-security',
          prompt: 'You want an AI assistant to summarise a confidential company document for you. What is the safest first step?',
          options: opt('Paste the whole document into any free tool and delete the chat afterwards.', 'Check your organisation’s rules, use only approved tools and remove personal data where you are allowed to use the tool at all.', 'Retype the document slightly differently so it cannot be recognised.'),
          correct: 'b',
          explanation: 'Confidentiality is governed by your organisation’s policy and the tool’s terms, not by whether you delete a chat. Use approved tools and share the minimum data.',
        },
      ],
      exercises: exercises('m7-ex1'),
    },
    {
      key: 'prompting_checking', title: 'Prompting and checking AI output', weeks: 0.5, status: 'draft',
      summary: 'Ask clearly, then verify. Writing good prompts and catching confident mistakes.',
      objectives: [
        'Write a prompt that states the task, audience, format and constraints.',
        'Recognise a hallucination and decide how to verify it.',
      ],
      lessons: lessons('prompting', 'llm-limits'),
      quiz: [
        ...quiz('m4q2', 'm4q3'),
        {
          id: 'cr-p1', lesson: 'prompting',
          prompt: 'Which prompt is most likely to produce a useful result?',
          options: opt('Tell me about marketing.', 'Write three email subject lines, each under 60 characters and in a friendly tone, for a campus-placement webinar.', 'Marketing email.'),
          correct: 'b',
          explanation: 'It states the task, the length limit, the tone and the audience. Vague prompts get generic answers.',
        },
        {
          id: 'cr-p2', lesson: 'llm-limits',
          prompt: 'An AI assistant gives a confident statistic with no source. What should you do before using it in your assignment?',
          options: opt('Use it, because the tone was confident.', 'Ask the same assistant if it is sure and accept a yes.', 'Find the figure in a reliable primary source and cite that source instead.'),
          correct: 'c',
          explanation: 'Confidence is not evidence. Verify against a primary source, and cite the source rather than the assistant.',
        },
      ],
      exercises: exercises('m4-ex1'),
    },
    {
      key: 'career_cv', title: 'AI careers and CV evidence', weeks: 0.5, status: 'draft',
      summary: 'Show what you can do with AI, with evidence and honesty.',
      objectives: [
        'Write CV bullets that show a task, what you did and the result.',
        'Explain a project or assignment, including your own contribution, in two minutes.',
      ],
      lessons: lessons('ai-resume', 'project-stories'),
      quiz: [
        ...quiz('m8q1', 'm8q2', 'm8q3'),
        {
          id: 'cr-c1', lesson: 'ai-resume',
          prompt: 'Which is the best way to show AI skills on your CV?',
          options: opt('Write “AI expert” in your summary.', 'List every AI tool name as a skill, with no context.', 'Describe a specific task, the tool you used, what you checked yourself and the outcome.'),
          correct: 'c',
          explanation: 'Specific evidence is believable and gives an interviewer something to ask about. Labels and tool lists do not.',
        },
      ],
      exercises: exercises('m8-ex1'),
    },
    {
      key: 'interviews_certification', title: 'AI interviews and your certification plan', weeks: 0.5, status: 'draft',
      summary: 'Answer AI questions honestly, then choose one global certification and plan for it.',
      objectives: [
        'Answer AI-related interview questions honestly, including questions you cannot fully answer.',
        'Explain that global certifications are issued by the provider, not by MedhaIQ.',
        'Draft a study plan for one certification from its official exam guide.',
      ],
      lessons: lessons('ai-interviews'),
      quiz: [
        ...quiz('m8q4'),
        {
          id: 'cr-i1', lesson: 'ai-interviews',
          prompt: 'An interviewer asks whether you used AI in your project. What is the best answer?',
          options: opt('Say you did everything yourself, to be safe.', 'Explain honestly what the AI did, what you decided and what you checked yourself.', 'Say AI did most of it, since that is the point.'),
          correct: 'b',
          explanation: 'Honest, specific answers show judgment. Overclaiming is easy to expose with a follow-up question.',
        },
        {
          id: 'cr-i2', lesson: 'ai-interviews',
          prompt: 'Which statement about global AI certifications such as AWS, Google, NVIDIA or Microsoft is correct?',
          options: opt('They are issued by the provider after you pass its own exam; MedhaIQ practice does not award them.', 'MedhaIQ awards them when you finish its pathway.', 'They are issued by MedhaIQ on behalf of the provider.'),
          correct: 'a',
          explanation: 'Only the provider’s exam earns the provider’s credential. MedhaIQ completion and practice records are separate and say so.',
        },
        {
          id: 'cr-i3', lesson: 'ai-interviews',
          prompt: 'You plan to sit a certification exam in five weeks. What is the most sensible plan?',
          options: opt('Read the official exam guide, map each domain to study time, practise with official sample questions, then book a date.', 'Memorise answers from a forum, then book the exam.', 'Skip the exam guide and start with practice tests.'),
          correct: 'a',
          explanation: 'The exam guide lists the domains and weights. Study time should follow it, and official practice material shows the real question style.',
        },
      ],
      exercises: [
        {
          key: 'm10-ex1', title: 'Your certification plan',
          brief: 'Pick one certification from the MedhaIQ catalogue that fits your goal. Open its official exam guide and write a one-page plan: the exam domains, how many hours you will give each, the free official resources you will use, and a target exam date.',
          deliverable: 'A one-page study plan with domains, hours per domain, resources and a target date.',
        },
      ],
    },
  ],
};
