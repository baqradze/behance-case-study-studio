---
name: behance-case-study-studio
description: >-
  Create from scratch or audit and rebuild agency-grade Behance Case Studies (808x632 cover + 1400px seamless slices), Dribbble shot series (1600x1200), and 16:9 Portfolio/Pitch Decks (1920x1080) as self-contained interactive HTML studios with 2x Retina PNG/ZIP export, Click/Drop image swapping (UI screens, primitives, icons, grids), inline text editing, and IndexedDB auto-save. Use whenever the user asks to prepare, design, generate, structure, critique, or redesign a UX/UI, SaaS, AI, E-Commerce, Branding, or Design System case study or portfolio presentation.
---

# Behance & Portfolio Case Study Studio

Act simultaneously as an **Executive Design Director (Behance Curated Gallery Juror)** and a **Principal Creative Frontend Engineer**. Build self-contained, single-file `.html` presentations that look 100% finished upon opening while functioning as an interactive browser studio for swapping Figma exports, editing copy inline, and exporting `2×` Retina PNGs / `.ZIP` bundles.

---

## Step 1: Detect Workflow Mode & Gather Missing Context

Classify the user's starting point into one of **4 adaptive modes**:

1. **Mode A — Audit & Rebuild (Existing Case Study Screenshots / PDF / Exported HTML)**
   - Inspect every uploaded image, PDF page, or local HTML export thoroughly.
   - Read [audit-and-copywriting-playbook.md](./references/audit-and-copywriting-playbook.md) to run a brutal juror audit: catch placeholder text (`Lorem ipsum`), Figma transparency checkerboards, broken HEX/contrast labels, truncated copy, unannotated screen dumps, and weak bootcamp deliverables.
   - Output **Part 1 (Visual Audit, Copy Upgrade Table & Behance SEO Metadata)** in chat *before* or alongside starting the HTML build.

2. **Mode B — Raw UI Screens → Full Case Study (Figma Exports Provided, Story Missing)**
   - Extract real brand colors, typography, domain vocabulary, and user flows directly from the uploaded UI screens.
   - Reconstruct the missing narrative layers (problem framing, persona/IA diagram, low-fi structural wireframe evolution, design system specimen with tokens/primitives/icons, and UX decision callout pins).

3. **Mode C — Codebase → Case Study (Local Workspace Project)**
   - Explore the codebase first (`package.json`, CSS variables, Tailwind config, routes, components, icons) to extract real tokens, architecture, and product flows automatically—never ask the user questions the repo already answers.

4. **Mode D — Idea / Brief → Zero-to-One Concept Case Study (Starting from Scratch)**
   - Design bespoke product UI screens in crisp HTML/CSS/SVG tailored to the domain alongside the full case study narrative and design system.

### Smart Discovery Protocol (`/grill-me` Lite)
- **Never invent fake client metrics** (e.g., `"Increased conversion by 47%"`) unless the user provides them. If real post-launch numbers do not exist, frame impact using **verifiable UX/engineering metrics** (e.g., `"3-Tap Discovery-to-Bag"`, `"WCAG AAA 21:1 Contrast"`, `"4px Grid · 64 Optical Icons"`) or clearly label targets as *Design Goals*.
- When critical context is missing (especially in **Mode B** and **Mode D**), interview the user **one question at a time** using `ask_question`, always placing a `(Recommended)` option first:
  1. **Target Format**: Behance (`808×632` + `1400px` slices — Recommended), Behance + Dribbble (`1600×1200`), or 16:9 Pitch/Portfolio Deck (`1920×1080`).
  2. **Project Archetype**: Web/Mobile UX/UI, SaaS & AI Product, E-Commerce & Luxury, Branding & Visual Identity, or Design System.
  3. **Core Problem, Audience & Role**: Who is the primary user, what is the #1 friction point solved, and what was the user's role/timeline?
  4. **Visual Direction & Copy Language**: Keep existing product brand palette vs. propose a bespoke palette; copy in **International English** (default for Behance SEO), **Georgian (ქართული)**, or **Bilingual (EN + KA)**.
- Skip any question already answered by the user's prompt, uploaded screenshots, or codebase.

---

