# Operating Principles

## Mission
Create a reliable, high-quality video production knowledge system that can guide humans and agents from a brief to a finished, inspected, editable deliverable.

## Capability-first, not tool-first
Choose the production method from the brief, constraints, quality target, rights, budget, time and available hardware. Select a tool only after the capability is defined. Maintain alternatives, but do not install overlapping tools without a measured reason.

## Evidence labels
Use these labels in docs and catalogs:
- VERIFIED: tested in the intended environment with evidence and date.
- IMPLEMENTED: code or workflow exists, but not necessarily production-verified.
- AVAILABLE: provider/tool is known, entitlement or runtime not checked.
- BLOCKED: dependency, credential, hardware or access missing.
- EXPERIMENTAL: quality or reliability not yet established.
- DEPRECATED: do not use for new work; migration path required.

## Source integrity
Every imported skill, workflow, prompt, code sample, model adapter or reference must record its origin, license, version/commit, retrieval date and modifications. Respect upstream licenses and notices. If license is unknown, link and summarize; do not copy.

## Creative principles
- Story and audience comprehension outrank effects.
- Motion must communicate, guide attention or create emotion.
- Sound is part of the edit, not decoration added at the end.
- Use intentional rhythm, visual continuity and motivated transitions.
- Protect subject identity, product fidelity and scene continuity.
- Design for the actual delivery canvas and device.

## Engineering principles
- Non-destructive media handling.
- Deterministic and reproducible renders where possible.
- Explicit timeouts, retries, cancellation and failure states.
- Validate media by content, not filename or client claims.
- Secure file handling and isolated processing for untrusted media.
- Log provider, model, prompt version, asset provenance, cost and output.
- Fail honestly; never silently substitute a materially different output.

## Change control
Document why a workflow/tool was added, what it replaces, its dependencies, risks and rollback path. Review overlapping capabilities before adding another tool.
