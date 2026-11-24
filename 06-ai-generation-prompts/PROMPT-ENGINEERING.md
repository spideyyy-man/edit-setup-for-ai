# Prompt Engineering for Video, Animation & Audio

A prompt is a production specification, not a pile of adjectives.

## Universal structure
1. Intent: what the shot/asset must communicate.
2. Subject: identity, appearance, material and invariant attributes.
3. Scene: location, environment, time, background and atmosphere.
4. Composition: framing, perspective, focal hierarchy and negative space.
5. Camera: lens character, camera position and movement.
6. Action: ordered, physically plausible movement over time.
7. Lighting: source, direction, softness, contrast, colour and reflections.
8. Art direction: visual language, references translated into abstract properties.
9. Temporal plan: opening state, action progression, ending state.
10. Constraints: continuity, anatomy, physics, text/logo fidelity, no unwanted cuts.
11. Delivery: duration, aspect ratio, resolution and frame rate.

## Video prompt extensions
Describe subject motion separately from camera motion. Use a clear start state, one principal action, secondary motion and a controlled end state. Avoid asking for multiple unrelated events in a short clip.

## Audio prompt extensions
Specify source, material, action, acoustic environment, distance, perspective, duration, envelope, frequency character, texture and whether the sound is tonal or non-musical. State whether music is prohibited when requesting isolated SFX.

## Prompt versioning
Store prompts as files with IDs and metadata. Record provider/model/version, generation parameters, references, output, date, cost, result score and lessons. Keep failed prompts when they reveal a reproducible failure mode.
