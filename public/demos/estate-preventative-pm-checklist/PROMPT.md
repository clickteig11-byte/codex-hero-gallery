# Demo Build Prompt: Estate Preventative PM Checklist Hero (`estate-preventative-pm-checklist`)

## 1. Concept & Source Direction
- **Concept Reference:** `#188 — Estate Preventative PM Checklist Hero` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Blue-Collar & Trades / Property Care
- **Font Kit:** `Kit #005 — Quiet Craft Journal` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/estate-preventative-pm-checklist/index.html`.

Provide Spring, Summer, Fall, and Winter tabs with four house-system checks per quarter. Include HVAC coil and sensor calibration, roof flashing inspection, cistern filter backflush, and a freeze-guard valve test. Support keyboard tab navigation and retain independent completion state for each season while the page is open.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, any JavaScript, and the Google Fonts `<link>`) must live inside `public/demos/estate-preventative-pm-checklist/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/estate-preventative-pm-checklist` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FAF8F4` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#242A23`, Muted Ink: `#50594F`, Primary CTA: `#31583C`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Source Serif 4` (weight `600`, tracking `-0.02em`, line-height `1.05–1.14`)
   - Body Font: `Manrope`
   - Mono / Accent Font: `Fira Code`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Keep your home ready for every season."
   - **Subhead (1–2 lines):** "Track the roof, mechanical, and water-system checks that keep a custom home ready for seasonal changes."
   - **Primary CTA:** "View Seasonal Checklist"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before adding this entry to the Batch B manifest, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

Record the entry in `/tmp/demos-batch-b.json` for the gallery merge.
