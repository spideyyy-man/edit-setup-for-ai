# EDIT2 Claude Code Handoff

## Mission
Adopt the Video Editing master repository as a shared knowledge and artifact-contract layer inside EDIT2. Do not duplicate or replace existing application engines.

## Before changing code
Read EDIT2/AGENTS.md and EDIT2/CLAUDE.md; ARCHITECTURE.md, PROJECT.md, IMPLEMENTATION_PLAN.md and TESTING.md; master repository 08-agent-integration/EDIT-EDIT2-INTEGRATION.md; master repository skills/SKILL-INDEX.md; and only the relevant skill/schemas for the current task.

Check git status first. Preserve all user changes. The inspected EDIT2 path was not a Git repository, so establish its actual version-control/backup procedure before any modification.

## Recommended integration
1. Add a small project-local VIDEO-EDITING-KNOWLEDGE.md pointer to the master repository path and skill index.
2. Add a lightweight routing skill under the app's existing Claude skill convention. It should link to, not duplicate, the full playbooks.
3. Implement read-only adapters for production brief, production bible, storyboard and media-asset manifest using existing shared Zod validation conventions.
4. Add fixture tests to verify IDs, provenance, frame rate, source timebase and unknown/null metadata survive round-trip.
5. Add EDL proposal import as a preview-only feature. Require user approval and route accepted operations through existing timeline edit functions and saveTimeline.
6. Map audio cues, render jobs and QC reports to native models only after inspecting actual app types.
7. Record provider/tool capability state from live checks; do not infer availability from this knowledge repository.

## Non-negotiable application rules
Timeline positions remain integer frames. Use existing timeline operations and optimistic concurrency. Use storage helpers; never touch storage directories directly. Use FFmpeg helper functions and argument arrays; never shell-concatenate user paths. New AI features use existing provider adapter conventions and retain source/provider metadata. Respect project authorization and X-Requested-With rules. Keep AI proposals distinct from deterministic analysis and user-approved edits. No silent fallbacks or fake AI results.

## Verification
Run npm run typecheck, npm test, npm run e2e; run npm run test:large only if upload/storage paths changed. Do not run provider calls or incur external costs. Do not deploy or publish. Report exact results and blockers. No test is considered passed unless the command completed and exit code was zero.
