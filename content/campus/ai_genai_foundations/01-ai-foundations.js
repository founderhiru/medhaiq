// Module 1 — AI Foundations (week 1). DRAFT: pending subject-matter review.
module.exports = {
  key: 'ai_foundations',
  title: 'AI Foundations',
  weeks: 1,
  status: 'draft',
  summary: 'What AI, machine learning and deep learning are, how ML systems are built, and where they fail.',
  objectives: [
    'Distinguish AI, machine learning, deep learning and generative AI.',
    'Describe the main steps in building a machine learning system.',
    'Explain why models fail and why human oversight matters.',
  ],
  lessons: [
    {
      key: 'ai-ml-dl-genai', title: 'AI, ML, deep learning and generative AI', minutes: 12, status: 'draft',
      objectives: ['Place AI, ML, deep learning and generative AI in the right relationship.', 'Name the three main learning paradigms.'],
      blocks: [
        { t: 'p', x: 'Artificial intelligence (AI) is the broad goal of building systems that perform tasks we associate with human intelligence, such as understanding language, recognising images or making decisions. Machine learning (ML) is one approach to AI: instead of writing explicit rules, we let a system learn patterns from data. Deep learning is a subset of ML that uses neural networks with many layers. Generative AI refers to models that create new content such as text, images or code.' },
        { t: 'ul', x: [
          'Supervised learning: learn from labelled examples (for example, emails marked spam or not spam).',
          'Unsupervised learning: find structure in unlabelled data (for example, grouping customers into segments).',
          'Reinforcement learning: learn by trial and error from rewards (for example, a game-playing agent).',
        ] },
        { t: 'note', x: 'Rule of thumb: every deep learning system is a machine learning system, and every machine learning system is an AI system, but not the other way round. A rule-based chess program is AI without being ML.' },
      ],
      sources: ['google_mlcc', 'aima'],
    },
    {
      key: 'building-ml-systems', title: 'How machine learning systems are built', minutes: 15, status: 'draft',
      objectives: ['List the stages of an ML project.', 'Explain why data is split into training, validation and test sets.'],
      blocks: [
        { t: 'p', x: 'A typical ML project moves through these stages: define the problem and the success measure, collect and clean data, split the data, train a model, evaluate it, deploy it, then monitor it. Most real-world effort goes into data, not model code.' },
        { t: 'ul', x: [
          'Training set: the data the model learns from.',
          'Validation set: used to compare models and tune settings during development.',
          'Test set: held back until the end to estimate performance on genuinely unseen data.',
        ] },
        { t: 'p', x: 'Splitting matters because a model can memorise its training data. Measuring performance on the same data it learned from gives an overly optimistic picture. A common mistake is data leakage: information from the test data accidentally influencing training, which makes results look better than they will be in practice.' },
        { t: 'note', x: 'Deployment is not the end. Data in the real world changes over time, so a model that worked at launch can degrade. Monitoring is part of the system.' },
      ],
      sources: ['google_mlcc'],
    },
    {
      key: 'ai-strengths-limits', title: 'Where AI works, and where it fails', minutes: 12, status: 'draft',
      objectives: ['Give examples of tasks that suit ML and tasks that do not.', 'Identify common causes of model failure.'],
      blocks: [
        { t: 'p', x: 'ML works well when there are many examples, the pattern is stable, and an occasional mistake is tolerable or can be caught by a person. It works poorly when data is scarce, the stakes of a single error are very high, or the world changes faster than the model can be updated.' },
        { t: 'ul', x: [
          'Biased or unrepresentative training data leads to unfair or inaccurate results for under-represented groups.',
          'Distribution shift: the data seen in production differs from the data seen in training.',
          'Spurious correlations: the model latches onto a pattern that is not causally related to the target.',
          'Overconfidence: a model can give an answer with no signal that it is unreliable.',
        ] },
        { t: 'p', x: 'For these reasons, responsible use of AI keeps a person in the loop for high-stakes decisions, tests on realistic data, and monitors results after launch. You will return to this in the Responsible AI module.' },
      ],
      sources: ['google_mlcc', 'aima'],
    },
  ],
  quiz: [
    {
      id: 'm1q1', lesson: 'ai-ml-dl-genai',
      prompt: 'Which statement about supervised learning is correct?',
      options: [
        { id: 'a', text: 'The model learns from examples that come with labels' },
        { id: 'b', text: 'The model learns only from a reward signal' },
        { id: 'c', text: 'The model never needs training data' },
        { id: 'd', text: 'The model can only group similar items' },
      ],
      correct: 'a',
      explanation: 'Supervised learning uses labelled examples, such as emails marked spam or not spam. Learning from rewards is reinforcement learning, and grouping unlabelled items is unsupervised learning.',
    },
    {
      id: 'm1q2', lesson: 'ai-ml-dl-genai',
      prompt: 'How are deep learning and machine learning related?',
      options: [
        { id: 'a', text: 'Machine learning is a subset of deep learning' },
        { id: 'b', text: 'Deep learning is a subset of machine learning' },
        { id: 'c', text: 'They are unrelated fields' },
        { id: 'd', text: 'Deep learning means learning without data' },
      ],
      correct: 'b',
      explanation: 'Deep learning is a subset of machine learning that uses neural networks with many layers.',
    },
    {
      id: 'm1q3', lesson: 'building-ml-systems',
      prompt: 'Why do we keep a separate test set that is not used during training?',
      options: [
        { id: 'a', text: 'To make training faster' },
        { id: 'b', text: 'To get an honest estimate of performance on unseen data' },
        { id: 'c', text: 'To increase the size of the training set' },
        { id: 'd', text: 'Because the test set is easier to label' },
      ],
      correct: 'b',
      explanation: 'A model can memorise its training data, so only data it has never seen gives an honest estimate of how it will perform in practice.',
    },
    {
      id: 'm1q4', lesson: 'ai-strengths-limits',
      prompt: 'A model trained on last year’s data gets worse after launch because customer behaviour has changed. What is this called?',
      options: [
        { id: 'a', text: 'Distribution shift' },
        { id: 'b', text: 'Supervised learning' },
        { id: 'c', text: 'Regularisation' },
        { id: 'd', text: 'Data labelling' },
      ],
      correct: 'a',
      explanation: 'Distribution shift happens when production data differs from training data. It is a reason to monitor models after deployment.',
    },
  ],
  exercises: [
    {
      key: 'm1-ex1', title: 'Dissect an AI product',
      brief: 'Pick one AI feature you use every day (for example, a recommendation, spam filter or voice assistant). Describe the task it performs, the data it probably learns from, which type of learning it most likely uses, and one way it could fail.',
      deliverable: 'A short written answer of about 150 to 200 words in your own words.',
    },
  ],
};
