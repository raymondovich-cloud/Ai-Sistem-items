---
name: bundle-development
description: Use only when the owner explicitly asks to plan or implement the Bundle tool from scratch.
---

# Bundle development

## Current status

Bundle is currently only a Dashboard placeholder. No functional specification or implementation is assumed to exist in this repository.

## Before implementation

Do not start coding based only on the name "Bundle". First establish the owner's intended purpose, users, inputs, outputs, workflow, data handling, and boundaries. Ask focused questions only for requirements that materially affect the design.

Record the agreed scope before implementation. Separate confirmed requirements from proposals.

## Implementation rules

- Build from scratch within this repository when explicitly instructed.
- Keep the first implementation as small as possible while satisfying the agreed requirements.
- Do not revive, copy, or assume earlier Bundle code is authoritative.
- Do not add external services, credentials, databases, APIs, integrations, or dependencies without explicit approval.
- Do not move trading logic from `Ai-Sistem-Treader` into Bundle.
- Keep the Dashboard card's status truthful; change it only when the corresponding functionality genuinely exists.

## Verification

Test the actual agreed user flow. Check invalid and missing inputs, failure states, and data handling where relevant. Report untested behavior explicitly.
