---
name: video-and-motion
description: Production procedure for planning, animating, editing, captioning, rendering, sound design and QC of videos, reels, explainers, promos and motion graphics.
source: D:\spideyy\Video and Motion\.claude\skills\video-and-motion\SKILL.md
provenance: User's local skill; copied into the master repository for shared reuse.
---

# Video and Motion

## Route the request
| Request | Procedure |
|---|---|
| Plan, script, storyboard | Storyboard |
| Title, lower-third, callout, chart or logo animation | Motion graphics |
| Full video built in code | HyperFrames production |
| Trim, cut, join, resize, captions, batch edits | FFmpeg editing automation |
| Music, sound effects, levels, final check | Sound and QC |

Most full videos use storyboard → motion graphics/composition → editing → sound and QC.

## 1. Brief and asset check
Record objective, audience, platform, length, aspect ratio and deadline. List footage, voiceover, images, logos, fonts and music. Probe media with ffprobe and flag frame-rate, resolution, missing-font and license mismatches.

Platform starting points:
- YouTube: 1920x1080, 16:9.
- Shorts/Reels/TikTok: 1080x1920, 9:16; protect top/bottom UI safe zones.
- Instagram feed: 1080x1350, 4:5.

## 2. Storyboard
Create one row per beat: time, narration/text, visual, motion and audio.
- Hook: reveal payoff/problem immediately; motion begins early; use purposeful type and sound hit.
- One idea per beat.
- Change shot or visual state when the story needs it; don't obey arbitrary cut frequency.

## 3. Motion graphics
Every animation must direct attention, explain change or create emotion. Choose consistent easing and duration families. Animate the primary element first; stagger supporting elements intentionally. Verify readability and phone-size legibility.

## 4. HyperFrames production
Read the installed HyperFrames skill and follow its render contract. Build reusable scene components from the storyboard and drive timing from one timeline. Load assets/fonts locally. Inspect the rendered file, not only preview.

## 5. FFmpeg editing
Never overwrite source media. Write to a separate output path. Use validated inputs and explicit filters/codecs. For batch jobs, log every input/output/result and stop safely on failure.

## 6. Sound and QC
Keep dialogue clear above music; duck music under speech. Use SFX on meaningful cuts/actions, not every movement. Inspect the complete export at full and phone size. Check hook, scene changes, ending, typos, safe zones, black frames, sync, loudness, resolution, frame rate and duration.

## Handoff
Report export path, dimensions, frame rate, duration, loudness, QC findings, fixes, asset licenses, placeholders and editable project/source files.
