# Hybrid Production Playbook

## Purpose and rule
Combine generated footage, real footage, stills, procedural 2D/3D, typography, compositing and designed sound into one coherent film. Choose the medium per shot. Do not force generative video to render precise typography, procedural animation to imitate human performance, or expensive 3D to solve a simple graphic.

## 1. Plan
1. Define objective, audience, platform, duration, aspect ratio, delivery profile, budget and rights constraints.
2. Write the central message and creative treatment.
3. Build beat sheet, storyboard and shot list.
4. Assign each shot a primary visual method, supporting layers and fallback.
5. Lock continuity-critical elements: product/people, wardrobe, props, environment, light, camera direction and state.
6. Set approval gates before costly generation or detailed animation.

## 2. Shot-medium decision
| Need | Preferred method |
|---|---|
| Natural human performance | Real footage or generated video |
| Exact product geometry / brand packaging | Approved product photography, controlled 3D or composited plate |
| Precise text, UI, labels, diagrams | HTML/SVG/GSAP, Remotion or native graphics |
| Repeatable data-driven graphics | Remotion or SVG/Canvas |
| Mathematical explanation | ManimCE |
| Stylised 3D object/world | Blender or Three.js |
| Atmosphere, abstract transitions | Generative video, procedural motion or compositing |
| Foley, impacts, ambience | Recorded or designed SFX |

Choose the least complex method that meets the creative and technical requirement.

## 3. Shot contract
Every shot records narrative purpose, viewer takeaway, primary method, supporting layers, asset IDs, in/out duration and handles, camera/motion behaviour, continuity constraints, typography safe areas, audio role, fallback and acceptance criteria. A storyboard is the master visual plan, not merely a list of prompts.

## 4. Asset production order
1. Create stable project/scene/shot/asset IDs.
2. Lock visual bible: subject identity, palette, lighting, lens language, motion grammar and audio identity.
3. Produce high-risk continuity assets early.
4. Generate footage in manageable shots; review candidates before downstream work.
5. Build procedural graphics from structured data and design tokens.
6. Render 3D with explicit camera, lighting, colour and alpha requirements.
7. Ingest live footage/stills with source, rights and technical metadata.
8. Create proxies/previews where needed; preserve originals.
9. Update the asset manifest whenever an asset is created, replaced or approved.

## 5. Compositing
Integrate editorial plate, subject separation, key/mask/roto, 3D and motion layers, typography, atmosphere and finishing. Match exposure, white balance, contrast, saturation, grain, sharpness, motion blur, perspective, shadow direction and depth of field. Scale, contact shadow, camera movement and light direction must agree.

Use alpha only when source and codec preserve it. Otherwise use a documented matte/key or opaque plate. Record straight vs premultiplied alpha assumptions.

## 6. Sound
Build dialogue/VO first, then ambience/room tone, Foley, designed SFX and music. Align transient events to picture. Check phase, clipping, true peak, loudness, dialogue masking and channel mapping. Generated video audio is not automatically usable or synchronised.

## 7. Editorial
Use one frame-accurate sequence timebase. Preserve source handles and non-destructive edit decisions. Establish rhythm with picture before polishing transitions. Transitions should communicate spatial, temporal or conceptual relationships.

## 8. Approval gates
- Concept: message, treatment and audience.
- Storyboard: scene order, shot purpose and medium allocation.
- Asset: identity, rights, continuity and technical suitability.
- Assembly: pacing, coverage and narrative clarity.
- Look/sound: composites, colour, graphics and mix.
- Delivery: technical QC, provenance and publish package.

Rejected assets return to their production stage; they are not silently patched downstream.

## 9. Failure and fallback ladder
Retry only for plausible transient failures with bounded cost; revise prompt/reference/duration; split complex shots; replace with approved still + camera move, controlled 3D, stock or real footage; reframe the storyboard while preserving narrative purpose; escalate if meaning, identity, rights, budget or quality changes. Record every substitution. Never label a still-camera move or procedural render as generated live-action footage.

## 10. Common patterns
- Product film: controlled product hero + generated atmosphere + 2D typography + controlled 3D + precise Foley/SFX.
- Explainer: presenter/VO + Remotion/Manim diagrams + screen capture + selective generated establishing shots.
- Cinematic short: live/generated performances + plates + 3D extensions + restrained compositing + detailed ambience/Foley.
- Documentary: verified real/archival footage + maps/data graphics + interview audio; illustrative generated visuals must be clearly treated as such.
- Social ad: hook + product proof + kinetic type + SFX punctuation + platform cutdowns.

## Completion checklist
- [ ] Every shot has purpose, medium, fallback and acceptance criteria.
- [ ] Assets have stable IDs, source and rights records.
- [ ] Continuity bible and brand rules are current.
- [ ] Timebase, dimensions and colour pipeline are explicit.
- [ ] Composites match perspective, lighting, scale and motion.
- [ ] Dialogue, ambience, Foley, SFX and music have deliberate roles.
- [ ] Replacements and approvals are traceable.
- [ ] Final render and QC report refer to the same version.