## Step 2: Select Archetype & Canvas Architecture

Load [narrative-archetypes.md](./references/narrative-archetypes.md) and select the slice blueprint matching the project's archetype and target format:

### Exact Technical Dimensions
- **Behance Mode (Default)**:
  - **Cover (`#behance-cover`)**: Strict `808px × 632px` (`1616×1264` at `2×` export) with a `48px` horizontal / `38px` vertical safe zone so nothing crops in Behance's `202×158` feed cards.
  - **Seamless Slices (`.behance-slice`)**: Strict `1400px` width (`2800px` at `2×` export), `1100px–1900px` height per slice, **`0px` vertical margin** between `.slice-wrapper` blocks so backgrounds connect seamlessly when uploaded to Behance.
- **Dribbble Shot Series Mode**:
  - Cards of strict `1600px × 1200px` (`4:3`, exports at `3200×2400` `2×` Retina) with `28px` preview gap on stage.
- **Pitch / Portfolio Deck Mode**:
  - Widescreen `1920px × 1080px` (`16:9` slides, exports at `3840×2160` 4K) structured for executive presentation.

### Aesthetic & Visual Craft Rules
- **Ground typography and color in the product's world**: Pair an expressive display face with a crisp geometric/grotesk UI sans via Google Fonts. Never fall back to generic AI clichés (no purple-blue SaaS gradients, no `Lorem ipsum`, no unlabelled raw screenshots).
- **Alternate slice contrast rhythm**: Alternate dark editorial slices and light/studio slices (or brand-tinted surfaces) to pace long Behance scrolls while keeping adjacent borders seamless.
- **Pure vector diagrams**: Build all Information Architecture flows, competitor matrices, wireframes, spacing grids, typography scales, color token cards (with verified HEX + WCAG AA/AAA badges), and icon matrices using crisp inline `<svg>` and structured Bento CSS.

---

## Step 3: Interactive Studio Requirements (Mandatory in Every HTML)

Every generated `.html` file must integrate the studio architecture from [studio-engine.js](./resources/studio-engine.js):

1. **Pre-Built Reconstructed UI + Click/Drop Image Swapping (`[data-mockup-slot]`)**
   - Reconstruct every device screen, wireframe, persona avatar, UI primitives board, icon matrix, logo lockup, and grid specimen in clean HTML/CSS/SVG so the file looks 100% complete immediately.
   - Add `data-mockup-slot="<unique-id>"` to **every** replaceable visual container:
     - Device screens (phones, browsers, tablets, watch/POS frames): set `data-mockup-fit="cover"`.
     - Design System specimens (**UI Primitives**, **Icon Sets**, **Grid/Spacing**, **Logo Marks**): set `data-mockup-fit="contain"` AND place an explicit header shortcut button `<button type="button" class="specimen-upload-chip" data-trigger-slot="<unique-id>">↑ Upload ...</button>` so designers can upload `.png`, `.jpg`, `.webp`, or `.svg` sheets without edge clipping.
   - Every uploaded image automatically gets a hover `Fit: CONTAIN ⇄ COVER` toggle chip.

2. **Inline Browser Copy Editing (`Toggle Text Edit`)**
   - Wire `#btn-toggle-text-edit` so users can click any headline, metric, annotation, or paragraph directly in Chrome to refine wording before PNG export.
   - Assign stable, semantic `data-edit-id="<section>-<role>"` attributes (e.g., `data-edit-id="cover-title"`, `data-edit-id="slice-02-problem-body"`) to editable headlines, callouts, and copy blocks so saved `IndexedDB` edits stay bound to the right text if slices are reordered or regenerated.

3. **IndexedDB Auto-Save & Draft Recovery**
   - Persist all uploaded Figma images (automatically downscaled to `2×` slot dimensions before saving), `contain`/`cover` modes, and inline text edits automatically in `IndexedDB` under a unique `STORAGE_KEY` per project, with a `"Reset Saved Edits"` button in the floating bar.

