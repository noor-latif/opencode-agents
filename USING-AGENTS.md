# Using the OpenCode Agents

This guide shows how to install and run these agents with OpenCode.

## Overview

This repository defines a set of OpenCode agent markdown files in `opencode-agents/`.
Each agent focuses on one stage of delivery (roadmap, planning, analysis, implementation, review, QA, UAT, release, and process improvement).

Typical flow:

```text
roadmap -> planner -> analyst/architect/security/critic -> implementer -> code-reviewer -> qa -> uat -> devops -> retrospective -> pi
```

## Install Locations

OpenCode supports two agent locations:

1. Global (all projects)
   - `~/.config/opencode/agents/`

2. Project-local (current repo only)
   - `.opencode/agents/`

For this repository, global install is easiest.

## Install Agents

From the repo root:

```bash
mkdir -p ~/.config/opencode/agents
cp opencode-agents/*.md ~/.config/opencode/agents/
```

## Install Skills (Recommended)

Skills are referenced by multiple agents. Install them globally:

```bash
mkdir -p ~/.config/opencode/skills
cp -r opencode-agents/skills/* ~/.config/opencode/skills/
```

## Install Memory MCP (Recommended)

This repo's memory contract is designed around MemoryGraph MCP.

```bash
pipx install memorygraphMCP
```

Add to `~/.config/opencode/opencode.json`:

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

Verify MCP connectivity:

```bash
opencode mcp list
```

## Install Optional Guardrails Plugin

Install the plugin from this repo to reduce memory slip during commits/releases:

```bash
mkdir -p ~/.config/opencode/plugins
cp opencode-agents/plugins/memorygraph-guardrails.js ~/.config/opencode/plugins/
```

Default mode is advisory (logs/reminds). To enforce hard gating:

```bash
export OPENCODE_MEMORY_GATE_STRICT=1
```

Bypass once when needed:

```bash
OPENCODE_MEMORY_GATE_BYPASS=1 git commit -m "message"
```

## Verify

```bash
opencode agent list
```

You should see the custom agents from this repo (e.g. `planner`, `implementer`, `qa`, `security`).

## Run an Agent

Launch OpenCode in your project:

```bash
opencode
```

Or start directly with one agent:

```bash
opencode --agent planner
```

Example task:

```text
Create a plan for adding user authentication with test coverage and release notes.
```

## Customization

You can customize any agent by editing its markdown file under:

- `~/.config/opencode/agents/` (global)
- `.opencode/agents/` (project-local)

You can also override or add agents in `opencode.json` under the `agent` key.

## Notes

- Agent filenames become agent IDs in OpenCode (for example `planner.md` -> `planner`).
- This repo keeps MemoryGraph memory contract text in agent prompts. If MemoryGraph tooling is unavailable, agents should operate in no-memory mode.
- MemoryGraph is recommended because it is coding-agent focused and supports relationship-aware recall across sessions.
- Skills in this repo are OpenCode-compatible and load from the standard skills paths.
