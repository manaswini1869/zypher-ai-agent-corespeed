import "https://deno.land/std@0.224.0/dotenv/load.ts";

import {
  OpenAIModelProvider,
  createZypherContext,
  ZypherAgent,
} from "@corespeed/zypher";
import { eachValueFrom } from "rxjs-for-await";

// Helper function to safely get environment variables
function getRequiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Environment variable ${name} is not set`);
  return value;
}

// Initialize the agent execution context
const zypherContext = await createZypherContext(Deno.cwd());

const agent = new ZypherAgent(
  zypherContext,
  new OpenAIModelProvider({
    apiKey: getRequiredEnv("GEMINI_API_KEY"),

    baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai",

    modelMapping: {
      "gpt-4.1-mini": "gemini-2.0-flash",
      "gpt-5-mini": "gemini-2.0-flash",
      "gpt-5": "gemini-2.5-flash",
    },

    openaiClientOptions: {
      maxRetries: 3,
      timeout: 60000,
    },
  })
);

// Register Firecrawl MCP
await agent.mcp.registerServer({
  id: "firecrawl",
  type: "command",
  command: {
    command: "npx",
    args: ["-y", "firecrawl-mcp"],
    env: { FIRECRAWL_API_KEY: getRequiredEnv("FIRECRAWL_API_KEY") },
  },
});

const event$ = agent.runTask("Find latest AI news", "gpt-4.1-mini");

for await (const event of eachValueFrom(event$)) {
  console.log(event);
}
