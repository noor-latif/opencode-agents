# MemoryGraph Memory Contract - Concrete Example

This document shows how to wire persistent memory into OpenCode agents using MemoryGraph via MCP.

## Why this exists

The old setup relied on Flowbaby-specific tool calls. In OpenCode, the most direct replacement is MCP-backed memory. This repository standardizes on MemoryGraph because it is purpose-built for coding agents and supports both local and cloud backends.

## Copy this into your agent file

````markdown
---
name: memory-contract
description: Unified memory contract for MemoryGraph MCP integration. Defines when and how to retrieve and store memory in OpenCode.
license: MIT
metadata:
  author: groupzer0
  version: "2.0"
---

# Unified Memory Contract

Use MemoryGraph MCP tools (`memorygraph_recall_memories` and `memorygraph_store_memory`) as your persistent memory layer.

## Retrieval Template

```json
#memorygraph_recall_memories {
  "query": "Previous decisions about authentication in this repository",
  "limit": 5
}
```

## Storage Template

```json
#memorygraph_store_memory {
  "title": "auth token rotation decision",
  "content": "Chose rotating refresh tokens weekly. Reason: reduce long-lived token risk without forcing daily re-auth.",
  "memory_type": "decision",
  "tags": ["auth", "security", "tokens"],
  "importance": 0.8
}
```

## Optional Relationship Template

```json
#memorygraph_create_relationship {
  "from_memory_id": "mem_decision_auth_rotation",
  "to_memory_id": "mem_incident_token_replay",
  "relationship_type": "SOLVES"
}
```

## No-Memory Fallback

If memory tools fail:

1. State: "Memory MCP is unavailable; operating in no-memory mode."
2. Continue work and record decisions in output docs.
3. End with: "Memory was unavailable. Consider enabling MemoryGraph MCP for cross-session continuity."
````

## Tool mapping (old -> new)

- `flowbabyRetrieveMemory` -> `memorygraph_recall_memories`
- `flowbabyStoreSummary` -> `memorygraph_store_memory`
