# Demo Build Prompt: Frosted Torus & Sand Sphere (`frosted-torus-sand-sphere`)

## 1. Concept & Source Direction
- **Concept Reference:** `#1 — Frosted Torus & Sand Sphere` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** `minimal-3d` / Ceramic and cast glass studio
- **Font Kit:** `Kit #001 — Warm Parchment Editorial` (from `data/font-kits-reference.md`)
- **Build Mode:** `threejs-3d`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/frosted-torus-sand-sphere/index.html`.

Use a single material study across the collection, materials, and trade-order sections. Give the glass and clay different finishes and let scroll and desktop pointer motion reveal their interaction. End with an email link for edition enquiries.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, JS/Three.js CDN imports if 3D, Google Fonts `<link>`) must live inside `public/demos/frosted-torus-sand-sphere/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/frosted-torus-sand-sphere` route with zero dependency on the parent React shell.
2. **Light-Mode & Asset Discipline:**
   - Canvas: `#FAF8F4` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#261E19`, Muted Ink: `#65554B`, Primary CTA: `#69422F`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `Instrument Serif` (weight `400`, tracking `-0.032em`, line-height `1.05–1.14`)
   - Body Font: `Plus Jakarta Sans`
   - Mono / Accent Font: `JetBrains Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Objects for quiet rooms."
   - **Subhead (1–2 lines):** "Hand-finished ceramic and cast glass, made in small editions for interiors."
   - **Primary CTA:** "Ask about editions"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — A single object pairing gives the studio a recognizable material study.
- **Typography & Hierarchy:** `24/25` — Instrument Serif sets a clear hierarchy. Small mono navigation carries secondary information.
- **Surface, Scrim & Contrast:** `24/25` — Dark copy sits on parchment. Fine differences in the glass finish depend on the WebGL view.
- **Domain & Conversion Fit:** `22/25` — The edition enquiry follows dimensions, samples and lead-time information. The example email address requires a live inbox.
- **Total Score:** `95/100`
