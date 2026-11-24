---
name: video-and-motion
description: Production procedure for planning, animating, editing, captioning, rendering, sound design and QC of videos, reels, explainers, promos and motion graphics.
source: D:\spideyy\Video and Motion\.claude\skills\video-and-motion\SKILL.md
provenance: User's local skill, extended with independently authored prompt-to-video routing and governance.
---

# Video and Motion Production Skill

## Trigger and route the request
Use when the user asks to create, plan, animate, edit, finish, analyse or package a video. First identify whether the task is prompt-to-video, code-driven animation, footage editing or hybrid production.

| Request | Procedure |
|---|---|
| Idea/script/reference to generated moving shots | Prompt-to-video playbook |
| Shot prompt authoring | Video shot prompt template |
| Multi-shot subject/product consistency | Continuity bible |
| Provider/mode selection | Generation strategy and live capability verification |
| Plan, script, storyboard | Storyboard and production contracts |
| Title, lower-third, callout, chart or logo animation | Motion graphics |
| Full video built in code | HyperFrames / Remotion production |
| Trim, cut, join, resize, captions, batch edits | FFmpeg editing automation |
| Music, sound effects, levels, final check | Sound and QC |

## Operating rules
- Orchestrate the workflow; do not claim Claude itself generated video or rendered media unless a connected tool actually did it.
- Read the relevant playbook before acting.
- Check current capability registry and provider access before selecting tools.
- Preserve original media and record asset provenance.
- Keep project decisions and artifacts durable.
- Ask one question at a time only when a missing decision blocks progress.
- Do not begin expensive generation without an approved brief, storyboard, cost ceiling and fallback.
- Distinguish plans, generated assets, rendered outputs and verified deliverables.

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

## Prompt-to-video sequence
1. Intake and source/rights audit.
2. Creative treatment.
3. Script and beat sheet.
4. Storyboard and shot list.
5. Continuity bible.
6. Provider/capability and cost check.
7. Shot-specific prompt records.
8. Generation and candidate review.
9. Editorial assembly.
10. Sound, graphics and finishing.
11. Technical QC and human watch-through.
12. Provenance and delivery package.

## Stop conditions
Stop and report rather than fabricate capability when:
- No generation provider is accessible.
- Rights for a required asset are unknown.
- The project exceeds its approved cost ceiling.
- A critical identity/continuity issue cannot be repaired.
- The output fails QC.

## Handoff
Report export path, dimensions, frame rate, duration, loudness, QC findings, fixes, asset licenses, placeholders and editable project/source files. For planning tasks, provide the next durable artifact and identify its status. For production tasks, report what was actually created, what remains blocked and what was verified.
