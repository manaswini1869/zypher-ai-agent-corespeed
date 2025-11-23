import "https://deno.land/std@0.224.0/dotenv/load.ts";
import {
  AnthropicModelProvider,
  createZypherContext,
  ZypherAgent,
} from "@corespeed/zypher";

// Helper function to safely get environment variables
function getRequiredEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) {
    throw new Error(`Environment variable ${name} is not set`);
  }
  return value;
}

// Initialize the agent execution context
const zypherContext = await createZypherContext(Deno.cwd());

// Create the agent with Anthropic provider
const agent = new ZypherAgent(
  zypherContext,
  new AnthropicModelProvider({
    apiKey: getRequiredEnv("ANTHROPIC_API_KEY"),
  })
);

// Register Firecrawl MCP Server
await agent.mcp.registerServer({
  id: "firecrawl",
  type: "command",
  command: {
    command: "npx",
    args: ["-y", "firecrawl-mcp"],
    env: {
      FIRECRAWL_API_KEY: getRequiredEnv("FIRECRAWL_API_KEY"),
    },
  },
});

// Run task to find current AI news
const event$ = agent.runTask(
  `Find latest AI news`,
  "claude-3-haiku-20240307"
);

// Subscribe to stream (works in Deno)
event$.subscribe({
  next: (event) => console.log(event),
  error: (err) => console.error("Error:", err),
  complete: () => console.log("Task complete!")
});
