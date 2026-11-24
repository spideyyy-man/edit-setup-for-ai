# Scene Mixing and Compositing

## Composition model
A shot is an editorial interval; its visual result may stack independent layers. A useful conceptual order is background plate, depth/atmosphere, primary subject, 3D objects/shadows, masks/keys/roto, graphics/typography, foreground accents, global finishing. This is logical guidance, not a universal track-order mandate.

## Integration checks
| Dimension | Verify |
|---|---|
| Geometry | Scale, perspective, horizon and contact points |
| Camera | Parallax, lens distortion, camera motion and motion blur |
| Light | Key direction, softness, colour temperature and shadows |
| Colour | Exposure, white balance, contrast, gamut and transfer |
| Texture | Grain, sharpness, noise and compression |
| Depth | Occlusion, focus and atmospheric perspective |
| Motion | Acceleration, easing, cadence and shutter feel |
| Typography | Spelling, legibility, brand safety and safe areas |
| Alpha | Edge quality and premultiplication interpretation |

## Matte and alpha
Prefer clean alpha renders for graphics/3D when supported. Otherwise use a documented matte/key/roto workflow. Inspect edges on light and dark backgrounds for halos, spill, chatter and holes. Record straight vs premultiplied alpha.

## Camera conventions
Declare camera orientation, focal length/FOV assumptions, framing, origin and scale units for 3D assets. Match the 3D camera to the plate before adding detail.

## Render strategy
Preview at reduced quality; render isolated passes when useful; use deterministic frame ranges and explicit frame rate; preserve alpha/high-quality intermediates when required; render final composite after approval. Keep source scene files and render logs with the asset.

## Engine boundaries
- HyperFrames/GSAP: HTML/SVG/CSS layers and timeline motion.
- Remotion: React/data-driven compositions.
- ManimCE: mathematical and technical scenes.
- Three.js: browser-native procedural 3D.
- Blender: full 3D assets, simulations, lighting and offline passes.
- FFmpeg: ingest/proxy/transcode, assembly, filters and encoding.
- EDIT2: orchestration, media library, timeline state, jobs, approvals and UX.

No framework owns the whole production because it can render one layer. EDIT2 coordinates; specialized engines remain replaceable workers.

## Failure patterns
Distorted generated text/logos → clean graphic overlay. Product geometry drift → controlled product asset/plate. Floating object → repair contact shadow, occlusion and camera match. Mismatched motion → retime or regenerate the offending layer. Inconsistent grade → normalize source transforms before creative grade. Halos → revisit matte/spill/premultiplication. Render mismatch → inspect encoded frames and codec/colour metadata.
