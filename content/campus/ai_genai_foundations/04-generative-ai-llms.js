// Module 4 — Generative AI and LLMs (weeks 6-7). DRAFT: pending subject-matter review.
module.exports = {
  key: 'genai_llms',
  title: 'Generative AI and LLMs',
  weeks: 2,
  status: 'draft',
  summary: 'How large language models work, how to prompt them well, and where they fall short.',
  objectives: [
    'Explain at a high level how a large language model generates text.',
    'Write clear prompts and control output with examples and settings.',
    'Recognise hallucination and other limits, and describe ways to reduce them.',
  ],
  lessons: [
    {
      key: 'how-llms-work', title: 'How large language models work', minutes: 20, status: 'draft',
      objectives: ['Define tokens, the transformer and next-token prediction.', 'Describe pretraining versus instruction tuning.'],
      blocks: [
        { t: 'p', x: 'A large language model (LLM) is a neural network trained on very large amounts of text to predict the next token, where a token is a small chunk of text such as a word or part of a word. At each step it produces a probability for every possible next token, one is chosen, appended to the text, and the process repeats.' },
        { t: 'p', x: 'Most modern LLMs use the transformer architecture, whose attention mechanism lets the model weigh which earlier tokens matter most for the next prediction. The model can only consider what fits in its context window, the maximum number of tokens (your prompt plus the reply) it can handle at once.' },
        { t: 'ul', x: [
          'Pretraining: the model learns language patterns and a great deal of general knowledge from a huge text corpus.',
          'Instruction tuning and preference training: further training makes the model follow instructions and respond helpfully and safely.',
          'The model has no live access to the internet or your data unless an application supplies it.',
        ] },
        { t: 'note', x: 'Because an LLM generates likely text rather than looking up facts, fluent output is not proof of correct output.' },
      ],
      sources: ['attention', 'anthropic_prompting'],
    },
    {
      key: 'prompting', title: 'Prompting and controlling output', minutes: 20, status: 'draft',
      objectives: ['Write prompts with a clear task, context and format.', 'Explain the effect of temperature.'],
      blocks: [
        { t: 'p', x: 'Good prompts state the task, give the context the model needs, and describe the desired output format. A system prompt sets the model’s role and rules for the whole conversation; user messages carry the specific request. Showing one to three examples (few-shot prompting) is often the most effective way to communicate a format or style.' },
        { t: 'code', x: "System: You are a careful assistant that rewrites resume bullets.\nRules: keep facts unchanged, start with a strong verb, max 20 words.\n\nExample input: worked on a chatbot for college\nExample output: Built a college FAQ chatbot using Python and a hosted LLM API.\n\nInput: made a website for the fest\nOutput:" },
        { t: 'p', x: 'Temperature controls randomness in sampling. A low temperature makes output more focused and repeatable; a higher temperature makes it more varied and creative. For tasks that need consistent, factual output, use a low temperature, and ask for structured formats such as JSON when another program will read the result.' },
        { t: 'note', x: 'Prompting is an experiment. Change one thing at a time, test on several inputs, and keep the versions that work.' },
      ],
      sources: ['anthropic_prompting'],
    },
    {
      key: 'llm-limits', title: 'Limits, risks and evaluating output', minutes: 20, status: 'draft',
      objectives: ['Define hallucination and knowledge cutoff.', 'List practical ways to reduce unreliable output.'],
      blocks: [
        { t: 'p', x: 'Hallucination is when a model produces confident, plausible-sounding content that is false or unsupported, such as an invented citation. Other limits include a knowledge cutoff (it does not know events after its training data), sensitivity to how a prompt is worded, and variation between runs.' },
        { t: 'ul', x: [
          'Ground the model in provided source material and ask it to answer only from that material (the idea behind RAG, covered in the next module).',
          'Ask for citations to the supplied text and verify them.',
          'Use low temperature and structured output for consistency.',
          'Keep a person in the loop for decisions with real consequences.',
          'Evaluate on a fixed set of test cases rather than judging by a few impressions.',
        ] },
        { t: 'p', x: 'Cost and speed also matter in real applications: usage is typically billed per token, and longer prompts and replies take longer, so concise prompts and sensible limits on output length are part of good design.' },
      ],
      sources: ['attention', 'anthropic_prompting'],
    },
  ],
  quiz: [
    {
      id: 'm4q1', lesson: 'how-llms-work',
      prompt: 'What does a large language model do at each generation step?',
      options: [
        { id: 'a', text: 'Looks up the answer in a database of verified facts' },
        { id: 'b', text: 'Predicts a probability for each possible next token and picks one' },
        { id: 'c', text: 'Executes the user’s request as code' },
        { id: 'd', text: 'Searches the web for matching pages' },
      ],
      correct: 'b',
      explanation: 'LLMs generate text one token at a time by predicting the probability of each possible next token given the text so far.',
    },
    {
      id: 'm4q2', lesson: 'prompting',
      prompt: 'You need a consistent, repeatable answer for a data-extraction task. Which temperature setting is the better starting point?',
      options: [
        { id: 'a', text: 'A high temperature for more variety' },
        { id: 'b', text: 'A low temperature for more focused output' },
        { id: 'c', text: 'Temperature has no effect on output' },
        { id: 'd', text: 'Temperature only affects speed' },
      ],
      correct: 'b',
      explanation: 'Lower temperature reduces randomness in sampling, which makes output more focused and repeatable.',
    },
    {
      id: 'm4q3', lesson: 'llm-limits',
      prompt: 'What is a hallucination in the context of LLMs?',
      options: [
        { id: 'a', text: 'A slow response caused by network delay' },
        { id: 'b', text: 'Confident, plausible-sounding output that is false or unsupported' },
        { id: 'c', text: 'A refusal to answer a question' },
        { id: 'd', text: 'An image produced instead of text' },
      ],
      correct: 'b',
      explanation: 'Hallucination means fluent but incorrect or unsupported content, such as an invented reference.',
    },
    {
      id: 'm4q4', lesson: 'how-llms-work',
      prompt: 'What does the context window limit?',
      options: [
        { id: 'a', text: 'The number of tokens the model can handle at once, prompt plus reply' },
        { id: 'b', text: 'The number of users who can use the model' },
        { id: 'c', text: 'The size of the training dataset' },
        { id: 'd', text: 'The number of languages the model knows' },
      ],
      correct: 'a',
      explanation: 'The context window is the maximum number of tokens the model can consider in one request, including its own reply.',
    },
  ],
  exercises: [
    {
      key: 'm4-ex1', title: 'Prompt design experiment',
      brief: 'Choose a task, such as rewriting a resume bullet or summarising a paragraph. Write three versions of a prompt for it (for example, a plain instruction, one with a role and rules, one with examples). Try each on the same three inputs and record the results.',
      deliverable: 'A table of your three prompts and the outputs, and a short note on which worked best and one failure you noticed.',
    },
  ],
};
