# Runtime Capability Baseline

**Observed:** 2026-11-24 on HYATT-ADMIN (Windows 11). This is a point-in-time PATH/version check, not proof of provider entitlement or production fitness.

| Capability/tool | Observation | Status | Boundary |
|---|---|---|---|
| Node.js | v22.12.0 detected | <verified> | Runtime present; project-specific compatibility still matters |
| npm | 10.9.0 detected | <verified> | Package manager present |
| Python | 3.13.7 detected | <verified> | Runtime present; Python packages are separate |
| FFmpeg | 9.0.2 full build detected | <verified> | Encoder/filter support must be queried per task |
| FFprobe | 9.0.2 detected | <verified> | Media probing available |
| Claude Code CLI | 2.1.330 detected | <verified> | CLI presence does not prove authentication or user availability |
| Git | 2.51.2.windows.1 detected | <verified> | Git available |
| Ollama | 0.40.17 detected | <verified> | Installed CLI does not prove server/model availability |
| Piper TTS / local Whisper | Local app test paths passed in EDIT2 suite on 2026-11-24 | <verified> | App-level tests passed; model/voice quality still needs human review |
| Blender | Not found on PATH | <unknown> | May exist outside PATH; do not mark absent globally |
| HyperFrames | Local workspace references exist | <available-unverified> | Confirm project dependency and current CLI before use |
| Remotion | Framework documented | <available-unverified> | Runtime/dependency must be checked in target project |
| ManimCE | Framework documented | <available-unverified> | Python package/environment not verified |
| Three.js | Used/documented in EDIT2 | <available-unverified> | Inspect current app dependencies and runtime |
| Generative video/image/audio providers | Provider families catalogued | <unknown> | Check credentials, account entitlement, region, pricing and terms per job |

## Verification rules
- Refresh this file when tool version, authentication, project environment or hardware changes.
- A PATH check does not establish licensing, model weights, provider quota, authentication or production quality.
- Never store secrets, API keys, cookies or account tokens in this repository.
- Before large work, check free disk, RAM, runtime versions, encoder support and project-specific dependencies.
- Mark a capability verified only with command output or a reproducible test and record the evidence path.
