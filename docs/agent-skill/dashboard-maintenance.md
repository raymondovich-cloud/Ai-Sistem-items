---
name: dashboard-maintenance
description: Use when changing the AI-Sistem.online Dashboard, its static interface, or shared footer.
---

# Dashboard maintenance

## Current baseline

The site is a small static HTML page. The Dashboard currently contains one tool card: Bundle, marked as in development. The page also contains the shared Raymondovich ecosystem footer.

## Rules

- Preserve the minimal Dashboard unless the owner explicitly requests a broader change.
- Keep the existing static implementation. Do not introduce a frontend framework, bundler, package manager, or runtime dependency.
- Keep the page responsive, semantic, keyboard-accessible, and usable with reduced-motion preferences.
- Do not add fake buttons, dead navigation, or controls that imply functionality that does not exist.
- Do not add tools or product sections speculatively.
- Do not alter the ecosystem footer or its destinations unless they are part of the task.
- Do not change the domain configuration or `CNAME` as part of visual work.

## Verification

Inspect the complete affected HTML and CSS. Check responsive rules, semantic structure, accessible names, links, and whether displayed statuses accurately describe implemented functionality.
