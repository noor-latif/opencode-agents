# OpenCode Agent Team

> A multi-agent workflow system for OpenCode that brings structure, quality gates, and long-term memory to AI-assisted development.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## What This Is

This repository provides a set of specialized OpenCode agents for planning, implementation, review, QA, release, and retrospective workflows.

These agents are opinionated by design:
- Each agent has one clear role
- Handoffs enforce quality gates
- Work is documented in `agent-output/` for traceability

## Quick Start

### 1. Clone this repo

```bash
git clone https://github.com/noor-latif/opencode-agents.git
cd opencode-agents
```

### 2. Install agents (global)

```bash
mkdir -p ~/.config/opencode/agents
cp opencode-agents/*.md ~/.config/opencode/agents/
```

This makes the agents available in all OpenCode projects.

### 3. Install skills and references (optional but recommended)

```bash
mkdir -p ~/.config/opencode/skills
cp -r opencode-agents/skills/* ~/.config/opencode/skills/
```

Skills are auto-discovered by OpenCode from `~/.config/opencode/skills/`.

### 3b. Enable persistent memory (recommended)

Install MemoryGraph MCP (best replacement for Flowbaby-style long-term memory in OpenCode):

```bash
pipx install memorygraphMCP
```

Then add it to OpenCode MCP config in `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "memorygraph": {
      "type": "local",
      "command": ["memorygraph"],
      "enabled": true
    }
  }
}
```

If you prefer cloud sync, configure MemoryGraph's cloud backend and API key per its docs.

### 3c. Install optional quality/stability plugin (recommended)

This repository includes an OpenCode plugin that nudges memory checkpoints before milestone commands (commit/tag/release/version).

```bash
mkdir -p ~/.config/opencode/plugins
cp opencode-agents/plugins/memorygraph-guardrails.js ~/.config/opencode/plugins/
```

Optional strict mode (blocks milestone command unless bypassed):

```bash
export OPENCODE_MEMORY_GATE_STRICT=1
```

Temporary bypass for a single command:

```bash
OPENCODE_MEMORY_GATE_BYPASS=1 git commit -m "message"
```

### 4. Verify installation

Run this in any project directory:

```bash
opencode agent list
```

You should see:

- `analyst`
- `architect`
- `code-reviewer`
- `critic`
- `devops`
- `implementer`
- `pi`
- `planner`
- `qa`
- `retrospective`
- `roadmap`
- `security`
- `uat`

## Usage

Start OpenCode in your project:

```bash
opencode
```

Then select an agent, or launch with one directly:

```bash
opencode --agent planner
```

Example prompt:

```text
Create a plan for adding user authentication.
```

## Recommended Workflow

```text
roadmap -> planner -> analyst/architect/security/critic -> implementer -> code-reviewer -> qa -> uat -> devops -> retrospective -> pi
```

## Repository Structure

```text
.
├── opencode-agents/
│   ├── analyst.md
│   ├── architect.md
│   ├── code-reviewer.md
│   ├── critic.md
│   ├── devops.md
│   ├── implementer.md
│   ├── pi.md
│   ├── planner.md
│   ├── qa.md
│   ├── retrospective.md
│   ├── roadmap.md
│   ├── security.md
│   ├── uat.md
│   ├── reference/
│   └── skills/
├── USING-AGENTS.md
├── AGENTS-DEEP-DIVE.md
└── CHANGELOG.md
```

## Notes on Memory

These agents include a MemoryGraph-oriented memory contract. If MemoryGraph MCP tools are unavailable, agents still work in no-memory mode with reduced cross-session continuity.

## OpenCode Best Practices (Apr 2026)

- Keep MCP servers minimal and agent-scoped to control context/token usage.
- Use `tools` gating per agent (for example, `code-reviewer` and `uat` stay read-only).
- Keep `compaction.auto` and `compaction.prune` enabled for long sessions.
- Use `AGENTS.md` plus `instructions` in `opencode.json` for shared orchestration rules.
- Consider an OpenCode plugin to auto-inject memory reminders on commit/release events (`session.updated`, `tool.execute.after`).
- Use strict memory gate only for teams that want hard enforcement; reminder mode is default to reduce friction.

## Documentation

- `USING-AGENTS.md`: concise setup and usage guide
- `AGENTS-DEEP-DIVE.md`: detailed architecture and workflow guidance
- `CHANGELOG.md`: notable repository changes
- `opencode-agents/reference/agent-selection-matrix.md`: quick agent routing guide to reduce orchestration slip

## License

MIT. See `LICENSE`.
