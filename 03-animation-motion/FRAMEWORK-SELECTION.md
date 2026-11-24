# Animation Runtime Selection Guide

Select by the dominant problem, not by tool popularity.

## Decision tree

1. Is the output primarily mathematical or equation-driven?
   - Yes → ManimCE.
2. Is real 3D geometry, lighting, camera choreography, simulation or rigging essential?
   - Yes → Blender for offline/high-fidelity; Three.js for browser-native/procedural interactive scenes.
3. Is the composition primarily React components, data, templates or many programmatic variants?
   - Yes → Remotion.
4. Is it a timeline-led 2D motion graphic with HTML/CSS elements, typography and GSAP choreography?
   - Yes → HyperFrames + GSAP.
5. Is it only final media assembly, filtering or encoding?
   - Yes → FFmpeg.
6. Otherwise, choose the simplest runtime that can produce the required visual fidelity and deterministic output.

## Capability matrix

| Dimension | HyperFrames / GSAP | Remotion | ManimCE | Three.js | Blender |
|---|---|---|---|---|---|
| 2D typography | Excellent | Excellent | Good | Possible | Possible |
| Data-driven templates | Good | Excellent | Good | Good | Limited |
| Timeline choreography | Excellent | Good | Scene-based | Custom | Timeline/NLA |
| Mathematical animation | Manual | Manual | Excellent | Custom | Possible |
| Browser interaction | Web-native | React/browser | Not primary | Excellent | Not primary |
| 3D geometry | Limited | Via integrations | Limited | Excellent | Excellent |
| Physics/simulation | Not primary | Not primary | Not primary | Custom | Excellent |
| Reusable component system | HTML/JS | React | Python scenes | JS modules | Node groups/assets |
| Programmatic rendering | Yes | Yes | Yes | Yes, with renderer setup | Yes, via CLI/Python |
| Best role | Motion graphics | Programmatic video | Math/technical explainers | Procedural real-time 3D | Full 3D production |

## Selection cautions

### HyperFrames + GSAP
Use for scene-based motion graphics, text, SVG, HTML/CSS composition and timeline choreography. Keep timeline state centralised and make scenes seekable. Follow the installed HyperFrames skill and CLI contract when actually implementing.

### Remotion
Use when React is the natural authoring model: reusable components, data-driven layouts, variants and templated videos. Be careful with render cost, browser APIs and deterministic frame rendering. Use explicit frame-based animation.

### ManimCE
Use for equations, geometric constructions, coordinate systems, graphs and technical concepts. It is not a generic replacement for a cinematic video editor. Separate mathematical correctness from visual styling.

### Three.js
Use for interactive or procedural 3D, custom shaders, materials, camera paths and WebGL scenes. Define a deterministic render strategy before relying on browser capture for final output.

### Blender
Use for modeling, materials, lighting, rigging, animation, simulation and high-fidelity offline renders. Build and approve a blockout before detailed asset production.

### FFmpeg
Use as the media pipeline around these tools: assemble, transcode, scale, mix audio, normalise and validate. FFmpeg is not the primary creative scene authoring environment.

## Hybrid composition

A production may use more than one runtime. Keep ownership clear:
- Blender/Three.js produces 3D plates.
- HyperFrames/Remotion produces 2D graphics and typography.
- Manim produces mathematical sequences.
- FFmpeg assembles, mixes and encodes.

Use a common canvas, frame rate, timebase, colour intent and naming convention. Record each intermediate's dimensions, alpha, frame rate, colour space and frame range.
