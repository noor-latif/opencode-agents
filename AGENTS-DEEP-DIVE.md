# OpenCode Agents - Deep Dive

This document explains the intent and collaboration model for the agents in `opencode-agents/`.

## Design Intent

Instead of one general assistant doing everything, this repository splits responsibility across specialized agents:

- `roadmap`: product outcomes and release direction
- `planner`: implementation-ready plans
- `analyst`: deep technical investigation
- `architect`: architectural coherence and system decisions
- `critic`: plan quality gate before implementation
- `implementer`: coding and tests
- `code-reviewer`: code quality gate before QA
- `qa`: technical testing and coverage validation
- `uat`: value delivery validation
- `devops`: release readiness and execution
- `retrospective`: lessons learned
- `pi`: process improvement updates

## Document-Driven Workflow

Agents are designed to create and update artifacts in `agent-output/` for traceability and clean handoffs.

Typical directories:

```text
agent-output/
├── planning/
├── analysis/
├── architecture/
├── critiques/
├── implementation/
├── code-review/
├── qa/
├── uat/
├── deployment/
└── retrospectives/
```

## Practical Collaboration Pattern

```text
roadmap -> planner -> analyst/architect/security/critic -> implementer -> code-reviewer -> qa -> uat -> devops
```

Use `retrospective` and `pi` after delivery to improve process quality over time.

## OpenCode Compatibility Notes

- Agent files are OpenCode markdown agents (`*.md`) under `opencode-agents/`.
- File names are the agent IDs used by OpenCode.
- The frontmatter uses OpenCode-compatible fields (`description`, `mode`, `tools`).
- Skills are colocated in `opencode-agents/skills/` and can be installed to global or project skill directories.

## Installation Model

Global install (recommended):

```bash
mkdir -p ~/.config/opencode/agents
cp opencode-agents/*.md ~/.config/opencode/agents/
mkdir -p ~/.config/opencode/skills
cp -r opencode-agents/skills/* ~/.config/opencode/skills/
```

Project-local install:

```bash
mkdir -p .opencode/agents
cp opencode-agents/*.md .opencode/agents/
mkdir -p .opencode/skills
cp -r opencode-agents/skills/* .opencode/skills/
```

## Verification

```bash
opencode agent list
```

If agents do not appear:

1. Confirm file placement in `~/.config/opencode/agents/` or `.opencode/agents/`.
2. Confirm file names end in `.md`.
3. Restart OpenCode and run `opencode agent list` again.

## Memory Contract

Many agents in this repository reference Flowbaby memory contract instructions. In OpenCode environments without Flowbaby tools, agents should continue in no-memory mode and proceed with explicit assumptions captured in documents.
