# Demo Build Prompt: Apricot Horizon Blur (`apricot-horizon-blur`)

## 1. Concept & Source Direction
- **Concept Reference:** `#7 — Apricot Horizon Blur` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Pure-Code / Ceramics studio management
- **Font Kit:** `Kit #054 — Apricot Studio` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/apricot-horizon-blur/index.html`.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG and JavaScript, Google Fonts `<link>`) must live inside `public/demos/apricot-horizon-blur/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/apricot-horizon-blur` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FFFDFB` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#161514`, Muted Ink: `#4A4744`, Primary CTA: `#161514`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos.
3. **Typography:**
   - Display Font: `Figtree` (weight `650`, tracking `-0.02em`, line-height `1.05–1.14`)
   - Body Font: `Figtree`
   - Mono / Accent Font: `JetBrains Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Make more time for clay."
   - **Subhead (1–2 lines):** "Manage wheel bookings, class rosters, and kiln schedules in one place."
   - **Primary CTA:** "Get started"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

### Layout and Interaction
The desktop grid gives 55% to the product copy and unified email form and 45% to the right-side orb. A #FBE6D4-to-#FFFDFB horizon sits behind three offset radial layers in #F9D5B8, #F7C6C7, and #FFF2DC with a 64px desktop blur. Native email validation precedes an inline confirmation for the current visit. Editing the address resets the form state. The address stays in the page.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean CSS gradients or SVG geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.
