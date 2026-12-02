# Demo Build Prompt: Warm Sand Aura Prompt (`warm-sand-aura-prompt`)

## 1. Concept & Source Direction
- **Concept Reference:** `#1 — Warm Sand Aura Prompt` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Pure-Code / Architectural publishing and AI writing
- **Font Kit:** `Kit #001 — Warm Parchment Editorial` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/warm-sand-aura-prompt/index.html`.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG and JavaScript, Google Fonts `<link>`) must live inside `public/demos/warm-sand-aura-prompt/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/warm-sand-aura-prompt` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#F3ECE1` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#1A1917`, Muted Ink: `#605A51`, Primary CTA: `#141413`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos.
3. **Typography:**
   - Display Font: `Instrument Serif` (weight `400`, tracking `-0.02em`, line-height `1.05–1.14`)
   - Body Font: `Plus Jakarta Sans`
   - Mono / Accent Font: `JetBrains Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Give a place its words."
   - **Subhead (1–2 lines):** "An AI writing studio for architects and the editors who publish their work."
   - **Primary CTA:** "Draft brief"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

### Layout and Interaction
A centered 45rem column holds the headline, prompt pill, three starter buttons, and inline brief. The bottom navigation links to Method, For practices, and Privacy. Two overlapping CSS radial gradients in peach and cream (#FFF6D6) blur behind the white prompt form. The inline brief has a solid reading surface. Selecting a starter fills the prompt and displays its prepared architectural brief. Submitting a custom prompt uses a local brief scaffold. The footer opens studio information and explains how project notes are handled.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean CSS gradients or SVG geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.
