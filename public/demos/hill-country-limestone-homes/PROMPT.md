# Demo Build Prompt: Hill Country Limestone Custom Homes (`hill-country-limestone-homes`)

## 1. Concept & Source Direction
- **Concept Reference:** `#81 — Hill Country Limestone Custom Homes` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Blue-Collar & Trades / Custom Home Building
- **Font Kit:** `Kit #003 — Modern Broadsheet` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/hill-country-limestone-homes/index.html`.

Draw a sunlit south elevation and native limestone ridge in inline SVG. Show stone coursing, recessed glazing, roof overhang shadows, stepped terraces, and live oaks. Apply a directional ivory wash for headline contrast. Open a walk-through preparation panel with an email draft that the visitor can address.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, any JavaScript, and the Google Fonts `<link>`) must live inside `public/demos/hill-country-limestone-homes/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/hill-country-limestone-homes` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FAF8F4` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#181715`, Muted Ink: `#524E48`, Primary CTA: `#1C1917`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Newsreader` (weight `600`, tracking `-0.02em`, line-height `1.05–1.14`)
   - Body Font: `Public Sans`
   - Mono / Accent Font: `IBM Plex Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Homes built into the limestone ridge."
   - **Subhead (1–2 lines):** "We design and build custom homes around the slope of your lot, using native limestone and deep overhangs for summer shade."
   - **Primary CTA:** "Schedule Walk-Through"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before adding this entry to the Batch B manifest, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

Record the entry in `/tmp/demos-batch-b.json` for the gallery merge.
