// Module 7 — Responsible AI (week 11). DRAFT: pending subject-matter review.
module.exports = {
  key: 'responsible_ai',
  title: 'Responsible AI',
  weeks: 1,
  status: 'draft',
  summary: 'Bias, privacy, safety, transparency and governance for the AI systems you build.',
  objectives: [
    'Identify sources of bias and basic ways to detect and reduce it.',
    'Apply privacy and security basics to AI applications.',
    'Describe transparency practices and the NIST AI Risk Management Framework.',
  ],
  lessons: [
    {
      key: 'bias-fairness', title: 'Bias and fairness', minutes: 15, status: 'draft',
      objectives: ['Name common sources of bias.', 'Describe how to check for unequal performance.'],
      blocks: [
        { t: 'p', x: 'Bias in AI systems usually enters through data and design choices: training data that under-represents some groups, labels that reflect past human prejudice, features that act as proxies for sensitive attributes, or a success measure that ignores some users.' },
        { t: 'ul', x: [
          'Check performance separately for different groups, not only in aggregate. An overall accuracy figure can hide poor results for a minority group.',
          'Examine the training data: who is included, who is missing, and how labels were produced.',
          'Mitigations include collecting more representative data, reweighting, adjusting thresholds, and involving affected users in testing.',
        ] },
        { t: 'note', x: 'There is no single definition of fairness that fits every situation. Be explicit about which fairness goal you chose and why, and document the trade-offs.' },
      ],
      sources: ['google_mlcc', 'nist_airmf'],
    },
    {
      key: 'privacy-security', title: 'Privacy, security and safety', minutes: 15, status: 'draft',
      objectives: ['Apply data minimisation.', 'Recognise key security risks for LLM applications.'],
      blocks: [
        { t: 'p', x: 'Collect only the personal data you need, keep it only as long as you need it, protect it, and tell people clearly how it is used. In India, the Digital Personal Data Protection Act, 2023 sets obligations around consent and handling of personal data; check the current text and rules with a qualified adviser for any real product.' },
        { t: 'ul', x: [
          'Do not paste personal or confidential data into tools that you do not have permission to use for it.',
          'Redact or avoid sending identifiers (names, phone numbers, ID numbers) to a model when they are not needed for the task.',
          'Protect API keys: keep them on the server, never in browser code or a public repository.',
          'Guard against prompt injection and over-permissioned tools, as covered in the agents module.',
        ] },
        { t: 'note', x: 'Before sending any data to an AI service, ask three questions: do I need to send this at all, can I remove or mask the personal parts, and am I allowed to share it? If the answer to the last question is unclear, do not send it.' },
      ],
      sources: ['dpdp', 'nist_airmf'],
    },
    {
      key: 'transparency-governance', title: 'Transparency, accountability and governance', minutes: 15, status: 'draft',
      objectives: ['Describe model cards and human oversight.', 'Name the four NIST AI RMF functions.'],
      blocks: [
        { t: 'p', x: 'Transparency means people can understand what an AI system is for, what data it used, how well it works and where it should not be used. A model card is a short document that records a model’s intended use, training data, evaluation results across groups, and known limitations.' },
        { t: 'p', x: 'The NIST AI Risk Management Framework organises AI risk work into four functions: Govern (policies, roles and culture), Map (understand context and risks), Measure (assess and track them) and Manage (prioritise and act on them).' },
        { t: 'ul', x: [
          'Tell users when they are interacting with AI and when content is AI-generated.',
          'Keep a human accountable for decisions that significantly affect people, with a way to appeal or correct them.',
          'Be honest about AI assistance in your own work: use it as a tool, understand what you submit, and be ready to explain it.',
        ] },
      ],
      sources: ['nist_airmf', 'model_cards'],
    },
  ],
  quiz: [
    {
      id: 'm7q1', lesson: 'bias-fairness',
      prompt: 'Why should model performance be checked separately for different groups?',
      options: [
        { id: 'a', text: 'Because an overall average can hide poor results for a minority group' },
        { id: 'b', text: 'Because it makes training faster' },
        { id: 'c', text: 'Because it is required by the Python language' },
        { id: 'd', text: 'It is not necessary if overall accuracy is high' },
      ],
      correct: 'a',
      explanation: 'Aggregate metrics can mask large differences between groups, so results should be broken down by relevant groups.',
    },
    {
      id: 'm7q2', lesson: 'privacy-security',
      prompt: 'Which practice best reflects data minimisation?',
      options: [
        { id: 'a', text: 'Collect all available personal data in case it is useful later' },
        { id: 'b', text: 'Collect only the personal data needed for the stated purpose' },
        { id: 'c', text: 'Store all data permanently' },
        { id: 'd', text: 'Share data freely with partners' },
      ],
      correct: 'b',
      explanation: 'Data minimisation means collecting and keeping only what the purpose requires.',
    },
    {
      id: 'm7q3', lesson: 'transparency-governance',
      prompt: 'Which set names the four functions of the NIST AI Risk Management Framework?',
      options: [
        { id: 'a', text: 'Plan, Build, Test, Ship' },
        { id: 'b', text: 'Govern, Map, Measure, Manage' },
        { id: 'c', text: 'Collect, Clean, Train, Deploy' },
        { id: 'd', text: 'Detect, Respond, Recover, Report' },
      ],
      correct: 'b',
      explanation: 'The NIST AI RMF core consists of Govern, Map, Measure and Manage.',
    },
    {
      id: 'm7q4', lesson: 'privacy-security',
      prompt: 'Where should an LLM API key be stored in a web application?',
      options: [
        { id: 'a', text: 'In JavaScript that runs in the user’s browser' },
        { id: 'b', text: 'On the server, never exposed to the browser' },
        { id: 'c', text: 'In a public GitHub repository' },
        { id: 'd', text: 'In the page’s HTML comments' },
      ],
      correct: 'b',
      explanation: 'Keys exposed to the browser or a public repository can be copied and misused. Keep them on the server in environment variables.',
    },
  ],
  exercises: [
    {
      key: 'm7-ex1', title: 'Responsible AI review of your project',
      brief: 'Take one of your project ideas, or one of the three guided project templates. Write a short risk table covering bias, privacy, security and misuse: for each, name a concrete risk, who could be harmed, and one mitigation you would apply.',
      deliverable: 'A table with at least four rows and a one-paragraph statement on how a human stays accountable.',
    },
  ],
};
