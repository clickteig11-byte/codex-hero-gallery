# Demo Build Prompt: Dot Matrix Command Bar (`dot-matrix-command-bar`)

## 1. Concept & Source Direction
- **Concept Reference:** `#4 — Dot Matrix Command Bar` (from `data/hero-concepts-summary.md`)
- **Category / Industry:** Pure-Code / Customer support operations
- **Font Kit:** `Kit #019 — Zurich Hairline` (from `data/font-kits-reference.md`)
- **Build Mode:** `pure-code`

## 2. Codex Execution Instructions
Build a **self-contained, single-file HTML demo** at `public/demos/dot-matrix-command-bar/index.html`.

### Hard Constraints
1. **Single-File Isolation:** Everything (CSS, inline SVG and JavaScript, Google Fonts `<link>`) must live inside `public/demos/dot-matrix-command-bar/index.html` so it renders cleanly inside an isolated `<iframe>` or `/demos/dot-matrix-command-bar` route with zero dependency on the parent React shell.
2. **Light-Mode & Pure-Code Discipline:**
   - Canvas: `#FBFBFC` (strictly light-mode `#FFFFFF` to `#F3ECE1` / `#FAF8F4` unless an approved directional scrim is specified).
   - Primary Ink: `#141619`, Muted Ink: `#525866`, Primary CTA: `#141619`.
   - Zero purple/cyan neon glows, zero generic dark-mode SaaS cards, zero 4-unit bento grids, zero dual floating cards, zero browser-chrome mockups, zero third-party brand logos.
3. **Typography:**
   - Display Font: `Geist` (weight `650`, tracking `-0.03em`, line-height `1.05–1.14`)
   - Body Font: `Geist`
   - Mono / Accent Font: `Geist Mono`
4. **Copy & Conversion:**
   - **H1 (< 10 words):** "Run the support queue."
   - **Subhead (1–2 lines):** "Find the tickets that need a reply, an owner, or a handoff before the next shift."
   - **Primary CTA:** "Find a support action…"
   - Keep visible copy 100% focused on the business—never mention visual terms like "aura", "scrim", or "glassmorphism" in the UI copy.

### Layout and Interaction
A centered headline and command bar sit above four wrapping support actions and an inline result region. Sixteen-pixel radial dot tiles fade inward through mirrored CSS masks. The white search surface defines the working area. Selecting the shortcut button or pressing Cmd/Ctrl+K focuses search. The query filters action names and keywords live. Enter opens the first match, Escape clears the search, and selecting an action shows a sample queue summary.

## 3. Harsh 100-Point Anti-Slop Gate
Before registering this demo in `src/data/demos.json`, score it strictly out of 100 (minimum **90/100** required):
- **Anti-Slop Discipline (25 pts):** Zero AI tropes, zero forbidden patterns.
- **Typography & Hierarchy (25 pts):** Crisp H1 < 10 words, non-slop Google Font pairing, tight tracking.
- **Surface, Scrim & Contrast (25 pts):** Clean CSS gradients or SVG geometry, WCAG-legible contrast.
- **Domain & Conversion Fit (25 pts):** Specific industry CTA and believable trust/conversion affordance.
