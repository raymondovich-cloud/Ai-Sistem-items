# Agent work protocol

This document defines how an AI agent works in the `Ai-Sistem-items` repository.

## 1. Understand the task

1. Read `README.md` and `AGENTS.md`.
2. Identify the exact requested outcome.
3. Read the applicable skill from `docs/agent-skill/`.
4. Inspect the current implementation and relevant GitHub files before editing.
5. If a requirement is ambiguous and could change architecture, data handling, security, or user-visible behavior, ask the owner before proceeding.

## 2. Respect project boundaries

- This repository serves the owner/developer workspace at `ai-sistem.online`.
- The public/user-facing product belongs to `ai-sistem.ru`.
- Trading engine and trading-domain behavior belong to the separate `Ai-Sistem-Treader` repository.
- Do not assume that these projects already have shared APIs, authentication, databases, or deployment pipelines.

## 3. Implement narrowly

- Use the existing repository structure and current technology.
- Prefer the smallest complete change.
- Do not add dependencies or infrastructure for convenience.
- Do not create speculative pages, modules, settings, navigation, or product features.
- Keep Bundle as a placeholder until the owner supplies its purpose and requirements.
- Preserve `CNAME` unless domain configuration is explicitly in scope.

## 4. Verify

After implementation:

1. Re-read every changed file from GitHub.
2. Check links, paths, filenames, and references affected by the change.
3. For HTML/CSS/JavaScript changes, inspect the complete relevant code for syntax and consistency.
4. Run available checks when the repository actually provides them. Do not invent a test suite or claim tests passed when none were run.
5. Distinguish repository commit success from GitHub Pages deployment and from a successful live-site check.

## 5. Report

Give a concise factual report:
- files created or changed;
- purpose of each change;
- commit or other confirmation available;
- checks actually performed;
- known limitations or unverified behavior.

Never state that something was tested, deployed, or verified unless that action was actually performed.
