# EDIT2 Capability Map — Baseline from Local Project Documentation

Source project: D:\spideyy\Automation and Agents\EDIT2. This is a documentation-derived baseline; re-run tests and inspect current code before making a live capability claim.

## Architecture
- Web: React 18, Vite, Tailwind, TanStack Query and Zustand.
- Server: Fastify 5, TypeScript.
- Data: PostgreSQL or local PGlite.
- Shared: canonical timeline model, edit operations, captions and Zod schemas.
- Media: FFmpeg/ffprobe; local Claude Code CLI for AI reasoning.
- Job execution: database-backed queue with retries, timeouts and recovery.

## Manual editor capabilities documented
Media ingest, content-based validation, resumable uploads, metadata, thumbnails, proxies, waveforms, scene/silence/black/frozen/loudness analysis, audio sync, rough cut, B-roll ranking, motion graphics, captions, multitrack timeline, trim/split/move/snap, undo/redo, audio mixer, ducking, EQ, denoise, preview, QC, export, history and team access.

## AI Production modes
1. Video + clean audio.
2. Audio only.
3. Video only.
4. Idea only.

Documented capabilities include an approval-driven persistent state machine, storyboard intelligence, local Three.js-rendered animated scenes, image/still fallbacks, captions, TTS adapter, stock sourcing, audio composition, render validation and bounded degradation.

## Known caveats in project docs
- Generative live-action video is not produced by the local Three.js scene renderer; use an external provider or real footage.
- Music/SFX generation is partial in the documented app; upload or licensed stock is used for some paths.
- Some provider features require credentials or explicit setup.
- Local animated scene rendering has hardware/memory constraints; bounded fallback paths are important.
- Deployment and real external storage/provider verification have separate gates.

## Historical verification evidence
Project documentation records extensive unit, real-media integration, security, upload, crash-recovery and browser E2E coverage. A prior project checkpoint reported 101/101 tests and four real MP4 scenarios. Treat this as historical evidence, not a substitute for rerunning the current branch's suite.

## Integration priorities
- Reuse EDIT2's actual editing/render engine rather than duplicating it here.
- Move stable craft knowledge and prompt schemas into this repository.
- Create versioned interfaces for storyboard, asset manifest, edit decision list, audio cue sheet and QC report.
- Preserve human approval gates and source attribution.
