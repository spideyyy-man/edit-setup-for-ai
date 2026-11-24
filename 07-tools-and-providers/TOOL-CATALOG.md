# Tool and Provider Catalog

Catalog tools by capability, not popularity. This is a discovery map; use RUNTIME-CAPABILITY-BASELINE.md for the dated local snapshot and live-check every provider before use.

## Local media and engineering
| Tool | Capability | Current evidence boundary |
|---|---|---|
| FFmpeg / FFprobe | Probe, trim, filters, audio, encoding, QC | CLI detected 2026-11-24; check encoders/filters per job |
| HyperFrames + GSAP | HTML/CSS/SVG timeline motion graphics | Local workspace references; project runtime must be checked |
| Remotion | React-driven video compositions | Documented; install/version/runtime must be checked |
| Blender | 3D modeling, animation, simulation, rendering | Not found on PATH at baseline; may exist elsewhere |
| Three.js | Procedural/WebGL scenes and renderable motion | Documented/used in EDIT2; inspect active dependencies |
| ManimCE | Mathematical/scientific animation | Documented; Python environment not verified |
| WhisperX / faster-whisper | Transcription and word timestamps | Local project docs mention; check venv/model/runtime |
| Piper TTS | Local narration | Local project assets/docs mention; check executable/model |
| VoiceStudio | Voice/audio workspace | Local workspace reference; runtime/connection unverified |
| Claude Code | Agentic planning and implementation | CLI detected; auth/availability must be checked by user |
| Ollama | Local model runtime | CLI detected; daemon and model inventory not checked |

## Generative provider families
Video: Veo, Kling, MiniMax, Seedance, Runway, Wan, Hunyuan, LTX and CogVideo families.
Image: FLUX, Recraft, Imagen and GPT Image families.
Speech: Google TTS, ElevenLabs, OpenAI TTS, Azure Speech and Piper.
Music/SFX: Suno, ElevenLabs and licensed libraries.
Stock/archive: Pexels, Pixabay, Archive.org, NASA, Wikimedia Commons, Jamendo and Unsplash.

Names above are research leads, not claims of current access, pricing, commercial rights or availability. Provider pricing, models, regions, rate limits, data handling and terms change frequently.

## Capability record fields
For each usable runtime record: capability ID, tool/provider, execution mode, status, version, supported inputs/outputs, license/terms, cost model, limits, data handling, hardware requirements, failure modes, fallbacks, evidence and last-verified timestamp.

Use capability-record.schema.json. Suggested statuses: verified, available-unverified, configured-blocked, not-installed, not-entitled, deprecated, unknown.
