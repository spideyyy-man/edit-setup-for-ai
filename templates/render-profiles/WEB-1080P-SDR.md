# Web 1080p SDR Render Profile

## Intent
General-purpose landscape web delivery. Confirm platform requirements at export time.

## Video
- Canvas: 1920×1080, 16:9.
- Frame rate: match approved sequence; do not silently convert.
- Codec: H.264/AVC High Profile.
- Pixel format: yuv420p for broad compatibility.
- Colour: Rec.709 SDR with explicit primaries/transfer/matrix/range.
- Rate control: quality-based CRF or approved target bitrate; inspect file size and visual quality.
- Fast-start metadata for progressive web playback when supported.

## Audio
- AAC-LC, 48 kHz, stereo unless brief requires another layout.
- Set loudness/true-peak targets from the platform/project specification; measure final encode.

## Validation
Probe streams, decode entire file, compare duration/frame rate/dimensions, inspect first/middle/end frames, review captions and safe areas, measure audio, compute checksum.
