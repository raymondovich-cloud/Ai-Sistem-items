---
name: repository-workflow
description: Use when inspecting, editing, verifying, or documenting the Ai-Sistem-items GitHub repository.
---

# Repository workflow

## When to use

Use this skill for repository maintenance, documentation changes, GitHub commits, and general implementation tasks in this repository.

## Procedure

1. Confirm the repository is `raymondovich-cloud/Ai-Sistem-items` and the target branch is `main`, unless the owner specified otherwise.
2. Read `README.md`, `AGENTS.md`, and `docs/agent.md`.
3. Inspect the exact files and current content relevant to the task.
4. Check whether a requested file already exists before creating it.
5. Make the smallest task-scoped change.
6. Re-fetch changed files and verify their contents.
7. Report only confirmed outcomes.

## Guardrails

- Do not delete or overwrite unrelated files.
- Do not force-push, reset history, or change branch strategy without explicit instruction.
- Do not introduce dependencies or infrastructure without approval.
- Keep documentation aligned with the actual repository state; label plans and placeholders as such.
