# Demo Build Prompt: Nested Limestone Arches (`nested-limestone-arches`)

## 1. Concept & Source Direction
- **Concept Reference:** `#5 — Nested Limestone 3D Arches` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** `minimal-3d` / Architectural stonework
- **Font Kit:** `Kit #084 — Architectural Serif` (from `data/font-kits-reference.md`)
- **Build Mode:** `threejs-3d`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/nested-limestone-arches/index.html`.

Use three extruded limestone arches to show how depth and sunlight affect a passage. Provide a 16°–73° sun-elevation control and explain how an elevation and rough opening dimensions start a stone study.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, JS/Three.js CDN imports if 3D, Google Fonts `<link>`) must live inside `public/demos/nested-limestone-arches/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/nested-limestone-arches` route with zero dependency on the parent React shell.
2. **Light-Mode & Asset Discipline:**
   - Canvas: `#FAF8F4` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#2C251D`, Muted Ink: `#615447`, Primary CTA: `#594A37`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Castoro Titling` (weight `400`, tracking `-0.032em`, line-height `1.05–1.14`)
   - Body Font: `Castoro`
   - Mono / Accent Font: `IBM Plex Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Limestone in daylight."
   - **Subhead (1–2 lines):** "Carved limestone surrounds and passageways for residential and civic projects."
   - **Primary CTA:** "Request a stone study"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The geometry and moving daylight are specific to the workshop’s stonework.
- **Typography & Hierarchy:** `23/25` — Castoro Titling distinguishes the editorial heading. Its caps need more wrapping space on mobile.
- **Surface, Scrim & Contrast:** `24/25` — Strong foreground ink preserves reading contrast. Small reveal details lose definition in the compact view.
- **Domain & Conversion Fit:** `22/25` — The enquiry specifies what the workshop needs to begin. The example email address requires a live inbox.
- **Total Score:** `94/100`
