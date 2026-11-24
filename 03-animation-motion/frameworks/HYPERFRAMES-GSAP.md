# HyperFrames + GSAP Technology Playbook

Status: Workflow reference. Follow installed skill documentation and verify CLI/runtime before execution.

## Best fit
Timeline-led 2D motion graphics, typography, diagrams, SVG/HTML scenes, branded transitions and scene-based compositions.

## Architecture
- Project manifest: canvas, frame rate, total duration and scene list.
- Scene components: isolated visual units with explicit start/end frames.
- Timeline: single source of truth for scene timing and transitions.
- GSAP: deterministic property animation tied to timeline progress.
- Assets: local fonts, images, SVG, video and audio with explicit paths.
- Render pipeline: CLI check, preview, render, inspect, QC.

## Rules
1. Read the project-local HyperFrames skill before editing a HyperFrames project.
2. Inspect the current project manifest and CLI version; do not assume commands or APIs.
3. Use one canonical timeline; do not hardcode unrelated delays inside each scene.
4. Keep scenes seekable. A scene must render correctly when evaluated at an arbitrary absolute time.
5. Avoid state that only works when frames play sequentially.
6. Use local assets and fonts; verify they survive the final render.
7. Keep animation code modular: scene, component, timing, asset and transition responsibilities separate.
8. Use preview for iteration, but inspect the encoded render for final acceptance.

## Suggested scene component responsibilities
- Scene root: duration, background, safe area and coordinate system.
- Visual component: one visual idea.
- Timeline function: absolute-time state.
- Transition component: incoming/outgoing visual relationship.
- Audio cue: exact start/end and gain metadata.

## Review
Check first/last frame, all scene boundaries, text readability, GSAP seek behaviour, asset loading, font availability, render logs, frame rate, duration and encoded output.

## Important
This guide does not replace the installed HyperFrames technology skills. Do not invent CLI flags, project schema or render commands. Discover the installed version and use its actual help/documentation.
