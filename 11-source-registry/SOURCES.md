# Source Registry — Initial Audit

This registry distinguishes source projects from reusable knowledge. Do not import code, assets or complete skills until license and provenance checks are complete.

| Source | Local path / URL | What it contributes | Status / constraints |
|---|---|---|---|
| OpenMontage | D:\spideyy\OpenMontage / https://github.com/calesthio/OpenMontage | Agentic video production, tool registry, pipelines, prompts, skills, Backlot, providers | AGPL-3.0 stated in README. Upstream project; inspect obligations before copying/modifying code. |
| EDIT2 | D:\spideyy\Automation and Agents\EDIT2 | Manual editor, AI production, timeline, FFmpeg, audio, captions, QC, provider adapters | User project; integrate by documented interfaces, not blind code duplication. |
| EDIT | D:\spideyy\Automation and Agents\EDIT | Normal editing agent/control workspace | Separate product; inspect decisions/inbox/outbox/status before integration. |
| Video and Motion | D:\spideyy\Video and Motion | Local production workspace, HyperFrames projects, VoiceStudio assets | Contains project outputs and media; classify before import. |
| video-and-motion skill | D:\spideyy\Video and Motion\.claude\skills\video-and-motion\SKILL.md | Brief-to-export procedure, storyboard, motion graphics, FFmpeg, sound/QC | Local skill; provenance is user workspace. |
| OpenMontage skill library | D:\spideyy\OpenMontage\skills | Core, creative, meta and pipeline-specific playbooks | 329-line index; many detailed skills. Audit each file and its license. |

## Named local projects/assets found
- Video and Motion\videos\botanica-launch: HyperFrames production with assets, compositions, renders and attribution report.
- Video and Motion\videos\hab-scroll-linkedin.mp4: rendered video asset.
- Video and Motion\voicestudio: WAV assets including hab_final_mix_check.wav.
- EDIT2\test-results: test media, screenshots and logs; do not import generated fixtures as production assets.
- EDIT2\apps and packages: application source; preserve application ownership and history.

## Additional named skills/tools to verify
OpenMontage, HyperFrames, Remotion, FFmpeg, GSAP, Blender, Three.js, WhisperX, faster-whisper, Piper TTS, VoiceStudio, Open Film, FreeVideo, anything2explainer, video-talkcraft, manimgx, huashu-motion, motion-video-kit, ffmpeg-skill.

## Required metadata for every source entry
Source ID, name, source type, canonical URL/path, owner, license, version/commit, retrieval date, capability tags, local status, import decision, modifications, dependencies, known limitations and verification evidence.
