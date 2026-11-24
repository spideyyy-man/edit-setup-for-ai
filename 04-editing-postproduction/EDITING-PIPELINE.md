# Editing and Post-Production System

## Purpose
Turn source media into a clear, paced, technically reliable and deliverable edit. Editing is a sequence of reversible decisions over immutable source assets.

## 1. Project setup and ingest
- Confirm brief, target audience, deliverables, frame rate, aspect ratios, deadline, rights and storage budget.
- Create project, bins, stable IDs and backup/version policy.
- Probe every file; record duration, streams, codecs, dimensions, frame rate/timebase, rotation, colour metadata, audio layout and checksum.
- Validate file contents, not just extensions. Quarantine corrupt, unsupported or suspicious files.
- Preserve camera originals. Create proxies only when beneficial and retain relink metadata.
- Generate thumbnails, contact sheets, waveforms and technical metadata.
- Organise by scene, camera, take, speaker, date, location and usage rights.

## 2. Media understanding
Use automated analysis as suggestions, not truth:
- transcription with word/segment timestamps and confidence
- scene/shot boundary candidates
- face/speaker/subject presence where lawful and appropriate
- silence, clipping, black/frozen frames and audio peaks
- camera shake, focus, exposure and motion quality
- duplicate/near-duplicate takes
- semantic relevance and visual diversity for B-roll

Keep each observation tied to source asset and source time range. Human review is required for ambiguous transcription, sync, identity and factual interpretation.

## 3. Sync and selects
- Sync cameras and external audio using timecode, clapper, waveform or correlation.
- Preserve original sync offsets and method; expose confidence and manual correction.
- Rate takes for performance, framing, focus, sound, continuity and story relevance.
- Build selects and a paper edit before committing to a timeline.
- Keep rejected/unused material accessible until archive policy permits removal.

## 4. Story edit
Build the story before polishing:
1. Identify the central promise and narrative beats.
2. Choose the strongest opening/hook.
3. Establish context and stakes.
4. Order evidence, demonstrations or events logically.
5. Remove repetition and dead time without damaging meaning.
6. Build a satisfying payoff and CTA/conclusion.
7. Check that the edit makes sense without production notes.

## 5. Rough cut
Use broad structure and coverage. Prioritise story, performance and completeness. Temporary placeholders are allowed but must be visible and listed. Avoid spending time on micro-transitions, detailed grades or complex graphics before the structure works.

## 6. Fine cut
Refine frame-level timing, dialogue pauses, reaction shots, J/L cuts, continuity, eyelines, action matching, screen direction, rhythm and shot variety. Preserve handles. Check cuts at normal speed and frame-by-frame where needed.

## 7. B-roll and inserts
Choose B-roll for semantic relevance, proof, visual variety and continuity. Do not use visually attractive but misleading footage. Match location, time, subject, screen direction, lighting and action where continuity matters. Avoid covering every edit with B-roll.

## 8. Timeline craft
- Store all timeline positions as integer frames at a declared sequence frame rate.
- Convert timecode/seconds only at I/O boundaries.
- Keep source in/out, timeline position, speed, track, transforms and effects as explicit data.
- Use non-destructive edit operations and immutable revisions.
- Validate no unintended gaps, overlaps, negative durations, invalid ranges or missing media.
- Maintain undo/redo and edit decision history.
- Never silently clamp or alter a user edit; surface conflicts and preview consequences.

## 9. Transitions and pacing
Use straight cuts by default. Choose dissolve for temporal/emotional blending, motivated wipes for spatial or graphic continuity, match cuts for visual/conceptual links, and speed ramps only when they improve emphasis or action. Transitions must have duration, rationale and handles. Avoid template-driven transition spam.

Pacing is contrast: hold when information or emotion needs space; shorten when energy or repetition demands it. Do not equate faster cuts with better editing.

## 10. Captions and graphics
Use accurate transcripts, speaker labels, word timing where required, safe areas, readable line lengths and platform-specific placement. Verify names, punctuation, numbers and terminology. Burn-in and sidecar captions are separate deliverables. Graphics must remain editable and brand-correct.

## 11. Colour
Separate technical correction from creative grade. Normalize exposure, white balance, gamut and transfer characteristics before applying a look. Match shots before adding a global style. Avoid clipping highlights, crushed shadows, skin-tone shifts and inconsistent saturation. Record colour space, transform and output target.

## 12. Audio post
Dialogue first; then sync/room tone, ambience, Foley, SFX, music, automation and final mix. Use clip gain before heavy compression. Check phase, mono compatibility, loudness, true peak, clicks, tails and channel mapping. Preserve stems when required.

## 13. Finishing and delivery
Render to a temporary destination; verify streams, decode, duration, dimensions, frame rate, audio, captions, safe areas and output checksum; only then publish atomically. Package project file, linked assets/proxies, fonts/licences where allowed, captions, stems, thumbnail, manifest, QC and delivery notes.

## 14. Failure handling
Missing media, failed effects, unsupported codecs, offline assets, sync uncertainty and render errors must be explicit states. No silent placeholder substitution. Retry only transient failures; preserve failed logs and actionable diagnostics.

## 15. Done means
The story is clear; edits are frame-valid; sources are traceable; audio and captions are reviewed; all rights are known; final output is decoded and inspected; package opens/relinks; unresolved issues are disclosed.
