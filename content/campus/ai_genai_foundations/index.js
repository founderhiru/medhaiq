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
