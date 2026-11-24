# Continuity Bible

The continuity bible is the source of truth for visual identity across generated shots. It is project-specific and must be created before multi-shot generation.

## Required sections

### Subject identity
Record stable visible traits, proportions, colours, materials, surface details, approved reference assets and prohibited changes.

### Product identity
Record exact product variant, silhouette, dimensions/proportions, packaging, label, typography, logo, colour values, materials and approved angles. Distinguish real product photography from generated concept imagery.

### Props and state
Track object positions, liquid levels, open/closed states, damage, placement, hand occupancy and any state changes between shots.

### Environment
Record location layout, background objects, surfaces, weather, time of day, season and spatial orientation.

### Lighting and colour
Record key/fill/rim direction, softness, contrast, colour temperature, palette and motivated lighting changes.

### Camera grammar
Record allowed shot sizes, angles, lens character, camera movement, depth of field and prohibited movement.

### Timeline and scene state
For every shot, record what happened immediately before and what must be true immediately after. A continuity transition must be intentional, not accidental model drift.

### Invariants and allowed variation
Separate:
- **Invariant:** must not change.
- **Controlled variation:** may change only when specified.
- **Free variation:** may vary without harming continuity.

## Continuity review

Compare generated candidates against the bible, not against vague memory. Mark each discrepancy by severity:
- Critical: identity/product/brand change; reject.
- Major: action, geography or state contradiction; repair or reject.
- Minor: nonessential texture/background variation; accept only if invisible in sequence.

## Data ownership

The continuity bible belongs to the production project. Shot prompts reference its stable IDs. The asset manifest records the exact reference file and version used. Do not overwrite approved reference assets.
