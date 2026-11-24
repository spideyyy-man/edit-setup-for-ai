# Claude-Based Video Production Method

## Core principle

Claude Code should act as the creative-technical orchestrator, not pretend to be a video-generation model or a full nonlinear editor. It interprets the brief, chooses a production path, reads the relevant skill, invokes verified tools/providers, inspects outputs, records decisions and asks for approval at expensive or irreversible gates.

## Recommended orchestration model

```text
User brief / reference
        |
        v
1. Intake + source audit
        |
        v
2. Research + creative direction
        |
        v
3. Production mode proposal + cost/feasibility
        |  human approval
        v
4. Script + beat sheet + storyboard
        |  human approval
        v
5. Asset plan + prompts + generation/sourcing
        |  per-scene review where expensive
        v
6. Edit decision list + motion/audio plan
        |
        v
7. Render / assemble
        |
        v
8. Automated QC + human watch-through
        |
        v
9. Revision + delivery + provenance report
```

Each stage should consume validated artifacts from the previous stage and write a durable output. Avoid a giant prompt that tries to do all stages at once.

## The three knowledge layers

| Layer | Question answered | Contents |
|---|---|---|
| Capability registry | What can this machine/account do right now? | Tool, provider, model, auth status, cost, limits, hardware needs, supported input/output |
| Production skills | How should this project be produced? | Editorial procedures, stage instructions, quality criteria, fallback paths |
| Technology skills | How does a specific tool/framework work? | FFmpeg, Remotion, HyperFrames, GSAP, Blender, Manim, WhisperX, provider APIs |

The capability registry is dynamic. Never hardcode a provider as available just because it appears in a skill or catalog.

## Agent roles

Roles are logical responsibilities. They do not require separate model instances.

| Role | Responsibility | Output |
|---|---|---|
| Executive Producer | Owns sequence, scope, budget, dependencies and approvals | Production brief, stage status |
| Research Director | Researches subject, references and visual techniques | Research brief with sources |
| Creative Director | Defines thesis, audience promise, tone and visual language | Creative treatment |
| Script Director | Writes narration/dialogue and beat structure | Script + beat sheet |
| Scene Director | Converts beats into shots/scenes and transitions | Storyboard / shot list |
| Asset Director | Sources/generates footage, images, voices, music and SFX | Asset manifest + prompts |
| Edit Director | Creates selects, timing, cut logic and edit decisions | Edit decision list |
| Motion Director | Specifies animation, typography, camera and compositing | Motion spec |
| Sound Director | Plans dialogue, ambience, Foley, SFX, music and mix | Audio cue sheet |
| Finishing / QC Director | Validates technical and creative delivery | QC report + revision list |
| Publisher | Packages deliverables and provenance | Delivery manifest |

## Claude workflow patterns

### A. Prompt-to-production
Best for idea-only briefs. Claude researches, proposes distinct treatments, then runs the approved pipeline. It must distinguish a production-ready plan from a rendered video.

### B. Reference-to-production
Analyse the reference's structure, timing, visual grammar and sound design. Extract reusable principles, then create a new treatment. Do not copy its shots, script or protected identity.

### C. Footage-to-edit
Claude audits media, uses FFmpeg/ffprobe and analysis tools, proposes selects and edit decisions, then delegates deterministic timeline/render operations to EDIT2 or FFmpeg. Keep originals immutable.

### D. Asset-generation pipeline
Claude writes shot-specific prompts with subject, action, environment, camera, lens/shot size, lighting, motion, continuity locks, exclusions and output constraints. Generate a small representative sample before batch production.

### E. Code-driven motion design
Claude authors reusable scene components and timeline data in Remotion or HTML/CSS/GSAP with HyperFrames. Use code for exact typography, charts, UI, timing and repeatable layouts. Inspect rendered frames, not only browser previews.

### F. 3D / procedural production
Claude plans geometry, materials, rigging, physics, lighting and camera choreography; Blender or Three.js performs rendering. Separate blockout quality from production fidelity and inspect intermediate renders.

