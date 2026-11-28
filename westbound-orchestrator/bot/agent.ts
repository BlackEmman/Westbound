import { defineAgent } from "@grok/agent-sdk";

// The requested label was "Gemini Neon 4". That label is not a confirmed
// Agent SDK model id, so the runtime model stays the documented default.
export default defineAgent({
  name: "Westbound delivery orchestrator",
  description:
    "Prepares scoped delivery contracts for Westbound AI automation and security work. Humans approve. It does not send, deploy, spend, or change production.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
  // Read-only harness. Server tools in bot/tools still run. No shell.
  tools: ["read", "grep", "glob", "ls"],
  local: {
    sandbox: true,
  },
  // Pilot assumption: one item at a time, so contract writes do not overlap.
  concurrency: { maxRunningTurns: 1 },
});
