# Code-Driven Animation & Motion Graphics Pipeline

Status: Architecture and production playbook. Runtime verification is deliberately deferred.

## 1. What this system produces

- Kinetic typography, titles, lower thirds and logo reveals.
- Product explainers, UI walkthroughs and interface simulations.
- Infographics, charts, maps, diagrams and data stories.
- 2D shape/vector animation and transitions.
- Mathematical and technical explanations.
- Procedural 3D scenes, product animation and virtual camera moves.
- Compositing and VFX layers integrated with real or generated footage.

Animation is not a synonym for adding movement. Every movement must communicate hierarchy, causality, transformation, spatial information or emotion.

## 2. The production sequence

1. **Brief:** objective, audience, platform, duration, message and constraints.
2. **Visual thesis:** one sentence describing what the viewer should understand or feel.
3. **Visual system:** palette, typography, grid, shape language, materials, lighting and motion principles.
4. **Beat sheet:** sequence of information and emotional beats.
5. **Storyboard:** one scene/shot per beat, with composition and timing.
6. **Animatic:** rough timing using stills/blocks; approve pacing before detailed animation.
7. **Runtime selection:** choose the simplest runtime that satisfies the visual and technical requirements.
8. **Scene implementation:** build reusable components and centralised timeline data.
9. **Render:** produce deterministic frames/video with explicit settings.
10. **Review:** inspect keyframes, transitions, typography, motion, full playback and final encoded file.
11. **Finish:** sound, compositing, colour and final encode.
12. **Delivery:** source project, assets, render metadata, QC and provenance.

## 3. Runtime selection

| Need | Preferred runtime | Why |
|---|---|---|
| Timeline-led 2D motion graphics and scene composition | HyperFrames + HTML/CSS/GSAP | Direct timeline control, web-native composition, reusable scenes |
| Data-driven videos, React components, templates and variants | Remotion | React component model and programmatic rendering |
| Mathematical notation, geometry, equations and technical diagrams | ManimCE | Mathematical objects and animation abstractions |
| Interactive/procedural 3D worlds and WebGL scenes | Three.js | Real-time 3D, shaders, cameras and browser rendering |
| High-fidelity 3D modeling, rigging, simulation and offline rendering | Blender | Full 3D production pipeline |
| Final assembly, transcode, audio mix and technical filters | FFmpeg | Deterministic media processing |

Do not use a 3D engine for a simple title animation. Do not use a DOM timeline for complex rigid-body simulation. Do not use Manim for a product film whose central requirement is photorealistic materials and lighting.

## 4. Motion design system

Every project defines:
- Motion intent: direct attention, reveal, transform, compare, explain, transition or create emotion.
- Hierarchy: primary motion first; supporting motion second; decorative motion last or omitted.
- Timing families: quick UI response, standard element entrance, scene transition, long reveal and intentional hold.
- Easing families: linear for constant physical motion; ease-out for arrivals; ease-in for exits; custom curves for character.
- Spatial rules: anchor points, alignment, spacing, depth and direction.
- Continuity rules: consistent easing, camera axes, visual weight and transition logic.
- Accessibility: readable duration, contrast, reduced-motion alternative when applicable.

Use anticipation, action, overshoot, settle, follow-through, stagger, overlap and holds intentionally. Do not animate every property at once.

## 5. Scene and timeline architecture

- Use stable project, scene, shot and element IDs.
- Keep the master timeline in one data structure.
- Use a single timebase per project; prefer integer frames for edit/render decisions.
- Convert seconds to frames at the boundary; do not repeatedly round intermediate calculations.
- Separate semantic scene data from framework-specific rendering code.
- Keep components reusable and parameterised.
- Keep assets local and paths explicit.
- Never encode essential copy only inside raster images when editable text is possible.
- Make every scene seekable and deterministic; animation state must be derivable from absolute timeline time, not accumulated frame-by-frame state.

## 6. Scene implementation pattern

A scene should declare:
- ID, purpose and duration.
- Start/end frame.
- Canvas and safe zones.
- Layers/elements and z-order.
- Element geometry, typography/material and anchor.
- Animation tracks with start/end frames, properties, easing and keyframes.
- Camera state if 3D.
- Audio cues and transition in/out.
- Accessibility and contrast notes.

Keep one source of truth for timings. Avoid scattering hardcoded delays across components.

## 7. 2D motion design workflow

1. Define grid, type scale, palette and shape vocabulary.
2. Create static keyframes first.
3. Establish reading order and focal hierarchy.
4. Animate the primary object.
5. Add secondary motion only when it improves comprehension.
6. Add transitions that connect states, not arbitrary wipes.
7. Verify type reading time at delivery size.
8. Inspect motion at normal speed and frame-by-frame around collisions, masks and transitions.

## 8. 3D workflow

1. Reference and spatial brief.
2. Blockout geometry and camera.
3. Composition and silhouette approval.
4. Modeling/procedural geometry.
5. Materials and UVs.
6. Lighting and look development.
7. Rigging/constraints/physics if needed.
8. Camera choreography.
9. Low-sample or low-resolution preview renders.
10. Final render, compositing, sound and QC.

Do not begin with detailed modeling before the blockout composition works.

## 9. Render and review

Render a low-cost preview first. Inspect:
- First frame, last frame and every major state change.
- Text clipping, kerning, baseline, reading time and safe zones.
- Easing continuity, popping, jitter and accidental overlaps.
- Mask edges, aliasing, motion blur and alpha handling.
- Frame rate, duration, dimensions, codec and colour.
- Audio sync and transition continuity.
- Full playback at intended viewing size.

A browser preview is not proof of a correct final render.

## 10. Quality gates

| Gate | Must be true before proceeding |
|---|---|
| Concept | One clear visual thesis and intended viewer response |
| Storyboard | Every beat has a purpose and readable composition |
| Animatic | Pacing and total duration are approved |
| Style frame | Typography, palette, grid, material and lighting approved |
| Motion pass | Timing, easing and hierarchy coherent |
| Render pass | No clipping, missing assets, flicker or unintended blank frames |
| Final QC | Technical metadata and full human review pass |

## 11. Failure and fallback

- Runtime cannot satisfy requirement → choose another runtime before building.
- Performance too slow → simplify geometry/effects, render segments, reduce preview quality.
- Browser/DOM animation differs from render → inspect the actual render and remove non-deterministic dependencies.
- Text fidelity matters → render type deterministically, not through a generative video model.
- 3D is overkill → use 2.5D/parallax or layered compositing.
- Motion obscures meaning → remove motion and return to static hierarchy.
- Unsupported feature/plugin → document the limitation and use a verified fallback.

## 12. Deliverables

Minimum package:
- brief and visual thesis
- visual system/style frame
- beat sheet and storyboard
- animatic or timing plan
- scene/timeline data
- source project and asset manifest
- render settings/report
- QC report
- final export and provenance record
