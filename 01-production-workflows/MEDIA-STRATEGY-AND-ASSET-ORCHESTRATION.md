# Media Strategy and Asset Orchestration

## Asset taxonomy
| Type | Examples | Typical production |
|---|---|---|
| generated-video | text/image/reference-guided clips | video provider |
| live-action | camera originals, interviews, plates | camera/capture |
| still-image | photography, illustration, generated still | image source |
| procedural-2d | SVG, HTML/CSS, Canvas, kinetic type | HyperFrames/GSAP, Remotion |
| procedural-3d | scenes, models, simulations | Three.js, Blender |
| screen-recording | UI, tutorials, demos | capture |
| archival-stock | licensed stock, public-domain archive | external source |
| audio | dialogue, VO, ambience, Foley, SFX, music | recording/audio tools |
| graphic | logo, title, lower-third, map, chart | design system |
| intermediate | proxy, matte, plate, render, transcode | pipeline output |

## Lifecycle
planned → requested → acquired/generated → ingested → technical-review → creative-review → approved/rejected → used/superseded → archived.

Never overwrite originals. Replacements create new versions; preserve lineage using derived-from and supersedes references.

## Required metadata
Stable asset/project/scene/shot IDs; type and role; filename/path/version; origin kind, creator/provider/model/tool and source URL/capture details; rights/license/attribution/usage; duration, dimensions, frame rate, pixel aspect, codec/container; audio sample rate/channels where relevant; colour primaries/transfer/matrix/range and alpha/premultiplication; checksum, ingest date, review state and notes; parent assets and transformations. Unknown values stay unknown/null.

## Naming and folders
Use stable IDs, not filenames, as database keys. Example: P001_SC03_SH012_v001. Keep camera originals immutable. Separate originals, proxies, generated candidates, approved selects, graphics, audio and renders. Store manifests and decisions in project metadata.

## Versioning
Create a new version when source pixels/audio, generation settings, composite, or baked trim/grade changes. Every derived asset records source asset IDs, operation/tool/version/parameters, creator/time, output checksum and review result.

## Technical normalization
Do not blindly transcode everything at ingest. Preserve originals, create edit-friendly proxies when needed, and normalize at explicit pipeline boundaries. Declare sequence frame rate/timebase, dimensions/pixel aspect, colour policy, audio sample rate/channel layout, proxy/relink policy, alpha policy and intermediate codec. Avoid repeated lossy transcodes.

## Budget and rights
Estimate candidate count, duration, resolution, provider price and retry allowance before generation. Reserve budget for replacement shots and finishing. Track estimates separately from actual costs; verify provider access, regional availability and price at execution time. A successful download/generation does not grant publication rights. Record license, attribution, territory, term, commercial use, restrictions and releases. Unclear rights block approval.

## Selection
Review purpose-fit, identity, continuity, motion quality, artefacts, crop safety, technical specs, rights and editability. Store candidate notes and selected asset ID. Retain rejected candidates under project policy.
