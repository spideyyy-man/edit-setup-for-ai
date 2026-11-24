# Video Shot Prompt Template

Use one prompt record per shot. Adapt provider-specific syntax only after checking that provider's current documentation.

## Prompt structure

### 1. Shot identity
- Project ID:
- Scene ID:
- Shot ID:
- Narrative purpose:
- Target usable duration:
- Provider/model:
- Generation mode: text-to-video / image-to-video / first-last-frame / reference-guided / extend / video-to-video

### 2. Visual prompt
**Subject:** Who or what is visible? State identity-defining details.

**Action:** Describe one primary action as a temporal sequence: initial state → movement/change → final state.

**Environment:** Define location, background, spatial relationships, atmosphere and relevant objects.

**Composition:** Shot size, subject placement, foreground/midground/background, negative space and intended focal point.

**Camera:** Camera position, angle, lens character and one motivated camera movement. State whether the camera is locked or moving.

**Lighting:** Source, direction, softness, contrast, colour temperature and practical sources.

**Visual treatment:** Palette, material response, texture, realism/stylisation and depth of field.

### 3. Continuity locks
- Identity lock:
- Product/prop lock:
- Wardrobe/state lock:
- Environment/time lock:
- Lighting/palette lock:
- Start frame:
- End frame:
- Required relationship to adjacent shots:

### 4. Negative constraints
List only meaningful exclusions: unwanted objects, extra limbs, identity changes, label/text mutations, camera shake, flicker, morphing, unintended cuts, watermarks or visual artefacts. Avoid enormous generic negative lists.

### 5. Output constraints
- Aspect ratio:
- Resolution:
- Frame rate:
- Duration:
- Audio generation: on/off
- Reference assets:
- Provider-specific controls (verified):
- Cost estimate:
- Fallback:

## Natural-language prompt assembly

Use this order:

1. Subject and identity.
2. Single visible action with temporal progression.
3. Environment and composition.
4. Camera framing and movement.
5. Lighting and visual treatment.
6. Continuity constraints.
7. Relevant exclusions.

Write observable instructions. "A premium cinematic shot" is not sufficient. Describe the actual framing, light, materials, movement and timing that make it premium.

## Example (illustrative, not a provider-verified prompt)

A single handcrafted soap bar rests on a dry pale stone surface. A thin stream of water enters from the upper right and glides across the bar, revealing the fine surface texture without changing the bar's shape, colour or proportions. Tight macro framing at a low three-quarter angle; the camera makes a very slow lateral slider move while keeping the soap sharply in focus. Soft directional window light from camera left creates a controlled highlight and gentle shadow falloff. Neutral warm palette, realistic material detail, restrained depth of field. Keep the same bar, edges, colour and surface pattern throughout. No hands, no extra products, no lettering, no logo mutation, no sudden camera movement, no cuts.

## Review checklist
- [ ] One dominant action.
- [ ] Subject identity is specific.
- [ ] Camera instruction is physically coherent.
- [ ] Start and end states are clear.
- [ ] Continuity locks are explicit.
- [ ] No contradictory instructions.
- [ ] Critical text is reserved for post-production.
- [ ] Provider controls are documented, not assumed.
- [ ] Prompt maps to a storyboard shot ID.
