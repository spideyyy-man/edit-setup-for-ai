# Contributing to Video Editing Master

## Before adding a skill or tool
1. Search the repository for an existing capability.
2. Identify the gap and the use cases.
3. Check upstream project, version, license and maintenance status.
4. Compare with existing tools; document why this addition is not redundant.
5. Add source metadata and evidence status.

## Skill format
Every reusable skill should include:
- Name and concise trigger description.
- When to use / when not to use.
- Required inputs and expected outputs.
- Step-by-step procedure.
- Tool routing and fallback policy.
- Constraints, risks and failure modes.
- Quality rubric and verification.
- Provenance and last-reviewed date.

## Workflow format
A workflow must define its entry conditions, stages, approval gates, artifacts, exceptions, exit criteria and rollback/recovery path.

## Evidence discipline
Separate documented capability from tested capability. Include commands, test results, sample output and date when claiming verification.

## Change review
Reject duplicate instructions, unbounded agent loops, hidden paid calls, untracked assets, unsafe file handling and undocumented provider fallbacks.
