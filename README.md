<p align="center">
  <img src="./assets/banner.svg" alt="Behance Case Study Studio Banner" width="100%" />
</p>

<h1 align="center">Behance Case Study Studio</h1>

<p align="center">
  <strong>An open-source AI Agent Skill &amp; Interactive HTML Studio for designing, auditing, and exporting Curated-Gallery-grade Behance Case Studies, Dribbble Shots, and 16:9 Portfolio Decks.</strong>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-black.svg" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Standard-SKILL.md-09090B" alt="SKILL.md Standard" />
  <img src="https://img.shields.io/badge/Export-2800px_Retina_ZIP-18181B" alt="2800px Retina Export" />
  <img src="https://img.shields.io/badge/Works_With-Antigravity_%7C_Claude_Code_%7C_Cursor_%7C_Codex-27272A" alt="Compatible Agents" />
</p>

---

## Why This Exists

Most portfolio AI skills stop halfway: **review skills** only give text feedback without fixing your layout, while **case study generators** output plain Markdown paragraphs with zero visual craft.

**Behance Case Study Studio** turns your AI coding agent into both an **Executive Design Director (Behance Curated Gallery Juror)** and a **Principal Creative Frontend Engineer**—producing a single, zero-dependency `.html` studio file that:

1. **Looks 100% finished upon opening** (reconstructed product UI screens, hardware bezels, inline `<svg>` IA diagrams, wireframes, WCAG-verified color tokens, typography specimens, and optical icon grids).
2. **Acts as a live in-browser studio**:
   - **Click or Drag-and-Drop Figma Exports (`.png`, `.jpg`, `.webp`, `.svg`)** into any device frame, UI primitives board, icon matrix, or spacing grid.
   - **Per-Slot `Contain ⇄ Cover` Toggle** so UI component sheets and icon grids never clip edges.
   - **Inline Browser Copy Editing (`Toggle Text Edit`)** to tweak headlines, metrics, or annotations right in Chrome.
   - **`IndexedDB` Auto-Save** so uploaded high-res Figma assets and copy edits survive browser refreshes.
3. **Exports Behance-ready `2×` Retina PNGs in 1 click**:
   - Bundles `00-cover.png` (`808×632` @ `2×` = `1616×1264` with safe `4:3` crop margins) + seamless `1400px` slices (`2800px` wide @ `2×`, `0px` vertical seam) into a single `.ZIP`—stripping all editor buttons automatically.

---

## 4 Adaptive Creation Modes

| Mode | Starting Input | What the Agent Does |
| :--- | :--- | :--- |
| **A. Audit & Rebuild** | Screenshots/PDF of an existing weak case study | Runs a brutal Behance Juror critique, fixes broken HEX swatches / `Lorem ipsum` / unannotated screen dumps, writes Behance SEO metadata, and rebuilds the entire visual presentation. |
| **B. Raw Screens → Story** | Raw Figma UI exports (`PNG`/`JPG`) | Extracts brand colors, typography & product flows; asks 2–3 smart questions for missing context; generates missing IA flows, wireframes, and design system boards. |
| **C. Codebase → Case Study** | An existing Web/Mobile repo or live URL | Reads CSS variables, Tailwind config, routes, and UI components directly from code to construct an accurate product case study automatically. |
| **D. Idea / Brief → Zero-to-One** | A short prompt or `/grill-me` interview | Interviews you step-by-step, designs bespoke product UI screens in HTML/CSS/SVG, and wraps them in a full case study or pitch deck. |

---

## 5 Domain Archetypes & 3 Canvas Formats

- **Domain Archetypes** (`references/narrative-archetypes.md`):
  1. **Web & Mobile UX/UI App**
  2. **SaaS, Analytics & AI Products**
  3. **E-Commerce & Luxury Retail**
  4. **Branding & Visual Identity**
  5. **Standalone Design System**
- **Canvas Formats**:
  - **Behance Case Study (Default):** `808×632` cover + 8 seamless `1400px` slices (`2800px` Retina PNGs)
  - **Dribbble Shot Series:** `1600×1200` (`4:3` cards → `3200×2400` Retina PNGs)
  - **Pitch / Portfolio Deck:** `1920×1080` (`16:9` widescreen slides → `3840×2160` 4K PNGs)

---

## Installation

### Option 1: Universal `skills` CLI (Antigravity, Claude Code, Cursor, Codex, Windsurf)

```bash
npx skills add baqradze/behance-case-study-studio
```

### Option 2: Google Antigravity (Global Skill or Native Plugin)

**As a Global Skill:**
```bash
git clone https://github.com/baqradze/behance-case-study-studio.git
cp -r behance-case-study-studio/skills/behance-case-study-studio ~/.gemini/config/skills/
```

**As a Native Antigravity Plugin (includes `plugin.json` + custom icon):**
```bash
git clone https://github.com/baqradze/behance-case-study-studio.git ~/.gemini/config/plugins/behance-case-study-studio
```

### Option 3: Claude Code / Codex Manual Install

```bash
# Claude Code
cp -r skills/behance-case-study-studio ~/.claude/skills/

# Codex / .agents standard
cp -r skills/behance-case-study-studio ~/.agents/skills/
```

---

## Quick Start Prompts

Once installed, trigger the skill naturally in your agent chat:

- **Rebuild an old case study:**
  > *"Audit my attached UX case study screenshots and rebuild them from the ground up into a ready-to-upload 1400px Behance Case Study."*
- **Build from Figma screens:**
  > *"Here are 6 Figma screens of my fintech mobile app. Build a full Behance Case Study Studio so I can drop in my high-res PNGs and export a 2800px ZIP."*
- **Extract from your current codebase:**
  > *"Inspect this repository's design tokens and user flows and generate a Behance Case Study (plus 4 Dribbble shots)."*
- **Create from scratch with guided interview:**
  > *"Help me create a Design System case study from scratch — interview me one question at a time first."*

---

## Live Example Showcase

Open [`examples/soleille-eyewear-showcase.html`](./examples/soleille-eyewear-showcase.html) directly in Chrome or Edge to test the interactive studio:
- Click **`Toggle Edit Hints`** to highlight all 15 swappable mockup, UI primitive, icon, and grid slots.
- Click **`↑ Upload Primitives`** or **`↑ Upload Icons`** in *Slice 05* (or drag-and-drop any `.png` / `.svg`) and toggle **`Fit: CONTAIN ⇄ COVER`**.
- Click **`Download All Slices (.ZIP)`** to export `00-cover.png` + `01`–`08` Retina PNG slices (`2800px` wide).

---

## Repository Structure

```text
behance-case-study-studio/
├── plugin.json                                      # Native Antigravity Plugin manifest
├── assets/
│   ├── banner.svg                                   # Repository hero overview
│   └── logo.svg                                     # 128x128 square plugin icon
├── skills/
│   └── behance-case-study-studio/
│       ├── SKILL.md                                 # Core workflow, discovery & chunking rules
│       ├── references/
│       │   ├── narrative-archetypes.md              # 5 domain blueprints + Dribbble & 16:9 Deck specs
│       │   └── audit-and-copywriting-playbook.md    # Behance juror rubric, copy formulas & SEO tags
│       └── resources/
│           └── studio-engine.js                     # Self-contained Swap + Inline Edit + IndexedDB + ZIP engine
└── examples/
    └── soleille-eyewear-showcase.html               # Complete runnable luxury e-commerce example
```

---

## License

Released under the [MIT License](./LICENSE). Free for personal portfolios, client decks, studio workflows, and commercial projects.
