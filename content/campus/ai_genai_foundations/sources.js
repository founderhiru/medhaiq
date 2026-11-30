// content/campus/ai_genai_foundations/sources.js
//
// Reference registry for the AI & Generative AI Foundations pathway.
// Every lesson cites sources by id from here. REVIEW CHECKLIST: before a
// lesson is marked status:'approved', the reviewer opens each cited URL and
// confirms it loads and supports the lesson's claims. Links were selected
// as primary or well-known references but have NOT yet been verified by a
// human (verified: false) — flip to true per source at review time.

const SOURCES = {
  google_mlcc: {
    title: 'Machine Learning Crash Course',
    publisher: 'Google for Developers',
    url: 'https://developers.google.com/machine-learning/crash-course',
  },
  aima: {
    title: 'Artificial Intelligence: A Modern Approach (book site)',
    publisher: 'Russell & Norvig, UC Berkeley',
    url: 'https://aima.cs.berkeley.edu/',
  },
  python_tutorial: {
    title: 'The Python Tutorial',
    publisher: 'Python Software Foundation',
    url: 'https://docs.python.org/3/tutorial/',
  },
  pandas_start: {
    title: 'Getting started with pandas',
    publisher: 'pandas documentation',
    url: 'https://pandas.pydata.org/docs/getting_started/index.html',
  },
  numpy_quickstart: {
    title: 'NumPy quickstart',
    publisher: 'NumPy documentation',
    url: 'https://numpy.org/doc/stable/user/quickstart.html',
  },
  sklearn_guide: {
    title: 'scikit-learn User Guide',
    publisher: 'scikit-learn',
    url: 'https://scikit-learn.org/stable/user_guide.html',
  },
  attention: {
    title: 'Attention Is All You Need',
    publisher: 'Vaswani et al., 2017 (arXiv)',
    url: 'https://arxiv.org/abs/1706.03762',
  },
  anthropic_prompting: {
    title: 'Prompt engineering overview',
    publisher: 'Anthropic documentation',
    url: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview',
  },
  word2vec: {
    title: 'Efficient Estimation of Word Representations in Vector Space',
    publisher: 'Mikolov et al., 2013 (arXiv)',
    url: 'https://arxiv.org/abs/1301.3781',
  },
  rag_paper: {
    title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
    publisher: 'Lewis et al., 2020 (arXiv)',
    url: 'https://arxiv.org/abs/2005.11401',
  },
  pgvector: {
    title: 'pgvector: open-source vector similarity search for Postgres',
    publisher: 'pgvector project (GitHub)',
    url: 'https://github.com/pgvector/pgvector',
  },
  react_paper: {
    title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
    publisher: 'Yao et al., 2022 (arXiv)',
    url: 'https://arxiv.org/abs/2210.03629',
  },
  anthropic_tools: {
    title: 'Tool use with Claude',
    publisher: 'Anthropic documentation',
    url: 'https://docs.claude.com/en/agents-and-tools/tool-use/overview',
  },
  anthropic_agents: {
    title: 'Building effective agents',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/research/building-effective-agents',
  },
  nist_airmf: {
    title: 'AI Risk Management Framework',
    publisher: 'NIST',
    url: 'https://www.nist.gov/itl/ai-risk-management-framework',
  },
  model_cards: {
    title: 'Model Cards for Model Reporting',
    publisher: 'Mitchell et al., 2018 (arXiv)',
    url: 'https://arxiv.org/abs/1810.03993',
  },
  dpdp: {
    title: 'Digital Personal Data Protection Act, 2023',
    publisher: 'Government of India (India Code / MeitY)',
    url: 'https://www.meity.gov.in/data-protection-framework',
  },
  rework_interview: {
    title: 'Use structured interviewing',
    publisher: 'Google re:Work',
    url: 'https://rework.withgoogle.com/guides/hiring-use-structured-interviewing/steps/introduction/',
  },
};

Object.values(SOURCES).forEach((s) => { s.verified = false; });

module.exports = { SOURCES };
