// content/campus/certifications.js — global AI certifications and how the
// AI & GenAI Foundations pathway relates to each.
//
// IMPORTANT: this is reference content, not an endorsement and not a promise
// of exam results. Exam names, codes, formats and fees change; fees also vary
// by country, so none are stored here. Every entry links to the official page
// and was last checked on `checkedOn`. `mapping` is MedhaIQ's indicative view
// of topic overlap; students must read the official exam guide before booking.
// All entries are draft until a human reviewer confirms them.

const CHECKED_ON = '2026-11-30';

const TIERS = [
  { key: 'start', title: 'Start here: foundational certifications', blurb: 'Concept-level exams for people new to AI. Pick the one that matches the cloud you expect to work with.' },
  { key: 'build', title: 'Build on it: practitioner certifications', blurb: 'For students who can already code and want to show hands-on generative AI skills.' },
  { key: 'portfolio', title: 'Portfolio course credential', blurb: 'A course-based credential rather than a proctored exam. Useful for structured, project-led learning.' },
];

const CERTIFICATIONS = [
  {
    key: 'azure-ai-fundamentals', status: 'draft', tier: 'start',
    name: 'Microsoft Certified: Azure AI Fundamentals', provider: 'Microsoft', code: 'AI-901',
    level: 'Foundational', format: 'Proctored exam; see the official page for length and fee in your country.',
    summary: 'Concept-level credential covering AI workloads, responsible AI, generative AI and agents, and simple ways to build AI solutions on Microsoft Foundry.',
    notes: ['Microsoft is retiring exam AI-900 on 30 June 2026. The certification is now earned by passing AI-901. Older study material labelled AI-900 may be out of date.'],
    audience: 'Students and beginners, technical or not.',
    officialUrl: 'https://learn.microsoft.com/credentials/certifications/azure-ai-fundamentals/',
    studyUrls: [
      { title: 'Exam AI-900 study guide (Microsoft Learn)', url: 'https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-900', note: 'Check Microsoft Learn for the current AI-901 study guide.' },
    ],
    mapping: [
      { module: 'ai_foundations', coverage: 'strong' },
      { module: 'genai_llms', coverage: 'strong' },
      { module: 'responsible_ai', coverage: 'strong' },
      { module: 'agents_tools', coverage: 'partial' },
      { module: 'embeddings_rag', coverage: 'partial' },
    ],
    gaps: ['Microsoft Foundry portal, tools and models (Microsoft-specific)', 'Azure service names and when to use each'],
  },
  {
    key: 'aws-ai-practitioner', status: 'draft', tier: 'start',
    name: 'AWS Certified AI Practitioner', provider: 'Amazon Web Services', code: 'AIF-C01',
    level: 'Foundational', format: 'Proctored exam; see the official exam guide for length, fee and passing score.',
    summary: 'Foundational understanding of AI, machine learning and generative AI concepts, AWS AI services, responsible AI, security and governance, with a business focus.',
    notes: ['Aimed at people who use or evaluate AI solutions on AWS, not at deep ML engineering.'],
    audience: 'Students, analysts, managers and developers new to AI on AWS.',
    officialUrl: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
    studyUrls: [
      { title: 'AWS Certified AI Practitioner exam guide', url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html', note: 'Lists the exam domains and the AWS services in scope.' },
    ],
    mapping: [
      { module: 'ai_foundations', coverage: 'strong' },
      { module: 'genai_llms', coverage: 'strong' },
      { module: 'embeddings_rag', coverage: 'strong' },
      { module: 'responsible_ai', coverage: 'strong' },
      { module: 'data_and_ml', coverage: 'partial' },
    ],
    gaps: ['Amazon Bedrock, SageMaker and other AWS AI services', 'AWS pricing models and shared responsibility', 'Basic AWS familiarity (EC2, S3, Lambda) is recommended by AWS'],
  },
  {
    key: 'google-gen-ai-leader', status: 'draft', tier: 'start',
    name: 'Google Cloud Generative AI Leader', provider: 'Google Cloud', code: null,
    level: 'Foundational', format: 'Proctored exam; see the official page for length, fee and languages.',
    summary: 'Covers generative AI fundamentals, Google Cloud generative AI products, techniques to improve model output, and business strategy for adopting generative AI.',
    notes: ['Open to any job role, with or without hands-on technical experience. Google offers free preparation material on Google Cloud Skills Boost.'],
    audience: 'Anyone who wants to understand and lead generative AI adoption.',
    officialUrl: 'https://cloud.google.com/learn/certification/generative-ai-leader',
    studyUrls: [],
    mapping: [
      { module: 'ai_foundations', coverage: 'strong' },
      { module: 'genai_llms', coverage: 'strong' },
      { module: 'responsible_ai', coverage: 'strong' },
      { module: 'embeddings_rag', coverage: 'partial' },
    ],
    gaps: ['Google Cloud generative AI products (Gemini and related tools)', 'Business strategy and adoption planning'],
  },
  {
    key: 'nvidia-nca-genl', status: 'draft', tier: 'build',
    name: 'NVIDIA-Certified Associate: Generative AI LLMs', provider: 'NVIDIA', code: 'NCA-GENL',
    level: 'Associate (entry level)', format: 'Online, remotely proctored multiple-choice exam; see the official page for length and fee.',
    summary: 'Entry-level credential for the foundations of developing, integrating and maintaining generative AI and LLM applications, including NVIDIA tools.',
    notes: ['NVIDIA lists a basic understanding of generative AI and large language models as the prerequisite.'],
    audience: 'Students and juniors who can code and want a hands-on generative AI credential.',
    officialUrl: 'https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/',
    studyUrls: [],
    mapping: [
      { module: 'genai_llms', coverage: 'strong' },
      { module: 'data_and_ml', coverage: 'strong' },
      { module: 'python_foundations', coverage: 'partial' },
      { module: 'responsible_ai', coverage: 'partial' },
    ],
    gaps: ['NVIDIA tools and GPU-accelerated workflows', 'Neural network internals beyond the introduction in this pathway', 'Experimentation and data visualisation practice'],
  },
  {
    key: 'databricks-genai-engineer', status: 'draft', tier: 'build',
    name: 'Databricks Certified Generative AI Engineer Associate', provider: 'Databricks', code: null,
    level: 'Associate', format: 'Proctored exam; see the official page and exam guide for format and fee.',
    summary: 'Assesses the ability to design and implement LLM-enabled solutions on Databricks, including application design, data preparation, deployment, governance, and evaluation.',
    notes: ['Databricks changed this exam on 18 March 2026. Use only the current exam guide.'],
    audience: 'Students and juniors aiming at data and AI engineering roles.',
    officialUrl: 'https://www.databricks.com/learn/certification/genai-engineer-associate',
    studyUrls: [],
    mapping: [
      { module: 'genai_llms', coverage: 'strong' },
      { module: 'embeddings_rag', coverage: 'strong' },
      { module: 'agents_tools', coverage: 'partial' },
      { module: 'python_foundations', coverage: 'partial' },
      { module: 'responsible_ai', coverage: 'partial' },
    ],
    gaps: ['Databricks platform tooling (Vector Search, Model Serving, Unity Catalog)', 'Production deployment and monitoring'],
  },
  {
    key: 'ibm-ai-engineering', status: 'draft', tier: 'portfolio',
    name: 'IBM AI Engineering Professional Certificate', provider: 'IBM on Coursera', code: null,
    level: 'Intermediate', format: 'Course series with graded work; no proctored exam. Fees are set by Coursera.',
    summary: 'A 13-course series on machine learning, deep learning and generative AI with Python, Keras, PyTorch and Spark, with portfolio projects.',
    notes: ['Coursera lists about four months at ten hours a week. A good follow-on to build projects after this pathway.'],
    audience: 'Students who want structured, project-led depth in machine learning and deep learning.',
    officialUrl: 'https://www.coursera.org/professional-certificates/ai-engineer',
    studyUrls: [],
    mapping: [
      { module: 'python_foundations', coverage: 'strong' },
      { module: 'data_and_ml', coverage: 'strong' },
      { module: 'ai_foundations', coverage: 'partial' },
      { module: 'genai_llms', coverage: 'partial' },
    ],
    gaps: ['Deep learning with Keras and PyTorch', 'Computer vision, Spark and model deployment'],
  },
];

const PREP_STEPS = [
  'Read the official exam guide first. It is the only reliable list of what is tested.',
  'Finish the mapped MedhaIQ modules and pass their knowledge checks.',
  'Close the listed gaps using the provider\'s own free learning paths.',
  'Try the provider\'s official sample questions. Treat them as a format check, not a score prediction.',
  'Check the current fee, languages and retake rules on the official page, then book the exam.',
];

module.exports = { CHECKED_ON, TIERS, CERTIFICATIONS, PREP_STEPS };
