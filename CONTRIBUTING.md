# Contributing to Behance Case Study Studio

Contributions from product designers, brand directors, and creative frontend engineers are welcome!

## High-Impact Ways to Contribute

1. **New Domain Archetypes (`skills/behance-case-study-studio/references/narrative-archetypes.md`)**
   - Add specialized 8-slice blueprints for domains like **Web3 / Fintech**, **Mobile Gaming / Spatial UI (visionOS)**, **Hardware / Industrial Design**, or **Motion & 3D Direction**.
2. **Studio Engine Enhancements (`skills/behance-case-study-studio/resources/studio-engine.js`)**
   - Keep the engine **100% vanilla JavaScript** with zero build steps so every generated `.html` file runs locally by double-clicking in any browser.
   - Ensure any new interactive toolbar buttons or overlays are filtered out inside `captureNodeBlob()` and hidden under `body.is-exporting` so exported Retina PNGs remain spotless.
3. **Showcase Examples (`examples/`)**
   - Contributed `.html` examples must contain **zero** external broken image URLs, zero copyrighted third-party raster photos, and pass `node --check` on embedded scripts.

## Local Validation Checklist

Before opening a Pull Request:
- Verify `SKILL.md` YAML frontmatter (`name` and `description`) remains valid and concise.
- Run `node --check skills/behance-case-study-studio/resources/studio-engine.js`.
- Open your example `.html` in Chrome and test:
  1. Drag-and-drop `.png` and `.svg` swapping (`Contain ⇄ Cover`),
  2. `Toggle Text Edit` + browser reload (`IndexedDB` restore),
  3. `Download All Slices (.ZIP)` at `2×` Retina (`2800px` slice width).
