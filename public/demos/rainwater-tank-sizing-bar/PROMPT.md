# Demo Build Prompt: Rainwater Tank Gallon Sizing Bar (`rainwater-tank-sizing-bar`)

## 1. Concept & Source Direction
- **Concept Reference:** `#187 — Rainwater Tank Gallon Sizing Bar` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Blue-Collar & Trades / Rainwater Systems
- **Font Kit:** `Kit #085 — Emerald Chat SaaS` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/rainwater-tank-sizing-bar/index.html`.

Sync a roof-area slider and number field over 250–20,000 square feet. Offer rounded Texas regional rainfall presets and update annual gallons with `Math.round(roofSqFt * 0.623 * annualInches)`. Size starting storage for two inches of roof runoff, rounded up to 500-gallon increments. Keep both outputs visible and route the CTA to the result.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, any JavaScript, and the Google Fonts `<link>`) must live inside `public/demos/rainwater-tank-sizing-bar/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/rainwater-tank-sizing-bar` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FFFFFF` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#111827`, Muted Ink: `#4B5563`, Primary CTA: `#15803D`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Plus Jakarta Sans` (weight `700`, tracking `-0.025em`, line-height `1.05–1.14`)
   - Body Font: `Figtree`
   - Mono / Accent Font: `JetBrains Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "How many gallons can your roof capture?"
   - **Subhead (1–2 lines):** "Enter your roof’s horizontal catchment area and choose a Texas rainfall preset to estimate annual harvest and a starting cistern size."
   - **Primary CTA:** "Calculate Gallons"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before adding this entry to the Batch B manifest, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

Record the entry in `/tmp/demos-batch-b.json` for the gallery merge.