### G. Audio-first production
Claude maps narrative/emotional beats to voice, ambience, Foley, SFX and music. Use transcript/word timing for sync, ducking and caption timing. Never add a sound effect merely because an object moved.

### H. Assisted editing / agentic post-production
Claude proposes changes and explains why; EDIT2 owns timeline state, deterministic transforms, job execution, rendering and validation. Keep AI suggestions distinct from deterministic measurements.

## Artifact contracts

Every production should persist:
- `brief.json`: objective, audience, platform, duration, constraints, budget.
- `research_brief.json`: sourced facts and reference analysis.
- `creative_treatment.json`: concept, thesis, tone, style and rationale.
- `script.json`: narration/dialogue, timing and beat IDs.
- `storyboard.json`: scene IDs, duration, visual, camera, movement, transition, audio.
- `asset_manifest.json`: source, rights, provider, prompt, cost, status, file path.
- `edit_decisions.json`: clip in/out, track, timing, transition, rationale.
- `audio_cue_sheet.json`: dialogue, ambience, Foley, SFX, music, gain/ducking.
- `render_report.json`: renderer, settings, revision, output metadata.
- `qc_report.json`: decode, duration, dimensions, frame rate, black/frozen frames, audio peaks/loudness, sync, captions, safe zones, human review.
- `publish_log.json`: output files, platform versions, rights and delivery status.

IDs should remain stable between stages. Every generated asset should trace back to a storyboard scene and prompt.

## Human approval gates

Require approval for:
- Concept and production mode.
- Script/storyboard before expensive asset generation.
- Hero asset / style test before batch generation.
- Major editorial restructuring.
- Final delivery when the brief is high stakes or public-facing.

Do not interrupt the user for routine deterministic operations. Batch low-risk work and report exceptions.

## EDIT / EDIT2 integration boundary

- Master repository: craft standards, workflows, prompts, schemas, examples and tool intelligence.
- EDIT: conventional editing agent and its existing manual workflow.
- EDIT2: AI-assisted creative production plus manual editing/render engine.
- Shared artifacts: brief, storyboard, asset manifest, edit decisions, audio cue sheet and QC report.
- Do not duplicate EDIT2's timeline engine, render engine, media database or job queue in this knowledge repository.

EDIT2's current documented architecture uses a canonical frame-based timeline, non-destructive asset references, FFmpeg analysis/rendering, and a database-backed job queue. Its AI-generated recommendations must be labelled separately from deterministic analysis.

## Failure and fallback rules

- Provider unavailable → use a verified alternate, real stock/archives, stills, or disclose the blocked shot.
- Generative video fails continuity → use locked first/last frames, shorter shots, inserts, or designed transitions.
- No generative model → produce a storyboard/animatic or use real footage; never claim a finished generated video.
- Audio model unavailable → use licensed music/SFX or local TTS only if installed and tested.
- Hardware insufficient → reduce resolution/complexity, render in segments, or route to a verified cloud provider.
- QC failure → block delivery; report the exact failed check and rerender.

## Local evidence and limitations

Audited 2026-11-24:
- OpenMontage: `D:\spideyy\OpenMontage\PROJECT_CONTEXT.md`, `docs\ARCHITECTURE.md`, `skills\INDEX.md`, `pipeline_defs\hybrid.yaml`, `pipeline_defs\animation.yaml`.
- EDIT2: `D:\spideyy\Automation and Agents\EDIT2\ARCHITECTURE.md`, `EDIT2_HANDOFF.md`, `IMPLEMENTATION_PLAN.md`.
- The EDIT2 handoff explicitly says idea-only and audio-only paths can produce plans/storyboards while generative visual/audio capabilities may remain blocked. Recheck current code, credentials and tests before treating any capability as live.
- OpenMontage is AGPL-3.0. Do not copy implementation or vendored skill content into this repository without checking the applicable license and provenance. This document is an original architectural synthesis.
