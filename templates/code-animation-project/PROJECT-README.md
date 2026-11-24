# Code-Driven Animation Project Template

Copy this folder for each animation project.

## Project identity
- Project ID: [stable-id]
- Title: [title]
- Status: draft
- Runtime: [HyperFrames / Remotion / ManimCE / Three.js / Blender / hybrid]
- Visual thesis: [one sentence]
- Delivery canvas: [width x height]
- Frame rate: [fps]
- Duration: [seconds or frames]

## Required artifacts
- brief.json
- visual-system.md
- beat-sheet.md
- storyboard.md
- animatic-notes.md
- animation-project.json
- scenes/
- assets/asset-manifest.json
- render/render-report.json
- qc/qc-report.json

## Approval gates
- [ ] Visual thesis approved
- [ ] Static style frame approved
- [ ] Storyboard approved
- [ ] Animatic timing approved
- [ ] Runtime and render budget approved
- [ ] Motion system approved
- [ ] Preview render reviewed
- [ ] Final render reviewed
- [ ] Technical QC passed
- [ ] Source project and provenance packaged

## Engineering notes
- Use stable IDs for scenes and elements.
- Use one canonical frame-based timebase.
- Derive all animation from absolute frame/time.
- Keep source assets immutable.
- Record fonts, packages, versions and external dependencies.
- Do not store secrets in project files.
