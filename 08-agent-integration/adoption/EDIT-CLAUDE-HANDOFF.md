# EDIT Claude Code Handoff

## Mission
Adopt the Video Editing master repository as a shared knowledge and artifact-contract layer for the conventional editing agent. Preserve EDIT's own application architecture and user changes.

## Before changing code
Read EDIT/AGENTS.md, EDIT/CLAUDE.md, ARCHITECTURE.md, PROJECT.md, IMPLEMENTATION_PLAN.md and TESTING.md. Inspect git status and branch. The inspected working tree contained an untracked CLAUDE.md; do not overwrite, stage or discard it.

Read the master repository's integration contract, skill index and only the relevant editing, audio, hybrid or QC skill.

## Recommended integration
1. Add a short pointer document from EDIT to the master repository's skill index.
2. Route footage-editing requests to editing-postproduction; route mixed-media work to hybrid-production; route motion graphics to animation-motion.
3. Add read-only export/import for project brief and asset manifest using adapters to existing types.
4. Add an EDL preview/approval flow only after confirming native timeline semantics.
5. Keep the app's timeline, storage, media processing, render and permissions authoritative.
6. Add fixture tests for source ranges, integer-frame timing, IDs and provenance.

## Verification
Run npm run typecheck, npm test and npm run e2e. Run npm run test:large only if upload/storage changes. Do not run provider calls, deploy or publish. Preserve user changes and report exact test evidence.
