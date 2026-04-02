/**
 * NumbersAPI MCP — wraps numbersapi.com (free, no auth)
 *
 * Tools:
 * - number_fact: Get a trivia fact about a specific number
 * - date_fact: Get a fact about a specific month/day date
 * - math_fact: Get a mathematical fact about a specific number
 * - random_fact: Get a random trivia fact about a random number
 */

interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, unknown>;
    required?: string[];
  };
}

interface McpToolExport {
  tools: McpToolDefinition[];
  callTool: (name: string, args: Record<string, unknown>) => Promise<unknown>;
}

const BASE_URL = 'http://numbersapi.com';

type NumbersApiResponse = {
  text: string;
  number: number | string;
  found: boolean;
  type: string;
};

const tools: McpToolExport['tools'] = [
  {
    name: 'number_fact',
    description: 'Get an interesting trivia fact about a specific number.',
    inputSchema: {
      type: 'object',
      properties: {
        number: {
          type: 'number',
          description: 'The number to get a fact about (e.g., 42)',
        },
      },
      required: ['number'],
    },
  },
  {
    name: 'date_fact',
    description: 'Get an interesting fact about a specific calendar date.',
    inputSchema: {
      type: 'object',
      properties: {
        month: {
          type: 'number',
          description: 'Month number (1-12)',
        },
        day: {
          type: 'number',
          description: 'Day number (1-31)',
        },
      },
      required: ['month', 'day'],
    },
  },
  {
    name: 'math_fact',
    description: 'Get a mathematical fact about a specific number.',
    inputSchema: {
      type: 'object',
      properties: {
        number: {
          type: 'number',
          description: 'The number to get a mathematical fact about (e.g., 1729)',
        },
      },
      required: ['number'],
    },
  },
  {
    name: 'random_fact',
    description: 'Get a trivia fact about a randomly chosen number.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
  },
];

async function callTool(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    case 'number_fact':
      return numberFact(args.number as number);
    case 'date_fact':
      return dateFact(args.month as number, args.day as number);
    case 'math_fact':
      return mathFact(args.number as number);
    case 'random_fact':
      return randomFact();
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}

async function numberFact(number: number) {
  const res = await fetch(`${BASE_URL}/${number}?json`);
  if (!res.ok) throw new Error(`NumbersAPI error: ${res.status}`);

  const data = (await res.json()) as NumbersApiResponse;
  return { number: data.number, fact: data.text, type: data.type, found: data.found };
}

async function dateFact(month: number, day: number) {
  const res = await fetch(`${BASE_URL}/${month}/${day}/date?json`);
  if (!res.ok) throw new Error(`NumbersAPI error: ${res.status}`);

  const data = (await res.json()) as NumbersApiResponse;
  return { date: `${month}/${day}`, fact: data.text, type: data.type, found: data.found };
}

async function mathFact(number: number) {
  const res = await fetch(`${BASE_URL}/${number}/math?json`);
  if (!res.ok) throw new Error(`NumbersAPI error: ${res.status}`);

  const data = (await res.json()) as NumbersApiResponse;
  return { number: data.number, fact: data.text, type: data.type, found: data.found };
}

async function randomFact() {
  const res = await fetch(`${BASE_URL}/random?json`);
  if (!res.ok) throw new Error(`NumbersAPI error: ${res.status}`);

  const data = (await res.json()) as NumbersApiResponse;
  return { number: data.number, fact: data.text, type: data.type, found: data.found };
}

export default { tools, callTool } satisfies McpToolExport;