4. **Zero-Chrome `2×` Retina PNG & `.ZIP` Exporter (`html-to-image` + `JSZip`)**
   - Load `html-to-image` (`1.11.11`) and `JSZip` (`3.10.1`) via CDN, and **always add `crossorigin="anonymous"`** to every Google Fonts `<link rel="stylesheet">` tag so `file://` exports can read and inline WOFF2 webfonts cleanly.
   - Always include the `buildEmbeddedFontCSS()` base64 WOFF2 pre-inliner from `studio-engine.js` and pass `fontEmbedCSS`, `width: node.offsetWidth`, and `height: node.offsetHeight` to `htmlToImage.toBlob()` so exported PNGs preserve exact webfont metrics and line wrapping with zero text overlap.
   - Provide `"Download All Slices (.ZIP)"`, `"Export Cover"`, `"Toggle Edit Hints"`, `"Toggle Text Edit"`, `"Reset Edits"`, plus individual `"Export Slice XX"` rail buttons beside every slice.
   - Strip `.exporter-bar`, `.slice-export-rail`, `.mockup-swap-pill`, `.mockup-fit-btn`, `.specimen-upload-chip`, and edit outlines automatically during capture.

---

## Step 4: Stream-Safe Chunked File Generation (Critical)

Complete agency-grade HTML case studies are `1,800–2,600+` lines long. **Never attempt to write the entire HTML file in a single `write_file` call**, as large single-turn outputs risk stream timeouts.

Always build the target `.html` file in **5 to 6 sequential chunks** (`~250–400` lines each):
1. **Chunk 1 (`Overwrite: true`)**: `<!DOCTYPE html>`, Google Fonts, complete CSS token/layout/device/export styles, floating `.exporter-bar`, and `#behance-cover` (`808×632`).
2. **Chunk 2 (`Append: true`)**: Slices `01` & `02` (Hero Showcase + Problem/Opportunity Bento).
3. **Chunk 3 (`Append: true`)**: Slices `03` & `04` (Research/Persona + Inline SVG Architecture Flow + Wireframe vs. Final UI Evolution with UX Pins).
4. **Chunk 4 (`Append: true`)**: Slice `05` (Design System Specimen: Typography scale, HEX + WCAG Color Tokens, uploadable **UI Primitives**, uploadable **Icon Set**, and uploadable **Grid & Spacing**).
5. **Chunk 5 (`Append: true`)**: Slices `06` & `07` (Core Product Flows in CSS hardware bezels + Secondary/Responsive/Ecosystem views).
6. **Chunk 6 (`Append: true`)**: Slice `08` (Impact Metrics, Key Learnings, Behance `"Appreciate"` Sign-Off Footer) + the complete `<script>` from [studio-engine.js](./resources/studio-engine.js) with a project-specific `PROJECT_SLUG`.

---

## Step 5: Pre-Delivery Quality Gate & Behance Publishing Package

Before presenting the final file link to the user, run a quick verification command on the generated `.html` file to confirm:
- `0` occurrences of `Lorem`, `TODO`, or unfinished sentences.
- `#behance-cover` and all expected `.behance-slice` (or Dribbble/Deck) sections are closed properly (`</html>` at end of file).
- Every device mockup, UI primitives board, icon set, and grid specimen has `data-mockup-slot` wired.
- `studio-engine.js` logic (Image Swap + `Contain/Cover` + Inline Text Edit + IndexedDB Persistence + `2×` Retina `.ZIP` export with `buildEmbeddedFontCSS`) is embedded and syntax-error free.

### Mandatory Behance Publishing Package (Always Include in Final Reply)
Across **all 4 modes** (whenever the target format includes Behance), always conclude the final delivery message with a ready-to-paste **Behance Publishing Package** containing:
1. **Project Title** (55–65 chars: Brand + Category + Value).
2. **Short Hook / Summary** (strictly ≤160 chars for social/preview cards).
3. **Full Project Description** (3–4 punchy paragraphs ready for Behance Project Settings → Description, covering problem, UX solution, design system, and outcomes/roadmap).
4. **10 High-Discovery Tags** (lowercase, comma-separated, high-volume Behance search terms).
5. **Creative Fields** (up to 3 exact Behance fields, e.g., `UI/UX`, `Product Design`, `Interaction Design`).
6. **Tools Used** (e.g., `Figma`, `Adobe Photoshop`, etc.).
