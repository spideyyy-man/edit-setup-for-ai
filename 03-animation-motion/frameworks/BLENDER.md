# Blender Technology Playbook

Status: Workflow reference. Verify Blender version, render engine, add-ons and hardware before implementation.

## Best fit
High-fidelity 3D product animation, modeling, rigging, lighting, physics, particles, simulations, camera choreography and offline rendering.

## Production sequence
1. Reference collection and rights audit.
2. Scene scale and camera blockout.
3. Composition approval with proxy geometry.
4. Modeling and topology.
5. UVs and materials.
6. Lighting/look development.
7. Rigging, constraints and animation.
8. Physics/simulation where justified.
9. Preview render and performance estimate.
10. Final render, compositing and QC.

## Rules
- Block the camera and silhouette before detailed modeling.
- Use real-world scale when physical plausibility matters.
- Keep collections, object names, materials and scene hierarchy organised.
- Separate procedural generation from hand-authored assets.
- Bake simulations when deterministic final rendering requires it.
- Use render layers/passes when compositing benefits from separation.
- Estimate render time and storage before final quality settings.
- Preserve source project and external dependencies.

## Review
Check geometry, normals, materials, reflections, lighting continuity, camera path, simulation stability, flicker, render noise, colour management and final encode.

## Important
Do not assume a particular render engine or add-on is installed. Choose based on visual requirement, hardware, render time and reproducibility.
