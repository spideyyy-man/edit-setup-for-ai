# AI Video Generation Playbook

## Before generating
1. Define the shot's narrative job and target duration.
2. Decide text-to-video, image-to-video, first/last-frame, reference-guided or generated 3D/2D animation.
3. Lock subject identity, wardrobe/product details, environment, lighting and visual style.
4. Specify camera framing, lens character, camera movement and subject movement separately.
5. Define temporal action in ordered phases; avoid contradictory simultaneous motion.
6. State what must remain unchanged and what must change.
7. Choose aspect ratio, resolution, frame rate and clip length based on final edit.
8. Estimate credits/cost and reserve budget for retries.

## Prompt anatomy
- Subject and identity anchors.
- Environment and time of day.
- Composition and framing.
- Camera/lens behaviour.
- Subject action with temporal progression.
- Lighting, materials and atmosphere.
- Art direction and realism level.
- Motion constraints and continuity.
- Negative constraints and failure prevention.
- Output duration/aspect ratio.

## Generation discipline
- Generate a small representative sample before batch generation.
- Change one major variable per iteration.
- Use approved start/end frames when identity or product fidelity matters.
- Do not ask a model to create legible text, logos or UI unless the provider is proven reliable; composite exact typography in post.
- Keep a shot ledger: prompt version, provider/model, seed/reference IDs, duration, aspect ratio, credits, cost, result and defects.
- Never assume provider/model names imply account entitlement or current availability.

## Prompt deliverable
Return a production-ready prompt with scene timing, visual intent, camera movement, motion choreography, SFX cues, continuity rules, negative constraints and explicit output specs. Add a post-production plan for anything the model cannot reliably render.
