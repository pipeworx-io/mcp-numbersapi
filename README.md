# mcp-numbersapi

NumbersAPI MCP — wraps numbersapi.com (free, no auth)

Part of [Pipeworx](https://pipeworx.io) — an MCP gateway connecting AI agents to 250+ live data sources.

## Tools

| Tool | Description |
|------|-------------|
| `number_fact` | Get trivia facts about a specific number (e.g., 42, 1729). Returns the fact text and number. |
| `date_fact` | Get historical facts about a calendar date (e.g., "3/14" for March 14). Returns the fact and date. |
| `math_fact` | Get mathematical properties about a number (e.g., 16, 256)—prime factors, sequences, mathematical significance. Returns math-focused trivia. |
| `random_fact` | Get a random trivia fact about a number. Returns the fact and the randomly chosen number. Use when you want surprising facts without specifying one. |

## Quick Start

Add to your MCP client (Claude Desktop, Cursor, Windsurf, etc.):

```json
{
  "mcpServers": {
    "numbersapi": {
      "url": "https://gateway.pipeworx.io/numbersapi/mcp"
    }
  }
}
```

Or connect to the full Pipeworx gateway for access to all 250+ data sources:

```json
{
  "mcpServers": {
    "pipeworx": {
      "url": "https://gateway.pipeworx.io/mcp"
    }
  }
}
```

## Using with ask_pipeworx

Instead of calling tools directly, you can ask questions in plain English:

```
ask_pipeworx({ question: "your question about Numbersapi data" })
```

The gateway picks the right tool and fills the arguments automatically.

## More

- [All tools and guides](https://github.com/pipeworx-io/examples)
- [pipeworx.io](https://pipeworx.io)

## License

MIT
