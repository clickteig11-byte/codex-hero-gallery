# Demo Build Prompt: Pure White SVG Ribbon (`pure-white-svg-ribbon`)

## 1. Concept & Source Direction
- **Concept Reference:** `#2 — Pure White SVG Ribbon` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Pure-Code / Writing and editorial productivity
- **Font Kit:** `Kit #002 — Soft Literary SaaS` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/pure-white-svg-ribbon/index.html`.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG and JavaScript, Google Fonts `<link>`) must live inside `public/demos/pure-white-svg-ribbon/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/pure-white-svg-ribbon` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FFFFFF` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#141414`, Muted Ink: `#5A5A5E`, Primary CTA: `#0D0D0D`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos.
3. **Typography:**
   - Display Font: `Fraunces` (weight `550`, tracking `-0.025em`, line-height `1.05–1.14`)
   - Body Font: `DM Sans`
   - Mono / Accent Font: `DM Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Find the thread. Write the essay."
   - **Subhead (1–2 lines):** "Turn scattered notes into an outline you can write from."
   - **Primary CTA:** "Start an outline"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

### Layout and Interaction
Two intentional headline lines and a short subhead sit above two side-by-side pill actions. The center column reserves the lower third for the ribbons. Three overlapping inline cubic Bézier ribbons use #D9D2FF, #C9EEFF, and #E0F7F4 washes. Each translucent path adds color at the crossings. The solid action opens an editable outline exercise. The hairline action opens a worked outline about the last bus home.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean CSS gradients or SVG geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.
