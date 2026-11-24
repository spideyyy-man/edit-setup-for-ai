# Import & Upstream Policy

## Import decision
- **Curated copy:** only when license permits and local reuse materially improves agent execution.
- **Reference-only:** link to upstream and write an original summary or adapter when copying is restricted or unnecessary.
- **Vendored dependency:** preserve upstream license/notices, exact version/commit and update process.
- **Adapter:** integrate through a stable interface without copying upstream implementation.
- **Reject:** unsafe, abandoned, unlicensed, redundant or low-quality material.

## License handling
1. Inspect LICENSE, NOTICE, package metadata and asset-specific terms.
2. Record exact license and source revision.
3. Preserve copyright and attribution notices.
4. Do not merge incompatible licenses.
5. Do not place API keys, cookies, private media or account data in Git.
6. For unknown licenses, retain a link and original analysis only; do not copy code/assets.

## Avoiding duplication
Maintain one canonical copy of each shared capability. EDIT and EDIT2 consume shared docs or adapters; they do not fork the same skill content independently. Use symlinks or generated bundles only when supported and tested.

## Updates
Track upstream changes, compare versions, review breaking changes and update the source record. Never overwrite local adaptations silently.
