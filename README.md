# Video Editing Master Repository

A production-grade knowledge and capability repository for creating, animating, editing, finishing and delivering video.

This repository is the shared foundation for EDIT (normal editing agent) and EDIT2 (AI editing agent). It is not a replacement for either application. It consolidates standards, workflows, prompt systems, tool intelligence, reusable skills and source traceability.

## Scope
- Idea-to-video: research, concepts, scripts, storyboards, shot lists and production plans.
- Generative media: image/video/audio generation, prompt engineering, consistency and provider routing.
- Animation: 2D/3D animation, motion graphics, compositing, transitions and visual effects.
- Editing: ingest, sync, selects, rough cut, fine cut, pacing, captions, colour, finishing and export.
- Sound: dialogue, voiceover, Foley, SFX, ambience, music, mixing and loudness.
- Engineering: FFmpeg, rendering, automation, validation, reproducibility and agent integration.

## Repository map
| Area | Purpose |
|---|---|
| 00-governance | Operating rules, contribution, roadmap |
| 01-production-workflows | End-to-end production playbooks |
| 02-video-creation | Concepts, scripts, storyboards, shot design, AI footage |
| 03-animation-motion | 2D/3D animation, motion systems, compositing |
| 04-editing-postproduction | Editorial craft, timeline operations and finishing |
| 05-audio-sound-design | SFX, Foley, voice, music and mix standards |
| 06-ai-generation-prompts | Reusable prompt patterns and model-specific templates |
| 07-tools-and-providers | Capability-first tool and provider catalog |
| 08-agent-integration | EDIT / EDIT2 contracts and automation |
| 09-quality-control | Objective and creative quality gates |
| 10-reference-library | Curated references and examples |
| 11-source-registry | Upstream repositories, skills, licenses, import status |
| 12-examples | Reproducible production case studies |
| 13-research | Experiments and evaluations |

## Start here
1. [Video creation approaches](02-video-creation/VIDEO-CREATION-APPROACHES.md) — choose the right production method.
2. [Prompt-to-video playbook](02-video-creation/PROMPT-TO-VIDEO-PLAYBOOK.md) — idea-to-generated-video workflow.
3. [Generation strategy](02-video-creation/GENERATION-STRATEGY.md) — modes, economics and fallback ladder.
4. [Animation pipeline](03-animation-motion/ANIMATION-PIPELINE.md) — code-driven animation from brief to delivery.
5. [Runtime selector](03-animation-motion/RUNTIME-SELECTOR.md) — choose the right animation framework.
6. [Motion design grammar](03-animation-motion/MOTION-DESIGN-GRAMMAR.md) — timing, easing, hierarchy and transitions.
7. [Hybrid production playbook](01-production-workflows/HYBRID-PRODUCTION-PLAYBOOK.md) — coordinate generated/live footage, motion, 3D, compositing and sound.
8. [Media strategy](01-production-workflows/MEDIA-STRATEGY-AND-ASSET-ORCHESTRATION.md) — asset lifecycle, metadata, rights and lineage.
9. [Scene mixing](01-production-workflows/SCENE-MIXING-AND-COMPOSITING.md) — compositing and integration standards.
10. [Audio integration](05-audio-sound-design/AUDIO-INTEGRATION-WORKFLOW.md) — dialogue, ambience, Foley, SFX and music.
11. [Claude video production method](08-agent-integration/CLAUDE-VIDEO-PRODUCTION-METHOD.md) — agent roles, stages, artifact contracts and approval gates.
12. [Editing pipeline](04-editing-postproduction/EDITING-PIPELINE.md) — editing and post-production.
13. [Sound design](05-audio-sound-design/SOUND-DESIGN.md) — audio craft and mix.
14. [QC standards](09-quality-control/QC-STANDARDS.md) — delivery gates.

## Skills
- [video-and-motion](skills/video-and-motion/SKILL.md) — end-to-end video production and routing.
- [animation-motion](skills/animation-motion/SKILL.md) — code-driven 2D/3D animation and motion graphics.
- [hybrid-production](skills/hybrid-production/SKILL.md) — multi-medium production orchestration.

## Non-negotiable rules
1. Preserve source attribution, license, version and upstream URL for every imported asset.
2. Never copy a repository wholesale before checking its license and provenance.
3. Keep source snapshots separate from original work and local adaptations.
4. Never describe a capability as installed, connected or verified without evidence.
5. Never claim AI generation when the output came from deterministic rules or local procedural rendering.
6. Never overwrite original media; all editing is non-destructive.
7. Every production must have a brief, plan, asset manifest, approval points and QC report.
8. Prefer reusable workflows over one-off prompt dumps.

## Current status
Prompt-to-video, code-animation and hybrid-production knowledge/contracts are documented. Runtime availability, provider access and production validation remain separate open tasks. Inventory entries are not proof of current entitlement or successful operation.

## First source projects
- OpenMontage: `D:\spideyy\OpenMontage` — upstream project; AGPL-3.0 license. Use for architectural study; no wholesale code/skill import.
- EDIT2: `D:\spideyy\Automation and Agents\EDIT2` — user's editing application and AI production engine.
- Video and Motion: `D:\spideyy\Video and Motion` — local production workspace, HyperFrames projects and VoiceStudio assets.
- Video and Motion skill: `D:\spideyy\Video and Motion\.claude\skills\video-and-motion\SKILL.md`.
- EDIT: `D:\spideyy\Automation and Agents\EDIT` — separate agent/control workspace.

See 11-source-registry/SOURCES.md before importing anything.
