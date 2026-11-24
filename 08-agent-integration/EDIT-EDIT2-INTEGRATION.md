# EDIT & EDIT2 Integration Contract

## Product boundaries
- EDIT remains the normal editing agent.
- EDIT2 remains the AI editing agent and automated video production application.
- This master repository is shared domain knowledge, workflows, prompts, schemas and quality standards. It must not absorb either application's runtime code by default.

## EDIT2 known architecture
React 18 + Vite + Tailwind web client; Fastify 5 + TypeScript server; PGlite/Postgres; shared Zod timeline and API schemas; FFmpeg render/processing; local Claude Code CLI for AI reasoning. Manual editing and AI Production share timeline and render paths.

## EDIT2 verified/known capabilities from project docs
Media ingest, resumable uploads, metadata/proxy/waveform, analysis, audio sync, rough cut, B-roll ranking, motion graphics, captions, mixer/EQ/denoise/ducking, multitrack timeline, undo/redo, preview, QC, MP4 export and AI Production scenarios. Some provider features remain blocked or partial; consult live project status before relying on them.

## AI Production scenarios
- Video + clean audio.
- Audio only.
- Video only.
- Idea only.

The pipeline is approval-driven and should preserve provenance, decisions, revisions and honest capability status.

## Integration rules
1. Agents load only the relevant workflow and skills for the task.
2. Repository standards are authoritative for craft and QC; application code remains authoritative for actual implementation.
3. Do not duplicate large skill text into prompts. Link to the relevant files and load on demand.
4. Any capability claimed by an agent must match current runtime/provider status.
5. Keep shared schemas versioned and backwards-compatible where possible.
6. A generated output must remain editable and traceable to source assets, prompts and decisions.
