# Demo Build Prompt: Ember Roasters (`ember-roasters-reanimate`)

## 1. Concept & Source Direction
- **Concept Reference:** `#3 — Method 3, Reanimate` (from `data/codex-methods-and-skills.md`)
- **Category / Industry:** `reanimate` / Specialty coffee roasting
- **Font Kit:** `Kit #002 — Soft Literary SaaS` (from `data/font-kits-reference.md`)
- **Build Mode:** `reanimate-motion`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/ember-roasters-reanimate/index.html`.

Use the pinned-stage and scroll-timeline pattern from Method 3. Draw a ceramic pour-over and three illustrative roast curves in SVG. Add Light Filter, Balanced Espresso, and Single-Origin Lot controls that change the profile while preserving scroll position. Provide a button that steps through the roast and restarts at the end.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, JS/Three.js CDN imports if 3D, Google Fonts `<link>`) must live inside `public/demos/ember-roasters-reanimate/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/ember-roasters-reanimate` route with zero dependency on the parent React shell.
2. **Light-Mode & Asset Discipline:**
   - Canvas: `#FAF8F4` with a warm parchment wash of `#F5EFE6`.
   - Primary Ink: `#30231C`, Muted Ink: `#695347`, Primary CTA: `#60331F`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Fraunces` (weight `500`, tracking `-0.025em`, line-height `1.05–1.14`)
   - Body Font: `DM Sans`
   - Mono / Accent Font: `DM Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Every origin has its roast."
   - **Subhead (1–2 lines):** "Follow three roast profiles and see how time and heat shape what lands in your cup."
   - **Primary CTA:** "Follow the roast ↓"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", "glassmorphism", "pure-code", "slop", or "demo" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — A ceramic pour-over and roast records carry the composition on one light stage.
- **Typography & Hierarchy:** `24/25` — Fraunces gives the headline a distinct voice. Mono aligns the telemetry, though mobile plot lettering remains compact.
- **Surface, Scrim & Contrast:** `24/25` — Espresso ink and controls separate from parchment. The guide curve is intentionally lighter than the active trace.
- **Domain & Conversion Fit:** `22/25` — The selectors connect roast behavior to tasting notes. The interaction focuses on roast discovery ahead of any ordering flow.
- **Total Score:** `95/100`
