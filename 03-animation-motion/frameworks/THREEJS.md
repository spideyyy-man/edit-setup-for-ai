# Three.js Technology Playbook

Status: Workflow reference. Verify package version, renderer and capture pipeline before implementation.

## Best fit
Procedural 3D scenes, interactive worlds, product environments, shader effects, spatial diagrams and browser-native real-time visuals.

## Architecture
- Scene: owns objects and lighting.
- Camera: projection, framing and movement.
- Renderer: WebGL/WebGPU capability and output strategy.
- Geometry: primitives, imported assets or procedural meshes.
- Materials: physically based or stylised shading.
- Animation: absolute-time updates and explicit keyframes.
- Postprocessing: restrained effects with measured performance.
- Asset pipeline: loaders, textures, environment maps and provenance.

## Rules
1. Establish a render/capture strategy before building the scene.
2. Use deterministic time inputs for animation.
3. Keep scene, camera, geometry, materials and animation modules separate.
4. Optimise geometry, textures, draw calls and shader complexity.
5. Use physically coherent scale, lighting and camera placement when realism matters.
6. Avoid unnecessary postprocessing that harms readability or performance.
7. Handle asset loading and errors explicitly.
8. Keep a non-interactive render path if the output is a fixed video.

## Review
Check camera clipping, z-fighting, texture colour space, normals, shadows, aliasing, frame determinism, GPU memory and capture consistency.

## Important
A browser preview is not automatically a production video renderer. Confirm the capture method and frame accuracy before promising exact frame timing.
