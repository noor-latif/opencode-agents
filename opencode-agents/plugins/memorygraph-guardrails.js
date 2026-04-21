const MILESTONE_COMMAND = /(git\s+commit|git\s+tag|gh\s+release|npm\s+version|pnpm\s+version|yarn\s+version|bun\s+version)/i

const STRICT_FLAG = process.env.OPENCODE_MEMORY_GATE_STRICT === "1"

export const MemoryGraphGuardrailsPlugin = async ({ client }) => {
  const buildReminder = () => [
    "Memory checkpoint required before milestone command.",
    "Run memory MCP first, for example:",
    '#memorygraph_store_memory {"title":"milestone summary","content":"what changed and why","memory_type":"decision","tags":["release"],"importance":0.8}',
    "Then rerun command with OPENCODE_MEMORY_GATE_BYPASS=1 if needed.",
  ].join("\n")

  return {
    "tool.execute.before": async (input, output) => {
      if (input.tool !== "bash") return

      const command = String(output?.args?.command || input?.args?.command || "")
      if (!MILESTONE_COMMAND.test(command)) return

      await client.app.log({
        body: {
          service: "memorygraph-guardrails",
          level: "info",
          message: "Milestone command detected; memory checkpoint recommended",
          extra: { command },
        },
      })

      const bypass = process.env.OPENCODE_MEMORY_GATE_BYPASS === "1"
      if (STRICT_FLAG && !bypass) {
        throw new Error(buildReminder())
      }
    },
  }
}
