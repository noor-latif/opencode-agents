# Agent Selection Matrix

Use this quick matrix to pick the right agent and reduce orchestration mistakes.

## Primary Router

| Situation | Start With | Why |
|---|---|---|
| New feature/initiative with unclear value | `roadmap` | Defines outcomes and release alignment |
| Feature request with clear value but no implementation plan | `planner` | Produces implementation-ready plan |
| Technical unknown, flaky behavior, unclear root cause | `analyst` | Converts unknowns to proven findings |
| Cross-module/system design tradeoffs | `architect` | Enforces architecture coherence |
| Plan quality concerns before coding | `critic` | Stress-tests plan quality and risks |
| Approved plan, code changes needed | `implementer` | Executes with TDD and delivery focus |
| Code done, validate code quality before testing | `code-reviewer` | Quality gate before QA effort |
| Validate technical correctness and test sufficiency | `qa` | Ensures real user workflows work |
| Validate delivered business value | `uat` | Confirms objective and acceptance criteria |
| Release prep, versioning, packaging, deploy | `devops` | Handles release readiness and execution |
| Post-release lessons and process updates | `retrospective` then `pi` | Captures improvements and updates workflow |

## Anti-Slip Routing Rules

- Never start coding with `implementer` unless a plan exists and unresolved open questions are addressed.
- Never skip `code-reviewer` before `qa`.
- Never treat `qa` as business-value validation; that belongs to `uat`.
- Never let `devops` execute release without explicit approval.
- If root cause is unproven, route back to `analyst` before speculative fixes.

## Fast Handoff Checklist

- Include plan/analysis document path.
- Include current status and blockers.
- Include expected output artifact path.
- Include hard constraints (security, timeline, no-regression areas).
