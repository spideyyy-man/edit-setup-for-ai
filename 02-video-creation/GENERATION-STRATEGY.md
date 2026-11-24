# Generative Video Strategy

## Choose the generation mode

| Mode | Use when | Main risk | Control strategy |
|---|---|---|---|
| Text-to-video | No suitable visual reference exists | Identity drift and interpretation variance | Concrete shot description; simple action |
| Image-to-video | Subject/product appearance must be anchored | Motion may distort the reference | Protect composition and identity; restrained motion |
| First/last-frame | A transition has known endpoints | Unnatural interpolation | Ensure endpoint compatibility and simple motion |
| Reference-guided | Provider supports subject/style references | Reference influence may be inconsistent | Record reference semantics and supported limits |
| Extend | A shot needs more duration | Drift accumulates over time | Inspect continuation seam; use sparingly |
| Video-to-video | Existing footage needs transformation | Loss of source detail or rights ambiguity | Preserve source; compare output to original |

## Shot granularity

- One shot should communicate one visual action.
- Split sequential actions into separate shots.
- Avoid long prompts that describe a montage.
- Generate coverage: wide/establishing, medium/action, close/detail, inserts, transitions only when the edit needs them.
- Use generated motion for visually important moments, not as filler for every second.

## Reference hierarchy

1. Approved real product/person/location asset.
2. Approved project-specific generated reference.
3. Style reference with clear rights and permitted use.
4. Text-only description.

Do not use a style reference as permission to reproduce a living artist's or creator's exact signature style. Describe general visual properties instead.

## Provider selection record

Before selecting a provider, record:
- Product/model and version.
- Account access and authentication state.
- Region availability and age/account restrictions where applicable.
- Input modes and reference limits.
- Duration, resolution, aspect ratio and frame-rate options.
- Audio capability and limitations.
- Cost, credit consumption, queue/latency and retry rules.
- Commercial-use terms, ownership and training/data policy.
- Safety/policy restrictions.
- API or UI workflow and automation permission.
- Date and evidence of verification.

A name in the tool catalog is not proof of current availability.

## Candidate evaluation

Score each candidate on:
- Brief fit.
- Subject and product fidelity.
- Motion coherence.
- Camera/composition.
- Temporal stability.
- Editability.
- Technical quality.
- Cost efficiency.

Do not select a visually impressive clip if it cannot serve the narrative or cut cleanly with adjacent shots.

## Budget control

Use a staged allocation:
1. Low-cost concept/visual exploration.
2. One representative hero-shot generation.
3. Approval of visual direction and model.
4. Controlled batch generation.
5. Reserved retries for critical shots.

The project brief must define a hard ceiling. If the ceiling is reached, stop and present alternatives; never silently exceed it.

## Fallback ladder

1. Targeted prompt revision.
2. Shorter or simpler shot.
3. Image-to-video or supported reference mode.
4. Alternative verified provider.
5. Real licensed footage.
6. Still image with deterministic motion graphics/parallax.
7. Rework storyboard to avoid the shot.

Record which fallback was used. Never label a deterministic still animation as generated video.
