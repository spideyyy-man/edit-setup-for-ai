# Delivery Profiles

Profiles are defaults, not universal platform guarantees. Confirm current platform specifications at delivery time.

| Profile | Typical frame | Common aspect | Video target | Audio target | Notes |
|---|---|---|---|---|---|
| Master archive | project-native | native | high-quality mezzanine, intraframe where practical | PCM or high-quality AAC | Preserve full quality and editable source |
| Web / YouTube SDR | 1920×1080 or higher | 16:9 | H.264 High, yuv420p, Rec.709 | AAC-LC, 48 kHz | Verify platform's current recommendations |
| Vertical social | 1080×1920 | 9:16 | H.264, yuv420p, Rec.709 | AAC-LC, 48 kHz | Protect UI safe zones; make separate captions |
| Square social | 1080×1080 | 1:1 | H.264, yuv420p, Rec.709 | AAC-LC, 48 kHz | Recompose, do not blindly crop |
| Audio-only | n/a | n/a | none | WAV master and/or AAC/MP3 delivery | Preserve metadata and cover art if requested |

## Required delivery manifest
Project ID, sequence revision, output path, checksum, dimensions, aspect ratio, frame rate, duration, codec, pixel format, colour metadata, audio codec/sample rate/channels, loudness measurements if measured, caption files, thumbnail, rights status, QC status and approval record.

## Export policy
- Render a high-quality master first when practical.
- Derive distribution versions from the master, not repeatedly from lossy exports.
- Reframe each aspect ratio intentionally; inspect crop and safe zones.
- Use explicit encoding settings and metadata.
- Render to a temporary path, validate, then publish.
- Keep render logs and checksums.
