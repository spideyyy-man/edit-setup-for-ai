# Animation Runtime Selector

## Purpose
Select an animation runtime based on the visual requirement and verified local capability. The selector must not choose a tool merely because it is popular or listed in documentation.

## Inputs
- visual requirements and output medium
- need for mathematical correctness, React/data templates, timeline choreography, browser interaction or full 3D
- delivery resolution, frame rate and duration
- available hardware and render budget
- installed runtime/version and working status
- required assets, fonts, plugins and licences
- deadline and maintainability constraints

## Hard constraints first
Reject a candidate if:
- it cannot produce the required output format or visual capability;
- required version/dependency is unavailable;
- it cannot meet deterministic frame/timing needs;
- hardware/render budget is infeasible;
- licensing or usage terms are unacceptable;
- required assets or plugins cannot be accessed.

## Candidate ranking
For candidates that pass hard constraints, score 1–5:
- Visual fit: 30%
- Deterministic timeline/render control: 20%
- Existing local capability/readiness: 15%
- Performance and render budget: 15%
- Reuse/maintainability: 10%
- Integration with EDIT/EDIT2 and FFmpeg: 10%

The weights are defaults, not universal truth. Change them only when the brief makes a different factor dominant. Record the reason.

## Default mapping
- Timeline-led typography/2D composition → HyperFrames + GSAP.
- React/data-driven compositions and templates → Remotion.
- Mathematical and geometric explanations → ManimCE.
- Browser-native procedural 3D → Three.js.
- Full 3D modeling/simulation/high-fidelity offline rendering → Blender.
- Assembly/encoding/QC filters → FFmpeg.

## Hybrid runtime policy
Use multiple runtimes only when each contributes a necessary capability. Define:
- which runtime owns each scene/asset;
- shared canvas, fps, frame ranges and colour intent;
- alpha/codec requirements for intermediates;
- render order and asset handoff;
- failure fallback and replacement path.

## Output
The selector writes a short decision record:
- chosen runtime and version;
- rejected alternatives and reason;
- capability evidence and verification date;
- dependencies and hardware assumptions;
- render budget;
- fallback;
- owner of final assembly.

## Never
- Do not claim a runtime is installed because it appears in the catalog.
- Do not install multiple overlapping frameworks for experimentation without a specific requirement.
- Do not use a complex runtime for a simple composition.
- Do not begin detailed implementation before style frame and animatic approval.
