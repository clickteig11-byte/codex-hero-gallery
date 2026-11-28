# Demo Build Prompt: {{DEMO_TITLE}} (`{{SLUG}}`)

## 1. Concept & Source Direction
- **Concept Reference:** `#{{CONCEPT_NUMBER}} — {{CONCEPT_TITLE}}` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** {{CATEGORY}}
- **Font Kit:** `Kit #{{KIT_NUMBER}} — {{KIT_NAME}}` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code` | `threejs-3d` | `take-one-motion` | `reanimate-motion`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/{{SLUG}}/index.html` (and register it in `src/data/demos.json`).

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, JS/Three.js CDN imports if 3D, Google Fonts `<link>`) must live inside `public/demos/{{SLUG}}/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/{{SLUG}}` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `{{CANVAS_HEX}}` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `{{INK_HEX}}`, Muted Ink: `{{MUTED_HEX}}`, Primary CTA: `{{CTA_HEX}}`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos.
3. **Typography:**
   - Display Font: `{{DISPLAY_FONT}}` (weight `{{DISPLAY_WEIGHT}}`, tracking `{{DISPLAY_TRACKING}}`, line-height `1.05–1.14`)
   - Body Font: `{{BODY_FONT}}`
   - Mono / Accent Font: `{{MONO_FONT}}`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "{{HEADLINE_COPY}}"
   - **Subhead (1–2 lines):** "{{SUBHEAD_COPY}}"
   - **Primary CTA:** "{{CTA_COPY}}"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.
