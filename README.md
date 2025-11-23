# Zypher AI Agent + Firecrawl MCP

This project demonstrates how to create an **AI agent using @corespeed/zypher** with a **web-scraping MCP plugin (Firecrawl)** to fetch **latest AI news automatically**.
Two variants are included:

| File             | LLM Provider                            | Status                                                   |
| ---------------- | --------------------------------------- | -------------------------------------------------------- |
| `main.ts`        | Anthropic (Claude)                      | Works correctly                                        |
| `gemini_main.ts` | Google Gemini via `OpenAIModelProvider` | Integration attempts, currently **not fully working** |

---

## Features

* Agent execution via **ZypherAgent**
* Uses **Firecrawl MCP** to crawl/web search
* Supports **Claude (Anthropic)** provider out-of-the-box
* Attempts Google **Gemini mapping through OpenAI API compatibility layer**
* Streams result events directly in the terminal

---

## Requirements

Before running, ensure the following:

### **System**

* Deno (`deno --version`) — install from [https://deno.land/](https://deno.land/)
* Node 18+ (for running `npx firecrawl-mcp`)
* Internet connectivity

### **Environment Variables**

Create a `.env` file in your project folder:

```bash
ANTHROPIC_API_KEY=your_claude_key_here
GEMINI_API_KEY=your_gemini_key_here
FIRECRAWL_API_KEY=your_firecrawl_key_here
```

---

## Running the Agent (Claude Version - Working)

Run:

```bash
deno run -A main.ts
```

You should see streamed events like:

```
Latest AI news found...
Task complete!
```

---

## Running the Gemini Version (Experimental & Not Working Yet)

This file attempts to use Gemini via `OpenAIModelProvider` by mapping `gpt-4.1-mini → gemini-2.0-flash`.

Run:

```bash
deno run -A gemini_main.ts
```

### ❗ Current Issue

```

{
  type: "message",
  message: {
    role: "user",
    content: [ { type: "text", text: "Find latest AI news" } ],
    checkpointId: undefined,
    checkpoint: undefined,
    timestamp: 2025-11-23T17:30:47.345Z
  }
}
error: Uncaught (in promise) Error: 404 status code (no body)
    at APIError.generate (file:///C:/Users/Manaswini Gogineni/AppData/Local/deno/npm/registry.npmjs.org/openai/5.12.0/core/error.mjs:50:20)
    at OpenAI.makeStatusError (file:///C:/Users/Manaswini Gogineni/AppData/Local/deno/npm/registry.npmjs.org/openai/5.12.0/client.mjs:156:32)
    at OpenAI.makeRequest (file:///C:/Users/Manaswini Gogineni/AppData/Local/deno/npm/registry.npmjs.org/openai/5.12.0/client.mjs:301:30)
    at eventLoopTick (ext:core/01_core.js:179:7)
    at async ChatCompletionStream._createChatCompletion (file:///C:/Users/Manaswini Gogineni/AppData/Local/deno/npm/registry.npmjs.org/openai/5.12.0/lib/ChatCompletionStream.mjs:47:24)
    at async ChatCompletionStream._runChatCompletion (file:///C:/Users/Manaswini Gogineni/AppData/Local/deno/npm/registry.npmjs.org/openai/5.12.0/lib/AbstractChatCompletionRunner.mjs:125:16)

```

---

## Project Structure

```
.
├── main.ts            # Working Anthropic agent + Firecrawl
├── gemini_main.ts     # Experimental Gemini agent (not working)
└── .env               # API keys (ignored in git)
```

---

## Notes

### Why Firecrawl MCP?

This allows the agent to **browse, crawl, and extract web content**, making the model capable of:

* Real-time AI news extraction
* Research assistance
* Automated content monitoring

### Future Improvements

* Direct Gemini SDK integration
* Native Zypher Gemini provider (when available)
* Error handling around streaming tasks

---

## Contributing

Feel free to submit improvements or fixes, especially if testing with newer Gemini APIs!

---

## 📄 License

MIT License © 2025


