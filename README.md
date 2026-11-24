# Video Editing — Production Knowledge System

A shared, implementation-oriented production knowledge base for planning, generating, animating, editing, finishing and delivering video. It supports two separate applications—EDIT and EDIT2—without duplicating either application's runtime.

## What this repository is
- A production playbook library covering idea-to-video, prompt-to-video, code animation, hybrid production and existing-footage editing.
- A collection of reusable prompts, project templates, schemas and agent skills.
- A capability/provenance reference for tools and providers.
- A shared knowledge and artifact-contract layer for EDIT and EDIT2.

It is **not** a video editor, media database, render engine, provider entitlement, or claim that every listed tool is installed.

## Start here
1. [Master production pipeline](01-production-workflows/MASTER-PIPELINE.md)
2. [Video creation approaches](02-video-creation/VIDEO-CREATION-APPROACHES.md)
3. [Prompt-to-video playbook](02-video-creation/PROMPT-TO-VIDEO-PLAYBOOK.md)
4. [Animation pipeline](03-animation-motion/ANIMATION-PIPELINE.md)
5. [Hybrid production](01-production-workflows/HYBRID-PRODUCTION-PLAYBOOK.md)
6. [Editing and post-production](04-editing-postproduction/EDITING-PIPELINE.md)
7. [Sound design](05-audio-sound-design/SOUND-DESIGN.md)
8. [QC and delivery profiles](09-quality-control/QC-STANDARDS.md)
9. [Claude orchestration](08-agent-integration/CLAUDE-VIDEO-PRODUCTION-METHOD.md)
10. [EDIT / EDIT2 integration contract](08-agent-integration/EDIT-EDIT2-INTEGRATION.md)

## Repository map
| Area | Purpose |
|---|---|
| 00-governance | Operating principles, roadmap, contribution |
| 01-production-workflows | Master and hybrid production procedures |
| 02-video-creation | Creative development, prompts, continuity, generation |
| 03-animation-motion | Animation runtimes, craft and workflows |
| 04-editing-postproduction | Editing, timeline, colour, captions and finishing |
| 05-audio-sound-design | Dialogue, ambience, Foley, SFX, music and mix |
| 06-ai-generation-prompts | Prompt engineering and shot templates |
| 07-tools-and-providers | Tool catalog and dated capability baseline |
| 08-agent-integration | Claude method, app contracts and adoption handoffs |
| 09-quality-control | QC standards and delivery profiles |
| 10-reference-library | Curated external references |
| 11-source-registry | Source, license and import policy |
| 12-examples | Local production inventory and case studies |
| 13-research | Research notes |
| schemas | Versionable machine-readable contracts and fixtures |
| skills | Trigger-based Claude/agent routing skills |
| templates | Project starters and prompt packs |
| scripts | Repository structure and link validation |

## Contracts and validation
- [Schema catalog](schemas/README.md) — machine-readable artifact contracts and fixture index.
- [Repository validator](scripts/validate-repository.mjs) — checks JSON syntax, schema headers/IDs, local links and required structure.

## Skills
Load only the relevant skill:
- [video-and-motion](skills/video-and-motion/SKILL.md)
- [animation-motion](skills/animation-motion/SKILL.md)
- [hybrid-production](skills/hybrid-production/SKILL.md)
- [editing-postproduction](skills/editing-postproduction/SKILL.md)
- [sound-design](skills/sound-design/SKILL.md)

Index: [SKILL-INDEX.md](skills/SKILL-INDEX.md)

## Key engineering rules
1. Preserve original media; edit non-destructively.
2. Use stable IDs and traceable asset lineage.
3. Use integer timeline frames with an explicit timebase.
4. Separate AI suggestions from deterministic analysis and approved edits.
5. Use the simplest production medium that meets the shot's requirement.
6. Never use generative video for exact text, UI, equations or identity-critical product labels.
7. Record rights, source, model/provider, version and cost where applicable.
8. Do not claim runtime/provider capability without current evidence.
9. Validate the encoded output, not only the preview or render command.
10. Keep EDIT/EDIT2's own timeline, storage, render and job systems authoritative.

## EDIT / EDIT2 adoption
The integration contract and app-specific handoff instructions are in [08-agent-integration/adoption](08-agent-integration/adoption/MASTER-REPOSITORY-ADOPTION-PLAN.md). Application-side changes must follow each app's AGENTS.md and owner workflow. The master repository does not silently patch application code.

## Validate this repository
Run with Node.js 22 or newer:

```powershell
node scripts/validate-repository.mjs
```

This checks JSON syntax, schema headers/IDs, local Markdown links and required repository structure. It does not prove application runtime behavior, media quality, rights, provider access or schema compatibility with EDIT/EDIT2.

## Examples and templates
- [Botanica launch case study](12-examples/case-studies/BOTANICA-LAUNCH.md) — real local production report, attribution and QC evidence.
- [Project templates](templates) — prompt-to-video, code animation, hybrid and editing starters.
- [Prompt packs](templates/prompt-packs) — product film, explainer, documentary, social ad, podcast and cinematic short.
- [Render profiles](templates/render-profiles) — web, vertical social and master archive.
- [Audio cue library](templates/audio-cue-library) — SFX patterns and mix session template.

## Current capability snapshot
See [RUNTIME-CAPABILITY-BASELINE.md](07-tools-and-providers/RUNTIME-CAPABILITY-BASELINE.md). It is time-bound; verify external provider credentials, entitlements, pricing, region and terms before production.

## Release record
- [Release status](RELEASE-STATUS.md)
- [Validation report](VALIDATION-REPORT.md)
- [Changelog](CHANGELOG.md)
- [Template library](templates/README.md)

## Source and licensing policy
See [SOURCES.md](11-source-registry/SOURCES.md) and [IMPORT-POLICY.md](11-source-registry/IMPORT-POLICY.md). OpenMontage is identified as AGPL-3.0 in the local source audit; this repository contains independently authored workflows and architecture, not a wholesale copy of that project.

## Release status
Knowledge workflows, schemas, templates and skill routing are maintained here. Application adoption and external provider verification remain separate, evidence-gated tasks. No remote GitHub destination is configured; do not push until the owner confirms the target account/repository.
