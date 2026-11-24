# Prompt-to-Video Production Playbook

Status: Production method specification — not yet runtime-verified.
Priority: Phase 1A. Testing is intentionally deferred.

## 1. Purpose

Turn an idea, brief or reference into a coherent video assembled from generated moving-image shots. Claude is the production orchestrator. A video model generates shots; deterministic tools handle planning, assembly, sound, captions, rendering and QC.

A prompt is not a production plan. A sequence of individually attractive clips is not automatically a coherent film.

## 2. Supported entry modes

| Mode | Input | Required first action |
|---|---|---|
| Idea-only | One-sentence idea | Clarify objective, audience, platform and takeaway |
| Brief-led | Written brief | Extract constraints and identify missing essentials |
| Script-led | Narration/dialogue | Segment into visual beats and map each beat to shots |
| Reference-led | Video/image/reference | Analyse visual grammar; create a distinct treatment |
| Product-led | Approved product images/assets | Establish product identity and reference-lock strategy |
| Footage + generation | Existing media plus gaps | Identify only the shots that need generation |

## 3. Production sequence

### Stage 1 — Intake
Create `brief.json`. Capture:
- Objective and audience.
- Platform, aspect ratio, resolution and frame rate.
- Target duration and language.
- Message, CTA and mandatory brand/product facts.
- Tone, visual direction and exclusions.
- Budget ceiling, deadline and available assets.
- Rights, claims and disclosure constraints.

Do not invent missing product facts. Ask one high-value question at a time when a missing fact blocks production.

### Stage 2 — Feasibility and source audit
Inventory user-provided assets, rights, formats, dimensions and quality. Classify each as original, licensed stock, archival, generated, reference-only or unknown-rights. Unknown-rights assets are blocked from delivery until resolved.

Select the anchor medium:
- Generated motion for bespoke cinematic action.
- Real footage for factual credibility and genuine physical detail.
- Stills plus motion design for controlled product identity or conceptual content.
- Hybrid when no single medium is adequate.

Record expected generation count, retries, duration, cost, storage and fallback before generation.

### Stage 3 — Creative treatment
Create 2–3 genuinely different treatments when the brief is open-ended. Each treatment states:
- Core idea and audience promise.
- Emotional progression.
- Visual language and palette.
- Camera grammar and motion principles.
- Editing rhythm.
- Sound identity.
- Why this treatment suits the objective.

Do not confuse superficial colour changes with distinct concepts.

### Stage 4 — Script and beat sheet
Write the narration/dialogue or visual-only story. Divide it into timed beats. Each beat must have one primary purpose: hook, establish, explain, demonstrate, contrast, reveal, reinforce or close.

Avoid forcing narration onto a purely visual story. Avoid using generated visuals to illustrate words literally when a stronger visual metaphor is available.

### Stage 5 — Storyboard and shot design
Convert beats into discrete shots. Each shot gets:
- Stable scene and shot IDs.
- Narrative purpose and target duration.
- Subject identity and action.
- Environment and background.
- Shot size, angle, camera movement and lens character.
- Lighting, palette, texture and composition.
- Start state and end state.
- Continuity locks and exclusions.
- Audio intention and transition out.

Prefer one dominant action per generated shot. Split complex multi-action sequences into separate shots.

### Stage 6 — Generation strategy
Choose a model only after capability discovery. Record model/provider, access status, supported references, duration, aspect ratios, output limits, cost, region, policy constraints and last verification date.

Use the smallest useful generation unit. Prefer short shots that can be edited together over asking one generation to perform an entire multi-scene narrative.

Generation modes:
1. Text-to-video: create a shot from a textual description.
2. Image-to-video: animate an approved still while preserving identity/composition.
3. First/last-frame guided: constrain a transition or motion arc with endpoint references.
4. Reference-guided: preserve subject/style using supported reference inputs.
5. Extend/continue: continue a shot only when motion and continuity remain stable.
6. Video-to-video: transform existing footage only when rights and model support are clear.

Never claim a control is supported unless the selected provider documents it.

### Stage 7 — Prompt construction
Use the structured template in `../06-ai-generation-prompts/VIDEO-SHOT-TEMPLATE.md`. Write prompts in concrete visual language. State what the camera sees and what changes over time.

