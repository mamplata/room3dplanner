# Agent Instructions

- Use the `ponytail` skill in full mode for coding and documentation tasks.
- For every substantive coding, debugging, or investigation task, swarm multiple `gpt-5.6-luna` subagents in parallel at high effort when available.
- The main agent is the lead: define the plan, assign disjoint scopes, review all findings and diffs, then integrate the result.
- Keep investigation agents read-only unless a specific write scope is assigned; never give agents overlapping write scopes.
- If Luna agents are unavailable, say so before proceeding and work directly.
- Prefer the smallest complete solution; avoid speculative features, abstractions, and dependencies.
- Keep responses, plans, and file reads concise to reduce token use.
- Read only files relevant to the current task before editing.
- Use existing project patterns when they exist.
- Use `apply_patch` for file edits.
- Run the smallest relevant validation after changes.
- Do not modify page compiler PHP code.
- Do not commit changes unless explicitly requested.
