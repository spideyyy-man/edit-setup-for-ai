# Manim Community Edition Technology Playbook

Status: Workflow reference. Verify installed version and current ManimCE documentation before implementation.

## Best fit
Mathematical animation, equations, graphs, coordinate systems, geometric constructions, algorithms and technical explanations where visual correctness matters.

## Production sequence
1. State the mathematical/technical learning objective.
2. Verify equations, assumptions, units and definitions.
3. Sketch the sequence of mathematical states.
4. Choose a coordinate system and visual conventions.
5. Build reusable objects and transformations.
6. Animate one logical transformation at a time.
7. Add labels and explanatory text after the geometry works.
8. Render preview quality and inspect every transformation.
9. Render final quality and validate the output.

## Rules
- Mathematical correctness outranks visual spectacle.
- Use stable object names and reusable helper functions.
- Keep coordinate transforms explicit.
- Do not use misleading scales or cropped axes.
- Preserve notation, units and sign conventions.
- Avoid unnecessary camera movement in 2D mathematical explanations.
- Keep labels readable and avoid collisions.
- Distinguish conceptual illustration from a rigorous proof.

## Review
Check equations, axis labels, dimensions, geometry, object correspondence across transforms, frame pacing, text legibility and final render.

## Important
ManimCE and ManimGL are different projects and APIs. Confirm which implementation is installed. Do not mix their instructions.
