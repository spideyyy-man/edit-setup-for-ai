---
name: animation-motion
description: Choose and orchestrate code-driven animation, motion graphics, mathematical animation, procedural 3D, product animation and compositing workflows.
---

# Animation & Motion Production Skill

## Trigger
Use when the task requires animation, motion graphics, a code-authored video, mathematical visualisation, 2D/3D scenes, transitions, typography or compositing.

## First classify
1. Typography/2D motion → HyperFrames + GSAP.
2. React/data-driven video → Remotion.
3. Equations/math/geometry → ManimCE.
4. Browser-native procedural 3D → Three.js.
5. High-fidelity 3D, rigging, simulation → Blender.
6. Final assembly/encoding → FFmpeg.

Read the framework selection guide before choosing. Verify current installed tools and versions before implementation. Do not install or assume a tool merely because it appears in the catalog.

## Required production sequence
1. Brief and visual thesis.
2. Visual system/style frame.
3. Beat sheet and storyboard.
4. Animatic/timing approval.
5. Runtime selection and feasibility.
6. Scene/timeline data.
7. Implementation using the relevant framework playbook.
8. Preview render and inspection.
9. Final render, sound and compositing.
10. Technical QC and delivery package.

## Engineering rules
- Use stable project/scene/shot/element IDs.
- Use a central frame-based timeline.
- Derive animation from absolute time/frame; avoid accumulated state.
- Keep scene data separate from renderer-specific code.
- Use deterministic, seekable scenes.
- Preserve source assets and provenance.
- Use preview quality before full render.
- Inspect actual encoded output, not only browser preview.
- Keep text editable and deterministic.
- Never let decorative animation obscure the message.

## Required artifacts
Brief, visual thesis, style frame, beat sheet, storyboard, animatic/timing plan, scene manifest, timeline data, asset manifest, render report and QC report.

## Stop conditions
Stop and report when runtime access is missing, the selected renderer cannot meet deterministic timing, required assets lack rights, performance exceeds the approved budget or the output fails QC.
