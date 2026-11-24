# Video Quality Control Standards

A successful render process is not proof of a valid deliverable. QC combines deterministic checks and human review; keep their results distinct.

## 1. Technical QC
- Full file decodes; expected streams are present.
- Duration, dimensions, aspect ratio, frame rate/timebase, pixel format and colour metadata match the declared profile.
- No unintended black/frozen frames, decode errors, missing media, dropped audio or sync drift.
- No clipping; loudness and true peak meet the selected delivery target.
- Captions are present when required, correctly timed and safe.
- File opens on target devices/platforms.

## 2. Visual QC
- Hook communicates quickly; story is understandable without production notes.
- No accidental jump cuts, continuity errors, bad crops or identity drift.
- Motion has intentional timing and consistent easing.
- Typography is legible at phone size and held long enough to read.
- Product/logo/brand details remain accurate.
- No obvious generation artifacts, flicker, broken physics or unstable edges in hero shots.

## 3. Audio QC
- Dialogue intelligible and consistent.
- Music does not mask speech.
- SFX synchronised and proportionate.
- Ambience continuous where needed.
- No clicks, pops, abrupt tails, clipping or sudden loudness jumps.
- Listen on headphones, speakers and phone.

## 4. Rights, facts and accessibility
- Every external asset has provenance and permitted use.
- Factual claims, names and product details are checked.
- Captions/transcripts reviewed.
- Flashing/strobe, contrast and accessibility concerns assessed.
- Correct versions, aspect ratios, thumbnails, captions and project files included.

## 5. Severity
- **Blocker:** corrupt file, wrong deliverable, missing critical media, rights violation, factual/identity error, severe audio/video failure.
- **Major:** visible continuity defect, unreadable essential text, broken captions, loudness/sync issue.
- **Minor:** cosmetic defect not changing comprehension or brand integrity.
- **Note:** preference or polish suggestion.

## 6. Evidence
Store ffprobe output, decode log, QC measurements, sampled frame contact sheet, audio meter report, reviewer checklist, export checksum and final approval. Mark checks as pass/fail/not-applicable/not-measured; never fabricate metrics.
