# EDIT and EDIT2 Integration Contract

## Ownership boundaries
- **Video Editing master repository:** shared craft standards, workflows, prompts, schemas, examples, capability records and source provenance.
- **EDIT:** conventional editing assistant/application. Preserve its own product decisions and runtime.
- **EDIT2:** AI-assisted creative production and manual editing application. Preserve its canonical timeline, media database, job queue and render engine.
- **Claude Code:** implementation/orchestration agent when available; it reads this repository and changes the application only under the application's own instructions.

This repository is not a second editor. Never copy the render engine, timeline engine, media library, upload pipeline or job queue into it.

## Shared artifact exchange
| Artifact | Master contract | Application responsibility |
|---|---|---|
| Production brief | production-brief schema | map to existing project/brief model |
| Production bible | production-bible schema | persist versioned continuity/brand constraints |
| Storyboard | storyboard schema | scene/shot IDs and review UI |
| Asset manifest | media-asset schema | map to existing asset/storage records |
| Hybrid shot | hybrid-shot schema | map layers to current composition model |
| Edit decisions | edit-decision-list schema | translate to native edit operations |
| Timeline | timeline-sequence schema | native canonical timeline remains authoritative |
| Audio cues | audio-cue schema | map to existing mixer/audio model |
| Render job | render-job schema | map to native queue/job state |
| QC report | qc-report schema | map to native QC output and evidence |

The schemas are exchange contracts, not instructions to replace the app's internal Zod types or SQL tables.

## Adapter pattern
Use explicit versioned adapters at the application boundary:
1. Read native app object.
2. Map to stable shared artifact.
3. Validate shared artifact.
4. Exchange/store it with schema version and provenance.
5. Map accepted edits back to native operations.
6. Validate native constraints and optimistic revision.
7. Apply through the app's existing service layer.
8. Record mapping version, source revision and result revision.

Never let a shared JSON contract bypass app authorization, validation, transaction, storage or job-queue boundaries.

## Source-of-truth rules
- App timeline is authoritative for applied edits.
- Shared EDL is a proposal/portable exchange artifact until accepted.
- App media record and storage layer are authoritative for media bytes and access.
- Shared asset manifest enriches provenance; it does not replace ACLs or storage metadata.
- Capability records are time-bound observations, not permanent entitlements.
- QC report must reference the exact render ID, revision and checksum.

## Compatibility
- Every exchange artifact carries schema version or a resolvable schema ID.
- Add optional fields before requiring new fields.
- Never silently reinterpret frame rate, source timebase, colour metadata or asset identity.
- Reject unknown critical enum values; preserve unknown optional metadata when safe.
- Maintain fixtures for current and previous supported versions.
- Migrations must be explicit and reversible where possible.

## Security and reliability
Validate every incoming artifact. Enforce user/project ownership independently of artifact IDs. Use parameterized database operations and existing storage APIs. Do not trust paths, URLs, provider claims or rights metadata from imported JSON. Keep secrets out of manifests/logs/prompts. Use bounded jobs, cancellation, timeouts and atomic output publication. Require approval before destructive edits, expensive provider use or external publishing.

## EDIT2-specific constraints
Current project instructions identify packages/shared as the editing engine, timeline positions as integer frames, saveTimeline as the validated/optimistic-concurrency write path, storage helpers as the only file access route, and FFmpeg helpers as the only media-process route. Respect those exact interfaces; inspect current source before implementation.

## EDIT-specific constraints
Treat EDIT as a separate repository/product. Do not assume its branch, schemas, features or runtime are identical to EDIT2. Read its own AGENTS.md, CLAUDE.md, architecture and tests before making any change.

## Integration done criteria
Read-only mapping works for brief, storyboard, asset manifest and QC. Round-trip fixtures preserve IDs, frame timing, source ranges and provenance. EDL proposals require explicit approval before application. Timeline revision conflicts are surfaced, never overwritten. No duplicate runtime engine or parallel media database is introduced. Security, unit, real-media and browser tests pass in the target application. Documentation records exact app commit, adapter version and evidence.
