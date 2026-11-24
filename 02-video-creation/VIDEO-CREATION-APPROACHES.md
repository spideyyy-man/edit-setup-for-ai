# Video Creation Approaches

Research basis: local OpenMontage repository documentation and pipeline manifests, checked 2026-11-24. This is a synthesis of approaches, not a claim that every provider or pipeline is currently operational.

## Choose the approach from the source material

| Approach | Starting input | Core method | Best use |
|---|---|---|---|
| Footage-first edit | Existing video/audio | Ingest, analyse, select, structure, edit, finish | Interviews, events, tutorials, brand footage |
| Reference-led recreation | Reference video or URL | Analyse pacing, framing, hook, scene grammar; create a distinct treatment | Learning a style without copying content |
| Real-footage documentary | Topic + research | Search licensed/open archives and stock, retrieve actual motion footage, construct an editorial argument | Documentary, atmosphere, history, social commentary |
| AI cinematic multi-shot | Concept + script | Generate planned motion shots with continuity locks, then edit them into a coherent sequence | Ads, trailers, cinematic storytelling |
| Product image-to-video | Approved product stills | Lock product identity with reference frames; generate controlled motion; design transitions and sound | Product films, ecommerce, launches |
| Animation-first | Topic + visual thesis | Research → select animation mode → script → animatic → build scenes → render | Explainers, education, diagrams, kinetic type |
| Procedural 2D motion graphics | Copy/data/assets | Build typography, charts, UI, transitions and scene timing in code | SaaS, data stories, brand systems |
| 3D world / object animation | World brief or 3D assets | Blockout → asset acquisition/modeling → materials/light → camera choreography → render | Immersive product films, worlds, technical showcases |
| Screen-demo / tutorial | App or screen recording | Plan tasks, capture cleanly, zoom/highlight, annotate, narrate, caption | Software demos, education, onboarding |
| Talking-head / presenter | Presenter footage or avatar | Dialogue-led edit, punch-ins, inserts, captions, audio cleanup | Education, commentary, explainers |
| Clip factory / podcast repurpose | Long recording | Transcribe, identify standalone moments, rank, reframe, package into multiple shorts | Creator content and podcast distribution |
| Hybrid composition | Source footage plus graphics/generated support | Preserve source as anchor; add justified inserts, overlays and visual explanations | Interviews, product demos, reports |

## Production mode selection

1. **Use real footage** when truth, documentary credibility, human performance or physical detail matters.
2. **Use generated video** when the shot is difficult to source, stylised, fantastical or needs bespoke camera/action.
3. **Use stills plus motion design** when the story is mostly conceptual, brand-led or data-led and generated video adds little.
4. **Use procedural animation** when timing, typography, diagrams, charts or repeatability must be exact.
5. **Use 3D** when camera movement, spatial relationships, object interaction, materials or lighting are central.
6. **Use hybrid** when no single medium can carry the whole story.

Never call a still-image slideshow a live-action video. Label generated, stock, archival, synthetic and original footage accurately.

## Distinct editorial approaches

- **Continuity edit:** preserve spatial, temporal and action continuity; hide cuts through matching movement and eyelines.
- **Montage:** create meaning through juxtaposition, rhythm, contrast and accumulation.
- **Music-driven / rhythmic:** cuts, motion and transitions are motivated by musical structure, not arbitrary beat snapping.
- **Dialogue-led / performance-led:** preserve meaning, emphasis, breath and emotional timing; visuals support the speaker.
- **Essay / documentary:** build a defensible argument with evidence, archival material, narration and intentional juxtaposition.
- **Product / sensory:** make material, scale, texture, mechanism and use legible; camera and sound sell tactility.
- **Kinetic typography:** type is the main visual actor; hierarchy and reading time outrank decorative motion.
- **Data / diagram-led:** reveal one relationship at a time; visual encoding must remain accurate and readable.
- **Atmospheric / poetic:** use duration, texture, soundscape and visual association; avoid explaining every image.
- **Social-native short form:** front-load the premise, maintain visual progression, use captions and re-hook moments without manufacturing false urgency.

## Reference-video analysis protocol

Extract, do not imitate blindly:
- Hook type and time-to-payoff.
- Beat map and average shot duration.
- Shot scale, camera movement, composition and transitions.
- Typography hierarchy, density and screen-time.
- Sound layers, silence, transient hits, music dynamics and voice treatment.
- Colour, contrast, texture and visual motif.
- Emotional arc and information density.

Then produce 2–3 differentiated treatments that change the subject, message, visual language or structure. Do not reproduce protected footage, scripts, logos, characters or distinctive sequences.

## Pre-production decision gates

Before expensive generation:
1. Define objective, audience, platform, duration and single takeaway.
2. Audit available source media and rights.
3. Choose anchor medium and production mode.
4. Build beat sheet and storyboard.
5. Test one representative hero shot/scene.
6. Estimate cost, time, compute, storage and fallback.
7. Obtain approval before batch generation.

## Source notes

- Local source: `D:\spideyy\OpenMontage\PROJECT_CONTEXT.md`, `pipeline_defs\*.yaml`, `skills\INDEX.md`, checked 2026-11-24.
- OpenMontage is AGPL-3.0. This document is an independently written synthesis; do not copy its source code or individual skill files into this repository without a separate license/provenance review.
