# Changelog

All notable changes to this repository will be documented in this file.

The format is loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 2026-01-18

### Added

- **Code Reviewer agent**: New quality gate between Implementer and QA. Reviews code for architecture alignment, SOLID/DRY/YAGNI/KISS, TDD compliance, documentation/comments, security, and code smells. Can reject on quality alone.
- **code-review-standards skill**: Extracted review checklist, severity definitions, and document templates for reuse.

### Changed

- **UAT agent simplified**: Now a quick, document-based value validation (read-only tools only). Relies on Implementation, Code Review, and QA docs rather than inspecting code directly.
- **Implementer handoff**: Now goes to Code Reviewer instead of QA directly.
- **Workflow updated**: `Implementer → Code Reviewer → QA → UAT → DevOps`

## 2026-04-19

### Changed

- Migrated agent definitions from VS Code custom agent format to OpenCode markdown agents.
- Moved agents from `vs-code-agents/*.agent.md` to `opencode-agents/*.md` with OpenCode-compatible frontmatter.
- Moved shared `skills/` and `reference/` content under `opencode-agents/`.
- Rewrote setup docs for OpenCode installation and verification (`README.md`, `USING-AGENTS.md`, `AGENTS-DEEP-DIVE.md`).

### Added

- Explicit OpenCode installation and verification steps using:
  - `~/.config/opencode/agents/`
  - `~/.config/opencode/skills/`
  - `opencode agent list`

### Changed

- Replaced Flowbaby-specific memory references with MemoryGraph MCP-oriented memory contracts.
- Updated memory skill and examples to use `memorygraph_recall_memories` and `memorygraph_store_memory`.
- Added OpenCode best-practice guidance based on current docs/changelog (MCP scoping, compaction, plugin hooks, serve/attach workflows).

### Added

- Optional OpenCode plugin guardrails for memory checkpoints before commit/tag/release/version commands: `opencode-agents/plugins/memorygraph-guardrails.js`.
- Standardized memory quick-reference snippets across all agents with MemoryGraph-compatible parameters.
- Added `opencode-agents/reference/agent-selection-matrix.md` to improve agent routing and reduce orchestration slip.

## 2026-01-15

### Added

- Uncertainty-aware issue analysis guidance across Analyst, Architect, and QA agents.
- Analyst hard pivot trigger to avoid forced root-cause narratives when evidence is missing.
- Normal vs debug telemetry criteria, plus a minimum viable incident telemetry baseline.
- Reusable uncertainty review template: `vs-code-agents/reference/uncertainty-review-template.md`.

### Changed

- QA guidance now prefers validating telemetry via structured fields/events over brittle log string matching.
