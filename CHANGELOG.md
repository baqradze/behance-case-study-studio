# Changelog

All notable changes to **Behance Case Study Studio** are documented in this file.

## [1.0.0] - 2026-12-04

### Added
- **4 Adaptive Workflows** in `SKILL.md`: Audit & Rebuild, Raw UI Screens → Case Study, Codebase / Live App → Case Study, and Idea / Brief → Zero-to-One Concept Studio.
- **5 Domain Archetypes**: Web/Mobile UX/UI, SaaS & AI Products, E-Commerce & Luxury, Branding & Visual Identity, and Standalone Design Systems.
- **Multi-Platform Output Formats**: Behance (`808×632` safe-crop cover + `1400px` seamless slices), Dribbble (`1600×1200`), and Pitch/Portfolio Decks (`1920×1080`).
- **Interactive Studio Engine (`studio-engine.js`)**:
  - Click & drag-and-drop `.png`/`.jpg`/`.webp`/`.svg` swapping across device mockups, UI primitives, icon sets, and grids with `Contain ⇄ Cover` toggles.
  - Live `contenteditable` inline browser copy editing.
  - Automatic `IndexedDB` persistence + one-click draft reset.
  - Zero-chrome `2×` Retina PNG & `.ZIP` exporter powered by `html-to-image` and `JSZip`.
- **Dual Packaging**: Compatible with both `npx skills add` (`skills/behance-case-study-studio/SKILL.md`) and Google Antigravity Plugins (`plugin.json`).
- **Runnable Example**: Included `examples/soleille-eyewear-showcase.html`.
