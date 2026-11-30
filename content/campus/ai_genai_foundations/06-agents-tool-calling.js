// Module 6 — AI Agents and Tool Calling (week 10). DRAFT: pending subject-matter review.
module.exports = {
  key: 'agents_tools',
  title: 'AI Agents and Tool Calling',
  weeks: 1,
  status: 'draft',
  summary: 'How LLM agents use tools in a loop, how tool calling works, and how to make agents safe and reliable.',
  objectives: [
    'Explain what an agent is and how it differs from a fixed workflow.',
    'Describe the tool-calling cycle between the model and your application.',
    'Apply guardrails: step limits, permissions, approval and logging.',
  ],
  lessons: [
    {
      key: 'what-is-an-agent', title: 'What is an AI agent?', minutes: 15, status: 'draft',
      objectives: ['Define an agent as a model using tools in a loop.', 'Contrast agents with fixed workflows.'],
      blocks: [
        { t: 'p', x: 'An AI agent is a system in which a language model decides, step by step, what to do next, using tools to act or fetch information, until the task is complete. A workflow, by contrast, follows a path that the developer fixed in advance, with the model filling in individual steps.' },
        { t: 'p', x: 'The ReAct pattern interleaves reasoning and acting: the model reasons about what it needs, calls a tool, reads the result, and reasons again. Start with the simplest design that works: a single prompt, then a fixed workflow, and only then an agent, because agents add cost, latency and risk.' },
        { t: 'note', x: 'Choose an agent when the number and order of steps cannot be known in advance. Choose a workflow when they can.' },
      ],
      sources: ['react_paper', 'anthropic_agents'],
    },
    {
      key: 'tool-calling', title: 'How tool calling works', minutes: 20, status: 'draft',
      objectives: ['Describe the request, execute and return cycle.', 'Write a tool definition with a JSON schema.'],
      blocks: [
        { t: 'p', x: 'You describe each tool to the model with a name, a plain-language description and a JSON schema for its inputs. When the model decides a tool is needed, it does not run anything itself. It returns a structured request naming the tool and its arguments. Your application validates the arguments, runs the tool, and sends the result back to the model, which then continues.' },
        { t: 'code', x: "{\n  \"name\": \"get_order_status\",\n  \"description\": \"Look up the status of an order by its id.\",\n  \"input_schema\": {\n    \"type\": \"object\",\n    \"properties\": { \"order_id\": { \"type\": \"string\" } },\n    \"required\": [\"order_id\"]\n  }\n}" },
        { t: 'ul', x: [
          'Write precise tool descriptions: they are the model’s only guide to when to use the tool.',
          'Validate every argument on your side. Treat the model’s output as untrusted input.',
          'Return clear, concise results and clear error messages the model can act on.',
        ] },
      ],
      sources: ['anthropic_tools'],
    },
    {
      key: 'reliable-agents', title: 'Building reliable and safe agents', minutes: 20, status: 'draft',
      objectives: ['Apply step limits, least privilege and approval gates.', 'Explain prompt injection.'],
      blocks: [
        { t: 'p', x: 'Agents can loop, make mistakes and be manipulated, so build in limits. Set a maximum number of steps and a budget so a confused agent cannot run forever. Give each tool the least privilege it needs, for example read-only access where writing is not required. Require human approval before irreversible actions such as sending money, deleting data or emailing customers.' },
        { t: 'p', x: 'Prompt injection is when text the agent reads, such as a web page, an email or a document, contains instructions that try to override its real instructions. Defences include treating all retrieved content as data rather than instructions, restricting what tools can do, confirming sensitive actions with the user, and monitoring for unusual behaviour.' },
        { t: 'ul', x: [
          'Log every tool call, its arguments and its result so behaviour can be audited.',
          'Test the agent on a fixed set of scenarios, including adversarial ones.',
          'Keep the number of tools small and their purposes distinct.',
        ] },
      ],
      sources: ['anthropic_agents', 'nist_airmf'],
    },
  ],
  quiz: [
    {
      id: 'm6q1', lesson: 'tool-calling',
      prompt: 'In tool calling, who actually executes the tool?',
      options: [
        { id: 'a', text: 'The language model itself' },
        { id: 'b', text: 'Your application, after validating the model’s requested arguments' },
        { id: 'c', text: 'The end user' },
        { id: 'd', text: 'The model provider’s data centre automatically, with no code from you' },
      ],
      correct: 'b',
      explanation: 'The model only returns a structured request naming the tool and arguments. Your application validates it, runs the tool and returns the result.',
    },
    {
      id: 'm6q2', lesson: 'what-is-an-agent',
      prompt: 'Which best describes an agent compared with a fixed workflow?',
      options: [
        { id: 'a', text: 'An agent follows a path the developer fixed in advance' },
        { id: 'b', text: 'An agent lets the model decide the next step and tool use in a loop' },
        { id: 'c', text: 'An agent never uses tools' },
        { id: 'd', text: 'An agent cannot call a language model' },
      ],
      correct: 'b',
      explanation: 'In an agent the model chooses the steps dynamically; in a workflow the code defines the path.',
    },
    {
      id: 'm6q3', lesson: 'reliable-agents',
      prompt: 'What is prompt injection?',
      options: [
        { id: 'a', text: 'Adding extra examples to improve a prompt' },
        { id: 'b', text: 'Content the agent reads that contains instructions trying to override its real instructions' },
        { id: 'c', text: 'Compressing a prompt to save tokens' },
        { id: 'd', text: 'Training a model on prompts' },
      ],
      correct: 'b',
      explanation: 'Prompt injection hides instructions inside content the model processes, such as a web page or document, in an attempt to hijack its behaviour.',
    },
    {
      id: 'm6q4', lesson: 'reliable-agents',
      prompt: 'Why should an agent have a maximum number of steps?',
      options: [
        { id: 'a', text: 'So a confused agent cannot loop indefinitely or run up cost' },
        { id: 'b', text: 'Because models cannot count' },
        { id: 'c', text: 'To make the agent answer faster in every case' },
        { id: 'd', text: 'It is not useful' },
      ],
      correct: 'a',
      explanation: 'A step limit and budget stop runaway loops, which protects users from wasted time and cost.',
    },
  ],
  exercises: [
    {
      key: 'm6-ex1', title: 'Design an agent on paper',
      brief: 'Pick a task an agent could do for a student, such as tracking internship deadlines. List the tools it needs with their input schemas, the stop conditions, which actions need human approval, and two ways it could go wrong.',
      deliverable: 'A one-page design: tool list with JSON schemas, stop and approval rules, and a short risk list. This is the starting point for the Intelligent AI Agent project.',
    },
  ],
};
