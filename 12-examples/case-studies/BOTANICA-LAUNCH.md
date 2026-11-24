# Case Study: Botanica Launch Film

**Evidence source:** local project REPORT.md and ATTRIBUTION.md. This is a documented local production case study, not an independent re-test.

## Deliverable
- Vertical film: 1080×1920, 9:16.
- Duration: 28 seconds, 30 fps.
- H.264 yuv420p video; AAC 48 kHz / 256 kb/s audio.
- Final file size: 23.2 MB.
- Measured audio: -14.0 LUFS integrated, -1.5 dBFS true peak, LRA 9.2 LU.

## Creative structure
Six narrative beats: hook → nature → craft → rose → neem → finale. The edit combines macro/product imagery, botanical visuals, illustrative craft footage, kinetic typography, callouts, graphic panels and a branded end card.

Motion vocabulary includes macro push, light sweep, falling petals, whip, circular/iris wipe, panel wipe, window expansion, diagonal wipe, slam and panel-to-arch morph.

## Medium allocation
- Product/botanical imagery: Canva AI-generated images. These are illustrative renderings, not photographs of the actual bars.
- Craft footage: Pexels stock footage; explicitly labelled ILLUSTRATIVE because it depicts other soaps.
- Motion: HyperFrames/GSAP HTML compositions with scene-local timelines and a master audio timeline.
- Sound: licensed stock effects plus original synthesised Foley/SFX.
- Music: track generated with vidIQ; attribution/terms documented in the source project's attribution file.

## Quality process and reported results
- HyperFrames check: 0 errors; 2 intentional warnings related to scene-local timing.
- FFmpeg blackdetect: no black frames.
- FFmpeg freezedetect: none reported.
- FFmpeg silencedetect at -45 dB / 0.4 s: none reported.
- Final duration, dimensions and frame rate matched the intended profile.
- 24 frames reviewed at phone size; text stayed within the reported Reels safe band (168–1330 px) and at least 28 px.
- QC fixes included replacing soft placeholders, correcting a low-resolution clip, reducing an excessive push-in, fixing a transition sliver, moving a callout, correcting typography/contrast and repairing an audio gap.

These are results reported by the local project report; they are not newly measured during this repository build.

## Reusable lessons
1. Use exact graphic overlays for text and labels; do not trust generated footage for typography.
2. Treat product identity separately from atmospheric imagery. Replace AI illustrative product renders with real approved product photos when fidelity matters.
3. Label illustrative stock footage when it could be mistaken for the actual product/process.
4. Build a scene-based composition system with one timeline authority and stable scene boundaries.
5. Design transitions as part of the visual grammar; vary camera motion intentionally rather than stacking generic effects.
6. Integrate sound at shot/event level and repair gaps during QC.
7. Inspect final encoded frames at target viewing size, not just the browser preview.
8. Keep attribution and source licences alongside the editable project.

## Source project
Local path: D:\spideyy\Video and Motion\videos\botanica-launch

The source project and media remain in the user's workspace. They are not copied into this knowledge repository.
