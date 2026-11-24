# Schema Catalog

All contracts use JSON Schema Draft 2020-12. Schema files are portable exchange contracts; they are not replacements for EDIT/EDIT2's native Zod models, database records or timeline types.

| Contract | Purpose | Representative fixture |
|---|---|---|
| production-brief | Objective, audience, constraints and deliverables | — |
| production-project | Project lifecycle and output requirements | — |
| production-bible | Brand, subject identity, visual/audio language and continuity | production-bible.example.json |
| script | Script and narrative beats | — |
| storyboard | Scene/shot plan | — |
| continuity-bible | Multi-shot continuity locks | — |
| video-shot | Generated shot prompt and output contract | — |
| provider-capability | Provider capability description | — |
| media-asset | Asset origin, rights, technical metadata and lineage | media-asset.example.json |
| hybrid-shot | Shot-level media layers and acceptance criteria | hybrid-shot.example.json |
| animation-project | Code-animation project | — |
| animation-scene | Animation scene | — |
| animation-track | Animation track | — |
| audio-cue | Timeline audio cue | audio-cue.example.json |
| timeline-sequence | Canonical portable sequence representation | timeline-sequence.example.json |
| edit-decision-list | Proposed/applied editorial decisions | edit-decision-list.example.json |
| render-job | Render execution and output state | render-job.example.json |
| qc-report | QC checks, evidence and approval | qc-report.example.json |
| capability-record | Time-bound local/provider capability evidence | capability-record.example.json |
| source-record | Source and license provenance | — |

## Contract rules
- Preserve stable IDs across artifacts.
- Store frame positions as integers; declare sequence frame rate and source timebase.
- Use null/unknown for unavailable metadata rather than guessing.
- Distinguish recommendation state from approval and application state.
- Record provenance and rights independently from file location.
- Tie QC to exact render ID and checksum.
- Keep provider capability records time-bound.
- Introduce schema evolution deliberately; never silently change frame, colour or rights semantics.

## Validation
Run repository structure/link checks with scripts/validate-repository.mjs. Validate schema compilation and fixtures with a Draft 2020-12 validator such as Ajv 2020. The repository validator does not replace consumer-side validation.
