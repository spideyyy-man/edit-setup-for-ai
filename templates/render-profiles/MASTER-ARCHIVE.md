# Master Archive Render Profile

## Intent
Preserve the highest practical quality and future editability.

## Video
- Keep the native sequence resolution and frame rate.
- Prefer a high-quality intraframe mezzanine codec available in the current FFmpeg build and supported by the target workflow.
- Preserve alpha where required and supported.
- Record colour primaries, transfer, matrix, range, bit depth and chroma subsampling.
- Avoid repeated lossy transcodes.

## Audio
- Prefer PCM WAV at project sample rate and appropriate bit depth for masters/stems.
- Preserve discrete stems and channel layout when requested.

## Package
Editable project, linked media manifest, original/proxy relink data, fonts/licences where permitted, prompts, edit decisions, captions, audio stems, render settings, QC report, rights/provenance and checksums.
