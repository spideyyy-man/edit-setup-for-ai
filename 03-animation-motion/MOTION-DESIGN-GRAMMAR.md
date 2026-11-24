# Motion Design Grammar

## Motion must have a job

Every movement should serve at least one purpose:
- Attention: direct the eye to the next important element.
- State change: show that something has changed.
- Causality: show what caused an outcome.
- Spatial understanding: explain position, scale, depth or relation.
- Temporal continuity: connect two states or scenes.
- Emotion: establish weight, energy, tension, calm or delight.

If movement has no purpose, remove it.

## Core motion principles

| Principle | Use |
|---|---|
| Anticipation | Prepare the viewer for an important action |
| Primary action | The main movement carrying meaning |
| Follow-through | Secondary parts continue after the main action |
| Overshoot | Add controlled energy to an arrival |
| Settle | Give the eye a stable reading state |
| Stagger | Reveal related elements in sequence |
| Overlap | Avoid mechanical simultaneous starts/stops |
| Hold | Protect reading time and let meaning land |
| Match motion | Connect scenes through direction or speed |
| Contrast | Use stillness to make important motion meaningful |

## Easing

- Linear: constant speed; use for mechanical motion, clocks and deliberate camera travel.
- Ease-out: fast start, soft arrival; useful for entrances.
- Ease-in: gradual start, accelerating exit; useful for exits.
- Ease-in-out: controlled acceleration and deceleration; useful for state transitions.
- Spring/elastic: expressive and playful; use sparingly and keep amplitude controlled.
- Custom cubic Bézier: use when the desired character cannot be expressed by a standard curve.

Do not apply spring easing to every object. Match easing to mass, material, purpose and emotional tone.

## Timing hierarchy

Define timing tokens per project rather than using arbitrary delays:
- Micro response: immediate UI feedback.
- Element entrance: short and legible.
- Supporting stagger: small offset after primary movement.
- Scene transition: enough time to communicate spatial or narrative change.
- Hero reveal: longer, deliberate motion with a clear settle.
- Hold: minimum time required to read and understand.

The project defines actual frame counts. Example values are not universal constants.

## Typography motion

- Establish hierarchy before animation.
- Preserve reading order.
- Avoid moving multiple text blocks in opposing directions without reason.
- Animate line/word/character only when it supports emphasis or rhythm.
- Protect enough screen time to read.
- Do not sacrifice contrast or legibility for effects.

## Camera motion

Choose one dominant camera movement per shot unless the choreography specifically requires a compound move. Specify start, path, end and focal target. Camera movement must reveal, follow, orbit, establish or create emotional pressure.

## Transitions

A transition should be motivated by:
- spatial continuity,
- shape or colour match,
- movement direction,
- narrative change,
- temporal passage,
- deliberate rhythmic punctuation.

Avoid transition packs that make every cut look identical.

## Motion review questions

1. What should the viewer look at first?
2. What changed?
3. Why did it move?
4. Did the movement make the idea clearer?
5. Was there enough time to read?
6. Did the animation settle cleanly?
7. Would stillness communicate better?
