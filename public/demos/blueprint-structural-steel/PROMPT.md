# Demo Build Prompt: Structural Steel & Moment Frames (`blueprint-structural-steel`)

## 1. Concept & Source Direction
- **Concept Reference:** `#123 — Structural Steel & Moment Frames` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Blue-Collar & Trades / Structural Steel
- **Font Kit:** `Kit #037 — IBM Blueprint` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/blueprint-structural-steel/index.html`.

Adapt the structural steel concept to a technical mono drawing sheet. Use a hairline drafting grid, a front elevation, an I-beam section, and a Span / Load Path toggle that switches SVG callouts and the explanatory caption. Label the span as illustrative and prepare a bid-request draft with a structural-plan checklist.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG, any JavaScript, and the Google Fonts `<link>`) must live inside `public/demos/blueprint-structural-steel/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/blueprint-structural-steel` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#F7F9FC` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#172A40`, Muted Ink: `#43566B`, Primary CTA: `#224B72`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos, zero hardware frames, and zero external raster image URLs.
3. **Typography:**
   - Display Font: `IBM Plex Mono` (weight `600`, tracking `-0.035em`, line-height `1.05–1.14`)
   - Body Font: `IBM Plex Sans`
   - Mono / Accent Font: `IBM Plex Serif`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Wide-flange steel, fitted for the field."
   - **Subhead (1–2 lines):** "Shop fabrication and field erection for commercial moment frames, from connection coordination to crane picks."
   - **Primary CTA:** "Send Structural Plans"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

## 3. Harsh 100-Point Anti-Slop Gate
Before adding this entry to the Batch B manifest, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean gradients/SVG/Three.js geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.

Record the entry in `/tmp/demos-batch-b.json` for the gallery merge.
