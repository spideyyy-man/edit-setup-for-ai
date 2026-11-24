# Editing & Post-Production

## Ingest
Probe media with ffprobe. Record codec, dimensions, frame rate, timebase, duration, audio streams, colour metadata and orientation. Generate proxies, thumbnails and waveforms where useful. Preserve originals and checksums.

## Editorial stages
1. Organise bins and label footage by scene, take, speaker, camera and usage rights.
2. Transcribe and detect scenes, silence, black/frozen frames and technical defects.
3. Sync external audio using waveform/correlation and confirm uncertain matches manually.
4. Create selects and a paper edit.
5. Rough cut for story, structure and coverage.
6. Fine cut for timing, continuity, performance and rhythm.
7. Add B-roll and inserts with semantic relevance and shot diversity.
8. Add transitions only when motivated.
9. Add captions, graphics and titles.
10. Reframe for each delivery format; protect faces, products and text.
11. Render, inspect and revise.

## Editing standards
- Use frame-accurate integer timeline positions; convert to seconds only at I/O boundaries.
- Non-destructive edits reference source asset plus in/out points.
- Keep source media immutable.
- Preserve edit decision history and timeline revisions.
- Never hide missing media or failed effects behind silent fallbacks.
- Make transitions serve continuity, time, space, emotion or emphasis.

## FFmpeg safety
Use argument arrays, not shell-concatenated user input. Validate paths and media. Set timeouts and cancellation. Use explicit codecs, pixel format, frame rate, audio layout and metadata policy. Write to temporary outputs, validate, then atomically publish.
