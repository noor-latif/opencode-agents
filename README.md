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

These agents include Flowbaby memory contract instructions. If Flowbaby tools are not available in your OpenCode environment, agents still work in no-memory mode with reduced cross-session continuity.

## Documentation

- `USING-AGENTS.md`: concise setup and usage guide
- `AGENTS-DEEP-DIVE.md`: detailed architecture and workflow guidance
- `CHANGELOG.md`: notable repository changes

## License

MIT. See `LICENSE`.
