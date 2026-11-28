# Demo Build Prompt: Pebble Scale Motion Story (`pebble-scale-motion-story`)

## 1. Concept & Source Direction
- **Concept Reference:** `#1 — Method 1, Motion Graphics Video Turned Into a Landing Page` (from `data/codex-methods-and-skills.md`)
- **Category / Industry:** `motion-video` / Site engineering and stone masonry
- **Font Kit:** `Kit #031 — Studio Neo-Grotesk` (from `data/font-kits-reference.md`)
- **Build Mode:** `take-one-motion`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/pebble-scale-motion-story/index.html`.

Carry one change of scale from Origin Stone to Site Grade and Structural Datum. End at Request Site Study with a form that prepares a selectable local summary for the visitor to share.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, JS/Three.js CDN imports if 3D, Google Fonts `<link>`) must live inside `public/demos/pebble-scale-motion-story/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/pebble-scale-motion-story` route with zero dependency on the parent React shell.
2. **Light-Mode & Asset Discipline:**
   - Canvas: `#FAF8F4` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#242721`, Muted Ink: `#54594D`, Primary CTA: `#414D39`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Wix Madefor Display` (weight `700`, tracking `-0.035em`, line-height `1.05–1.14`)
   - Body Font: `Wix Madefor Text`
   - Mono / Accent Font: `DM Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Build from the ground up."
   - **Subhead (1–2 lines):** "We survey slopes and build stonework for sites where grade, drainage and access shape the job."
   - **Primary CTA:** "Request a site study"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before writing the entry to `/tmp/demos-batch-c.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The sequence follows a site-study workflow from source material to foundation levels.
- **Typography & Hierarchy:** `24/25` — Madefor Display and Text separate headings from site facts. The four-part mobile navigation uses compact labels.
- **Surface, Scrim & Contrast:** `23/25` — Ink and controls use strong contrast. The fine survey annotations are less legible in the compact drawing.
- **Domain & Conversion Fit:** `22/25` — The request form prompts for useful scope and location details and prepares a shareable summary. Delivery is manual.
- **Total Score:** `94/100`
