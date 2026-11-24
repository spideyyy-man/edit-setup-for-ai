# OpenMontage Skill Map — Upstream Inventory

Source: D:\spideyy\OpenMontage\skills\INDEX.md and .agents/skills. Upstream README identifies AGPL-3.0. This is an index/reference map, not a copied implementation. Review the exact upstream license and provenance before vendoring any files.

## Layer 2 — Core skills
- FFmpeg; Remotion; HyperFrames; WhisperX; Azure STT; Azure TTS; Subtitle Sync; Color Grading.

## Layer 2 — Creative skills
- Video Editing; Enhancement Strategy; Data Visualization; Video Stitching; Video Generation Prompting.
- Provider prompt specialisations: Seedance, Grok, Sora, Veo, LTX, HunyuanVideo.
- Storytelling; Sound Design; Typography; ManimCE.
- Image Generation; Image Provider Selection; 3D World Generation; B-roll Planning; Stock Sourcing.
- Scene Detection; Diagram Generation; Music Generation; Background Removal; Upscaling; Face Restoration; Lip Sync; Talking Head Generation; Video Understanding.

## Layer 2 — Format and pipeline playbooks
- Short-form; Long-form; Screen Recording; Animation; 3D World Generation; Character Animation; Cinematic.
- Explainer; Talking Head; Screen Demo; Clip Factory; Podcast Repurpose; Cinematic; Animation; Hybrid; Avatar Spokesperson; Localization Dub; Documentary Montage.

## Layer 2 — Meta skills
- Onboarding; Reviewer; Checkpoint Protocol; Skill Creator; Animation Runtime Selector; Taste Direction; Bespoke Composition / Atelier; Video Reference Analyst; Voice Performance Director.

## Layer 3 — Skill families listed by upstream index
- Composition: Remotion best practices, Remotion, HyperFrames router/core/creative/media/animation/CLI/registry, media-use, motion-graphics, music-to-video, Remotion-to-HyperFrames, website-to-video.
- Processing: FFmpeg, video-toolkit.
- Audio: text-to-speech, speech-to-text, Azure speech-to-text, music, sound-effects, ElevenLabs, Fish Audio TTS.
- Image: FLUX best practices, BFL API, Grok media.
- Math animation: ManimCE best practices, ManimGL best practices, Manim composer.
- 3D: Three.js world generation, animation, fundamentals, geometry, interaction, lighting, loaders, materials, postprocessing, shaders and textures.
- Diagrams/data: Beautiful Mermaid, D3 visualisation.
- Motion: Framer Motion, Lottie Bodymovin.
- Web/design support: Tailwind design system, web design guidelines, Vercel React best practices, Vercel composition patterns.
- AI video: HeyGen, avatar-video, create-video, faceswap, AI-video-gen, video-download, video-edit, video-translate, video-understand, visual-style.
- Kling: official API skill for video, image, TTS, avatar and lip sync.
- Premium video prompting: Seedance 2.0 and Seedance 2.5.
- Infrastructure: ACE-Step, LTX-2, Playwright recording.

## Upstream pipeline architecture worth studying
The upstream skill index documents a three-layer model:
1. Tool registry: actual capability, provider, status, dependencies and cost.
2. Project-specific skills: how pipelines use tools and apply quality standards.
3. Technology skills: generic API and implementation knowledge loaded on demand.

Selectors should discover providers dynamically. Do not hardcode model/provider inventories in agent instructions when a runtime registry can answer capability and availability.

## Audit status
- Inventory captured from the upstream skill index.
- Individual files, upstream commits and per-skill licenses still need audit.
- Do not claim every Layer 3 skill is installed in the user's global Claude environment merely because it appears in OpenMontage's project-local skill index.
