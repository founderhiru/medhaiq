// config/campus-interview-prep.js — Campus interview-prep role presets.
//
// Each preset gives a student a realistic fresher role title and job
// description to paste into the normal MedhaIQ interview setup, so the
// interview focuses on what the learning pathway taught. Nothing here starts
// an interview or changes how interviews work. Draft until human-reviewed.

const PRESETS = [
  {
    key: 'genai-developer', status: 'draft',
    roleTitle: 'Generative AI Developer (Fresher)',
    summary: 'Prompting, retrieval-augmented generation, and building small tool-using assistants.',
    afterWeek: 10,
    relatedModules: ['genai_llms', 'embeddings_rag', 'agents_tools', 'python_foundations'],
    jdText: 'We are hiring a fresher Generative AI Developer. You will build and test LLM-powered features using Python. Responsibilities: design and evaluate prompts; build retrieval-augmented generation (RAG) pipelines with embeddings and a vector store; connect models to tools through function calling with sensible limits and approval steps; measure answer quality on fixed test cases and explain failures such as hallucination; follow responsible AI practice for privacy and bias. Requirements: Python, basic machine learning knowledge, clear communication, and at least one small project you can explain end to end.',
    beReady: [
      'Explain how a large language model produces text, and why it can sound confident and still be wrong.',
      'Walk through a RAG pipeline and say where it can fail: chunking, retrieval or generation.',
      'How would you compare two prompts fairly?',
      'What is tool calling, and what limits would you put on an agent?',
      'How do you protect user data when sending text to a model?',
      'Describe one project you built and what you would improve.',
    ],
  },
  {
    key: 'ml-engineer', status: 'draft',
    roleTitle: 'Machine Learning Engineer (Fresher)',
    summary: 'Data preparation, model training and honest evaluation.',
    afterWeek: 5,
    relatedModules: ['python_foundations', 'data_and_ml', 'ai_foundations'],
    jdText: 'We are hiring a fresher Machine Learning Engineer. You will prepare data, train and evaluate models, and report results honestly. Responsibilities: clean and explore datasets with Python, NumPy and pandas; split data correctly and avoid leakage; train a baseline and a scikit-learn model; evaluate with precision, recall and other suitable metrics, including on imbalanced data; explain overfitting and how you would reduce it. Requirements: Python, statistics basics, and the ability to explain modelling choices to non-technical teammates.',
    beReady: [
      'What is data leakage, and how can it make results look better than they are?',
      'Explain overfitting and two ways to reduce it.',
      'When is accuracy a misleading metric? Give an example.',
      'Why train a simple baseline before a complex model?',
      'Explain supervised and unsupervised learning with an example of each.',
      'Walk me through how you would clean a messy CSV file.',
    ],
  },
  {
    key: 'ai-engineer-intern', status: 'draft',
    roleTitle: 'AI Engineer Intern',
    summary: 'A broad AI fundamentals round covering concepts, Python and responsible AI.',
    afterWeek: 7,
    relatedModules: ['ai_foundations', 'python_foundations', 'genai_llms', 'responsible_ai'],
    jdText: 'We are hiring an AI Engineer Intern for a six-month internship. You will support the team on machine learning and generative AI work. Responsibilities: write clear Python; understand how ML systems are built and why they fail; use large language models safely and know their limits; review features for bias, privacy and security; document what you do. Requirements: final-year or recent graduate in engineering or computer science, curiosity, and a willingness to learn quickly.',
    beReady: [
      'What is the difference between AI, machine learning, deep learning and generative AI?',
      'Name three reasons a machine learning model can fail in the real world.',
      'Write or describe a Python function that cleans a list of records.',
      'What are the main risks of using a large language model in a product?',
      'How would you check a feature for bias?',
      'Why do you want to work in AI?',
    ],
  },
  {
    key: 'data-analyst-ai', status: 'draft',
    roleTitle: 'Data Analyst, AI-enabled (Fresher)',
    summary: 'Analysing data with Python and using AI tools responsibly.',
    afterWeek: 5,
    relatedModules: ['python_foundations', 'data_and_ml', 'responsible_ai'],
    jdText: 'We are hiring a fresher Data Analyst who uses Python and AI tools. Responsibilities: load, clean and summarise data with pandas; build simple predictive models and judge whether they are good enough to use; use AI assistants for analysis while checking their output; protect personal data and explain results clearly to business teams. Requirements: Python or SQL basics, attention to detail, and clear written and spoken communication.',
    beReady: [
      'How would you find and handle missing values in a dataset?',
      'Explain precision and recall in plain language.',
      'How do you check that an AI tool\'s answer about your data is correct?',
      'What personal data should never be pasted into an external AI tool?',
      'Describe an analysis you did and what decision it supported.',
      'How would you explain a model\'s limits to a manager?',
    ],
  },
  {
    key: 'project-walkthrough', status: 'draft',
    roleTitle: 'AI Project Walkthrough (Fresher)',
    summary: 'Practise explaining your own AI project clearly, honestly and under questioning.',
    afterWeek: 12,
    relatedModules: ['career_interview_prep', 'responsible_ai'],
    jdText: 'We are hiring a fresher for an AI team and the main interview is a walkthrough of a project you built. We will ask what problem you solved, why you chose your approach, what data you used, how you measured success, what went wrong, what risks you considered for bias and privacy, and what you would do next. Requirements: ownership of your work, honest description of your contribution, and clear communication.',
    beReady: [
      'Give a two-minute explanation of your project: problem, approach, result.',
      'What was your exact contribution, and what did others do?',
      'How did you measure whether it worked?',
      'What was the hardest bug or failure, and how did you fix it?',
      'What bias, privacy or security risks did you consider?',
      'If you had another month, what would you improve first?',
    ],
  },
];

const SETUP_STEPS = [
  'Pick a role below and press "Copy job description".',
  'Press "Open interview setup" to go to the normal MedhaIQ interview page.',
  'Enter the role title shown on the card and choose the earliest career stage offered.',
  'Paste the job description into the job description box, then start the interview.',
  'Read your report afterwards, revisit the related modules, and try again.',
];

module.exports = { PRESETS, SETUP_STEPS };