Prompt priority:
1. Subject and identity.
2. Main action and its temporal progression.
3. Environment and spatial relationships.
4. Camera framing and movement.
5. Lighting and visual treatment.
6. Continuity and physical constraints.
7. Negative constraints.
8. Technical output constraints supported by the provider.

Avoid contradictory camera instructions, adjective piles, vague words such as "epic" without visual definition, and instructions that require impossible simultaneous actions.

### Stage 8 — Review and iteration
Review every candidate for:
- Subject identity and product fidelity.
- Action readability and temporal coherence.
- Camera movement and composition.
- Anatomy, object geometry and physical plausibility.
- Flicker, morphing, texture instability and unwanted text/logos.
- Background continuity and frame-edge artefacts.
- Suitability for the edit and transition.

Classify each result: accept, trim/use as insert, regenerate with targeted change, replace with real footage/still animation, or reject. Change one major variable per iteration where possible. Record why a candidate failed.

### Stage 9 — Editorial assembly
Build an edit decision list. Do not simply concatenate generated clips. Shape pacing, visual progression, transitions, shot scale variation, sound bridges, narration and pauses. Use cutaways to hide generation discontinuities where editorially justified.

### Stage 10 — Sound, graphics and finishing
Plan dialogue, ambience, Foley, SFX and music as separate layers. Motion graphics and typography should be deterministic where exact spelling, timing or layout matters. Do not rely on video models for critical readable text, logos, labels or legal copy.

### Stage 11 — QC and delivery
Run technical checks for decode, duration, frame rate, dimensions, aspect ratio, black/frozen frames, audio clipping/loudness, sync, captions, safe zones and file integrity. Perform a complete human watch-through. Produce a provenance report listing generated, stock, original and archival assets.

## 4. Continuity system

Create a project continuity bible before generating a multi-shot sequence:
- Subject identity: immutable traits and approved reference images.
- Product identity: silhouette, dimensions, label, colour, material and packaging.
- Wardrobe/props: exact state and placement.
- Environment: geography, layout, weather and time of day.
- Lighting: direction, softness, colour temperature and motivated changes.
- Camera grammar: lens character, shot scale and movement vocabulary.
- Palette and texture.
- Timeline: what happened before/after each shot.
- Prohibited drift: features that must not change.

Repeat only the relevant continuity locks in each shot prompt. Do not assume a model remembers previous generations unless the provider explicitly supports that mechanism.

## 5. Generation economics

Before batch generation, estimate:
- Number of shots.
- Expected candidates per shot.
- Retry allowance.
- Cost per generation and total ceiling.
- Output duration and usable-duration assumptions.
- Time for review, assembly and rerender.
- Fallback for every critical shot.

Reserve budget for retries and critical shots. Never spend the entire generation budget on exploratory variations.

## 6. Failure handling

| Failure | Response |
|---|---|
| Subject/product changes | Re-anchor with approved references; simplify action; shorten shot |
| Motion is incoherent | Reduce actions; specify start/action/end; use a shorter duration |
| Camera ignores prompt | Simplify camera instruction; remove competing movement |
| Critical text is wrong | Add text in deterministic graphics during post |
| Brand identity drifts | Use approved stills, masks/compositing or real footage |
| No provider access | Stop generation claims; produce storyboard/animatic or source real footage |
| Cost exceeds ceiling | Prioritise hero shots; replace low-value generated shots |
| Shot cannot be repaired | Replace it; do not hide a fundamental defect with more prompt adjectives |

## 7. Required deliverables

Minimum project package:
- `brief.json`
- `creative_treatment.json`
- `continuity_bible.json`
- `script.json`
- `storyboard.json`
- `shot_prompts.json`
- `asset_manifest.json`
- `edit_decisions.json`
- `audio_cue_sheet.json`
- `render_report.json`
- `qc_report.json`
- `publish_log.json`

## 8. Definition of ready

A prompt-to-video project is ready for generation only when the brief, treatment, storyboard, continuity bible, provider capability record, cost ceiling and fallback plan are complete and approved.

A project is not complete merely because clips were generated. It is complete when the assembled film passes QC and its assets and rights are traceable.
