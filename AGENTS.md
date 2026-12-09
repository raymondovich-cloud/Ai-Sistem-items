# Agent instructions

Before changing this repository, read:
- `README.md` for the project purpose and boundaries.
- `docs/agent.md` for the required work protocol.
- The relevant skill in `docs/agent-skill/` for the task.

## Repository scope

This repository contains the owner/developer workspace served at `ai-sistem.online`. It currently has a deliberately minimal Dashboard and a Bundle placeholder.

Keep these boundaries:
- `ai-sistem.ru` is the user-facing AI-Sistem product.
- `ai-sistem.online` is the owner/developer workspace.
- `Ai-Sistem-Treader` is a separate trading core. Trading logic belongs there, not here.

## Non-negotiable rules

- Work on the existing `main` branch unless the owner explicitly instructs otherwise.
- Make only changes required by the task. Do not expand scope or invent product requirements.
- Do not implement Bundle functionality until its requirements are explicitly provided.
- Do not add frameworks, build tools, dependencies, services, databases, authentication, APIs, or integrations without explicit approval.
- Preserve the existing Dashboard, Bundle placeholder, ecosystem footer, and `CNAME` unless the task specifically requires changing them.
- Do not copy trading code or trading-domain logic into this repository.
- Do not claim that a deployment is live or working unless it has been checked.
- Never expose secrets, tokens, credentials, private keys, or personal data.

## Change discipline

- Inspect the current files before editing.
- Keep the implementation simple and consistent with the existing static HTML/CSS approach.
- Avoid unrelated formatting changes and unnecessary file creation.
- After changes, review the diff or fetch the changed files and verify the result.
- Report exactly what changed, what was checked, and what remains unverified.
