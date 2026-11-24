# Timeline and Edit Decision Standards

## Canonical time model
A sequence declares integer frame rate numerator/denominator and timebase. Timeline positions and durations are integer frames. Source ranges are expressed in source frames or rational timestamps with explicit source timebase. Do not use floating-point seconds as the canonical edit representation.

## Clip decision fields
Stable decision ID, source asset ID, source in/out, timeline start, track/layer, playback rate, transform, effect references, transition references, rationale, confidence/source of recommendation, approval state and revision.

## Invariants
- Source in < source out.
- Duration after speed mapping is positive and frame-valid.
- No references to missing assets.
- Track/layer IDs exist.
- Transition handles fit adjacent clips.
- Sequence revision matches the base revision when applying a patch.
- Every edit operation is reversible or has an explicit compensating operation.

## AI recommendation boundary
AI may rank selects, propose trims, suggest B-roll and explain edit intent. The editor owns accepted timeline state. Store model/provider/method, inputs, confidence and rationale. Never silently auto-apply high-impact changes.

## Conflict strategy
Use optimistic concurrency. If base revision is stale, return a conflict with changed ranges; do not overwrite the newer timeline. User chooses rebase, discard or merge.
