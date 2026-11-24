# Master Repository Adoption Plan

## Goal
Make the Video Editing master repository the shared production-knowledge layer for EDIT and EDIT2 without creating duplicate application engines.

## Current integration status
- Shared workflows, skills, templates and JSON contracts: authored in this repository.
- EDIT/EDIT2 application code: not modified by this adoption package.
- EDIT2 is not a Git repository in the inspected location; EDIT has an untracked CLAUDE.md. Do not overwrite, reset or commit either application's working state.
- The application AGENTS.md says Claude owns application repository changes and ChatGPT reviews/co-ordinates. The user also reported Claude Code is currently unavailable. Therefore this package prepares exact integration work for the application owner/Claude rather than bypassing that boundary.

## Adoption sequence
1. Read application AGENTS.md, CLAUDE.md, architecture, current project status and tests.
2. Copy or link only the relevant skill entrypoints; keep full knowledge in this master repository.
3. Add a project-local pointer file describing this repository's path and skill index.
4. Map current native Zod types to shared contracts with adapters; do not replace native types wholesale.
5. Add fixture round-trip tests for shared artifacts.
6. Integrate stage-specific workflows into agent routing.
7. Run typecheck, unit/real-media tests and browser E2E.
8. Record app commit, adapter version, test output and known blockers.

## EDIT2 priority
- First: prompt-to-video, hybrid-production and animation-motion routing.
- Second: shared brief, production bible, storyboard and asset manifest read/export.
- Third: EDL proposal mapping into native edit operations with explicit approval.
- Fourth: audio cue sheet and QC/render report exchange.
- Do not replace native timeline state, database-backed jobs, FFmpeg wrappers, media storage, permissions or provider adapters.

## EDIT priority
- First: conventional editing workflow, story edit, timeline standards and finishing/QC.
- Second: asset manifest and project brief export/import.
- Third: optional EDL exchange only after native timeline semantics are mapped.
- Keep EDIT and EDIT2 adapters separate until equivalence is demonstrated.

## Acceptance evidence
For every application change, record app path and commit/hash, master-repository commit/hash, adapter version and schema IDs, fixture coverage and round-trip results, exact commands and pass/fail counts, known limitations and capability status.

## Explicitly out of scope
Rewriting either application, replacing their database or timeline models, installing large models or new render engines, provider purchases, deployment, publishing or destructive media cleanup.
