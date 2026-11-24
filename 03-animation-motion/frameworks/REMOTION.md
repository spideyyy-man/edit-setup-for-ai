# Remotion Technology Playbook

Status: Workflow reference. Verify installed package version and current Remotion documentation before implementation.

## Best fit
React-authored videos, data-driven graphics, repeatable templates, personalised variants, UI simulations and component-heavy explainers.

## Architecture
- Composition: declares dimensions, frame rate and duration.
- Scene/component tree: reusable React components.
- Timeline: frame-indexed sequence and transitions.
- Data: validated input props separated from visual components.
- Assets: local/static references with known dimensions and provenance.
- Render: explicit composition ID, input data and output profile.

## Rules
1. Drive animation from the absolute frame using Remotion's frame/time APIs.
2. Avoid wall-clock time, random unseeded values and non-deterministic browser state.
3. Keep composition dimensions, frame rate and duration explicit.
4. Validate input props before rendering.
5. Separate reusable design components from project-specific content.
6. Preload/resolve assets and fonts; do not assume network resources will be available during render.
7. Use still frames and short preview ranges before full rendering.
8. Inspect the final encoded file, not only the React preview.

## Component architecture
- Composition root.
- Scene components.
- Design-system components: type, buttons, cards, charts, icons.
- Motion primitives: reveal, stagger, counter, mask, camera-like 2D transform.
- Data adapters and schema validation.
- Render profiles and QC.

## Review
Check frame determinism, layout at delivery size, font loading, safe zones, transitions, render memory, duration and metadata.

## Important
Do not hardcode undocumented CLI syntax. Verify the version, use the project's lockfile and follow the installed documentation.
