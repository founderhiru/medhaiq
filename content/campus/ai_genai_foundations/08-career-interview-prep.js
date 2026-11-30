// Module 8 — Career and Interview Preparation (week 12). DRAFT: pending subject-matter review.
module.exports = {
  key: 'career_interview_prep',
  title: 'Career and Interview Preparation',
  weeks: 1,
  status: 'draft',
  summary: 'Turning your learning and projects into a credible resume, a clear story and confident interview answers.',
  objectives: [
    'Explain a project clearly, including your own contribution.',
    'Write resume bullets that show action and result.',
    'Prepare for technical and behavioural interview questions for AI roles.',
  ],
  lessons: [
    {
      key: 'project-stories', title: 'Turning projects into stories', minutes: 15, status: 'draft',
      objectives: ['Structure an answer with situation, task, action and result.', 'Describe your own contribution honestly.'],
      blocks: [
        { t: 'p', x: 'Interviewers use your projects to judge how you think. A strong explanation covers the problem, why it mattered, the options you considered, what you built, what went wrong, and what you would do differently. The STAR structure (Situation, Task, Action, Result) keeps behavioural answers focused.' },
        { t: 'ul', x: [
          'Say "I" for what you did and "we" for what the team did; be precise about your own contribution.',
          'Give at least one number or concrete outcome where you honestly have one.',
          'Be ready to explain every line of code, every design choice and every claim in your project.',
          'If you used AI tools to help, say so plainly and be able to explain and defend what the final work does.',
        ] },
        { t: 'note', x: 'Work you cannot explain is not evidence of skill. MedhaIQ project assessments ask for your own explanation for exactly this reason.' },
      ],
      sources: ['rework_interview'],
    },
    {
      key: 'ai-resume', title: 'A resume for AI and software roles', minutes: 15, status: 'draft',
      objectives: ['Write action-and-result bullets.', 'Organise skills and projects credibly.'],
      blocks: [
        { t: 'p', x: 'A fresher’s resume is mostly projects and skills, so each project entry needs to show what you did and what happened. A useful bullet pattern is: strong verb, what you built or changed, how (tools or method), and the outcome.' },
        { t: 'code', x: "Weak:   Worked on a chatbot project using Python.\nStronger: Built a college-FAQ assistant using retrieval-augmented\n          generation; answered 40 of 50 test questions correctly\n          against a hand-labelled set." },
        { t: 'ul', x: [
          'Link to working code or a demo for each major project.',
          'List only skills you could discuss for several minutes in an interview.',
          'Keep it to one page, with consistent formatting and no spelling errors.',
        ] },
        { t: 'p', x: 'Use Resume Intelligence in MedhaIQ to see how your resume reads against a target role.' },
      ],
      sources: ['rework_interview'],
    },
    {
      key: 'ai-interviews', title: 'Preparing for AI and ML interviews', minutes: 20, status: 'draft',
      objectives: ['Anticipate the main question types.', 'Handle questions you cannot fully answer.'],
      blocks: [
        { t: 'p', x: 'Expect a mix of fundamentals (data structures, Python, SQL), machine learning concepts (overfitting, metrics, data leakage), generative AI topics (how LLMs work, prompting, RAG, hallucination, tool calling), a deep dive into your projects, and behavioural questions.' },
        { t: 'ul', x: [
          'Explain trade-offs, not just definitions: why one chunk size, one metric or one model over another.',
          'Think aloud. Interviewers learn more from your reasoning than from a memorised answer.',
          'If you do not know, say so, state what you do know that is related, and explain how you would find out.',
          'Practise out loud, then review: the MedhaIQ practice interview gives structured feedback you can act on.',
        ] },
        { t: 'note', x: 'Use your weakest module quiz results from this pathway to decide what to practise first.' },
      ],
      sources: ['rework_interview', 'google_mlcc'],
    },
  ],
  quiz: [
    {
      id: 'm8q1', lesson: 'project-stories',
      prompt: 'What does STAR stand for in structuring an interview answer?',
      options: [
        { id: 'a', text: 'Situation, Task, Action, Result' },
        { id: 'b', text: 'Skill, Training, Attitude, Reference' },
        { id: 'c', text: 'Start, Think, Answer, Review' },
        { id: 'd', text: 'Strategy, Target, Approach, Reward' },
      ],
      correct: 'a',
      explanation: 'STAR stands for Situation, Task, Action, Result, a simple structure for behavioural answers.',
    },
    {
      id: 'm8q2', lesson: 'ai-resume',
      prompt: 'Which resume bullet is strongest?',
      options: [
        { id: 'a', text: 'Worked on an AI project' },
        { id: 'b', text: 'Responsible for a chatbot' },
        { id: 'c', text: 'Built a FAQ assistant using RAG; answered 40 of 50 test questions correctly' },
        { id: 'd', text: 'Familiar with Python and AI' },
      ],
      correct: 'c',
      explanation: 'The strongest bullet starts with an action verb, states what was built and how, and gives a concrete result.',
    },
    {
      id: 'm8q3', lesson: 'project-stories',
      prompt: 'You used an AI assistant while building a project. What is the best approach in an interview?',
      options: [
        { id: 'a', text: 'Hide it and claim you wrote everything yourself' },
        { id: 'b', text: 'Say how you used it, and be able to explain and defend the final work' },
        { id: 'c', text: 'Refuse to discuss the project' },
        { id: 'd', text: 'Say the AI wrote it so you do not need to understand it' },
      ],
      correct: 'b',
      explanation: 'Honesty about tools, combined with real understanding of the result, is both ethical and what interviewers are probing for.',
    },
    {
      id: 'm8q4', lesson: 'ai-interviews',
      prompt: 'You are asked a technical question you cannot fully answer. What is the best response?',
      options: [
        { id: 'a', text: 'Guess confidently without saying you are unsure' },
        { id: 'b', text: 'Stay silent' },
        { id: 'c', text: 'Say what you are unsure about, share related knowledge and explain how you would find the answer' },
        { id: 'd', text: 'Change the subject' },
      ],
      correct: 'c',
      explanation: 'Interviewers value honesty and reasoning. Showing what you know and how you would learn the rest builds more trust than bluffing.',
    },
  ],
  exercises: [
    {
      key: 'm8-ex1', title: 'Your two-minute project explanation and resume bullets',
      brief: 'Choose one project (from this pathway or your own). Write a two-minute spoken explanation covering the problem, your contribution, one challenge and the result. Then write three resume bullets for it using the strong-bullet pattern.',
      deliverable: 'The written explanation (about 250 words) and three resume bullets. Then practise saying it out loud in a MedhaIQ practice interview.',
    },
  ],
};
