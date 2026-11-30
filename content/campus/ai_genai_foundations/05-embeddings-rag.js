// Module 5 — Embeddings and RAG (weeks 8-9). DRAFT: pending subject-matter review.
module.exports = {
  key: 'embeddings_rag',
  title: 'Embeddings and RAG',
  weeks: 2,
  status: 'draft',
  summary: 'Turning text into vectors, searching by meaning, and grounding LLM answers in your own documents.',
  objectives: [
    'Explain embeddings and similarity search.',
    'Describe the stages of a retrieval-augmented generation (RAG) pipeline.',
    'Diagnose whether a RAG failure comes from retrieval or generation.',
  ],
  lessons: [
    {
      key: 'embeddings', title: 'Embeddings and similarity search', minutes: 20, status: 'draft',
      objectives: ['Define an embedding.', 'Explain cosine similarity and semantic search.'],
      blocks: [
        { t: 'p', x: 'An embedding is a list of numbers (a vector) that represents a piece of text, an image or other data so that similar items end up close together in vector space. Early work such as word2vec showed that words used in similar contexts get similar vectors; modern embedding models do the same for sentences and documents.' },
        { t: 'p', x: 'Cosine similarity compares the direction of two vectors and ranges from -1 to 1; values near 1 mean the texts are close in meaning. Semantic search embeds the query and finds the stored items with the highest similarity, so it can match "cheap flights" with "low-cost airfare" even though they share no words.' },
        { t: 'code', x: "import numpy as np\n\ndef cosine(a, b):\n    a, b = np.array(a), np.array(b)\n    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))" },
        { t: 'note', x: 'Vectors are stored and searched in a vector index or database; for example, the pgvector extension adds vector search to PostgreSQL.' },
      ],
      sources: ['word2vec', 'pgvector'],
    },
    {
      key: 'rag-architecture', title: 'How RAG works', minutes: 25, status: 'draft',
      objectives: ['List the stages of a RAG pipeline.', 'Explain when RAG is preferable to fine-tuning.'],
      blocks: [
        { t: 'p', x: 'Retrieval-augmented generation (RAG) combines a retriever with a language model. Instead of relying only on what the model memorised in training, the application first retrieves relevant passages from your own documents and gives them to the model along with the question.' },
        { t: 'ul', x: [
          'Ingest: split documents into chunks and clean them.',
          'Embed and index: convert each chunk to a vector and store it with its source.',
          'Retrieve: embed the user question and fetch the top-k most similar chunks.',
          'Augment: place those chunks in the prompt with instructions to answer only from them.',
          'Generate: the model writes the answer, ideally citing the chunks used.',
        ] },
        { t: 'p', x: 'RAG is a good fit when knowledge changes often, must be traceable to a source, or is private to your organisation. Updating the knowledge means updating the index, not retraining a model. Fine-tuning is better suited to changing the model’s style or behaviour than to adding facts.' },
        { t: 'code', x: "question -> embed(question) -> top_k = index.search(vec, k=4)\nprompt = instructions + joined(top_k chunks) + question\nanswer = llm(prompt)   # cite the chunk ids used" },
      ],
      sources: ['rag_paper', 'anthropic_prompting'],
    },
    {
      key: 'retrieval-quality', title: 'Retrieval quality and evaluation', minutes: 25, status: 'draft',
      objectives: ['Explain how chunk size and top-k affect results.', 'Separate retrieval failures from generation failures.'],
      blocks: [
        { t: 'p', x: 'Most RAG quality problems are retrieval problems. If the right passage is never retrieved, the model cannot answer correctly however good it is. The main design choices are chunk size and overlap, the number of chunks retrieved (top-k), and the embedding model.' },
        { t: 'ul', x: [
          'Chunks that are too large dilute relevance and waste context space; chunks that are too small lose the surrounding meaning.',
          'Overlap between chunks reduces the chance that an answer is cut in half at a boundary.',
          'Hybrid search combines keyword matching with vector search and often helps with names, codes and rare terms.',
          'A reranking step can reorder the retrieved chunks by relevance before they go to the model.',
        ] },
        { t: 'p', x: 'Evaluate the two halves separately. For retrieval, build a small set of questions with known source passages and measure how often the right chunk appears in the top-k (recall at k). For generation, check whether the answer is supported by the retrieved text (groundedness) and whether it admits when the sources do not contain the answer.' },
        { t: 'note', x: 'Interview tip: if asked why a RAG system gave a wrong answer, say that you would first inspect what was retrieved, then check the prompt, then check the model’s answer against the retrieved text.' },
      ],
      sources: ['rag_paper', 'pgvector'],
    },
  ],
  quiz: [
    {
      id: 'm5q1', lesson: 'embeddings',
      prompt: 'What does a cosine similarity close to 1 between two embeddings indicate?',
      options: [
        { id: 'a', text: 'The texts are very similar in meaning' },
        { id: 'b', text: 'The texts are unrelated' },
        { id: 'c', text: 'The texts have exactly the same words' },
        { id: 'd', text: 'The texts have the same length' },
      ],
      correct: 'a',
      explanation: 'Cosine similarity near 1 means the vectors point in nearly the same direction, which for good embedding models means similar meaning. It does not require shared words.',
    },
    {
      id: 'm5q2', lesson: 'rag-architecture',
      prompt: 'What is the main purpose of RAG?',
      options: [
        { id: 'a', text: 'To make the model train faster' },
        { id: 'b', text: 'To supply the model with relevant source passages so answers are grounded in them' },
        { id: 'c', text: 'To reduce the size of the model' },
        { id: 'd', text: 'To translate documents into other languages' },
      ],
      correct: 'b',
      explanation: 'RAG retrieves relevant passages from your documents and gives them to the model so its answer can be grounded in, and traced to, those sources.',
    },
    {
      id: 'm5q3', lesson: 'retrieval-quality',
      prompt: 'What is a likely problem if chunks are made very large?',
      options: [
        { id: 'a', text: 'Retrieved chunks contain much irrelevant text, diluting relevance and using up context space' },
        { id: 'b', text: 'The embedding becomes impossible to compute' },
        { id: 'c', text: 'The model forgets the question' },
        { id: 'd', text: 'Nothing changes' },
      ],
      correct: 'a',
      explanation: 'Very large chunks mix many topics, so the retrieved text is less focused and consumes more of the context window.',
    },
    {
      id: 'm5q4', lesson: 'retrieval-quality',
      prompt: 'A RAG chatbot gives a wrong answer. What should you check first?',
      options: [
        { id: 'a', text: 'Whether the correct passage was actually retrieved' },
        { id: 'b', text: 'Whether to switch to a bigger model' },
        { id: 'c', text: 'Whether the user typed fast enough' },
        { id: 'd', text: 'Whether the website colours are correct' },
      ],
      correct: 'a',
      explanation: 'If the right passage was not retrieved, the model cannot answer correctly. Inspect retrieval before blaming generation or changing models.',
    },
  ],
  exercises: [
    {
      key: 'm5-ex1', title: 'Mini RAG over five documents',
      brief: 'Choose five short documents (for example, FAQs from a college website). Chunk them, embed them with any embedding API or library, and answer two questions by retrieving the top 3 chunks and passing them to an LLM. Record which chunks were retrieved for each question.',
      deliverable: 'Your code or notebook, the two questions with retrieved chunks and answers, and a note on your chunk size choice. This is the starting point for the AI Knowledge Assistant project.',
    },
  ],
};
