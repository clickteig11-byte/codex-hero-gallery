# Antigravity -> Codex CLI Master Orchestration Prompt

Copy and paste the prompt block below into **Antigravity** (pointing it at the unzipped `codex-gallery-starter-kit/` directory) to orchestrate **Codex CLI** end-to-end.

---

```text
You are orchestrating Codex CLI to build Caleb's Non-Slop Hero & Typography Gallery as a static-ready React + Vite + Tailwind web application with isolated, single-file HTML demos.

First, read every file in this starter kit:
- GALLERY_ARCHITECTURE.md
- data/hero-concepts-summary.md
- data/font-kits-reference.md
- data/codex-methods-and-skills.md
- templates/PROMPT.template.md
- templates/DESIGN.template.md

Execute the following phases in order using Codex CLI:

### Phase 1: Scaffold the Gallery Shell (React + Vite + Tailwind)
1. Initialize a clean React + Vite + TypeScript + Tailwind CSS project matching the directory layout and `src/data/demos.json` schema in `GALLERY_ARCHITECTURE.md`.
2. Build `/` (Gallery Grid) with:
   - Live search across title, industry, and font kit
   - Filters by `category` (`pure-code`, `minimal-3d`, `blue-collar-trades`, `motion-video`, `reanimate`), `buildMode`, and minimum `score`
   - Clean light-mode UI (`#FAF8F4` / `#FFFFFF` surfaces, `#171717` ink, zero dark-mode purple/cyan slop)
   - Each card showing the concept title, concept #, font kit badge, harsh score (`XX/100`), and a scaled live iframe preview
3. Build `/demo/:slug` (`DemoViewer`) with:
   - Full-viewport isolated `<iframe>` loading `/demos/<slug>/index.html`
   - Toolbar with Desktop (`1440px`) / Mobile (`390px`) viewport switcher, `PROMPT.md` drawer, `DESIGN.md` drawer, and "Open Raw HTML" link.

### Phase 2: Generate Self-Contained Single-File HTML Demos + Docs
For each selected hero concept from `data/hero-concepts-summary.md`, pair it with a matching Google Font kit from `data/font-kits-reference.md` and generate 3 files under `public/demos/<slug>/`:
1. `index.html`: Self-contained single-file HTML/CSS/SVG/JS demo (loads Google Fonts via `<link>`, uses zero external build steps, renders cleanly at both `1440px` and `390px`).
2. `PROMPT.md`: Filled out from `templates/PROMPT.template.md` with the exact concept #, font kit #, palette tokens, and copy.
3. `DESIGN.md`: Filled out from `templates/DESIGN.template.md` with tokens, typography specs, layout notes, and the 100-point self-grade breakdown.
4. Register the demo in `src/data/demos.json`.

### Phase 3: Enforce the Harsh 100-Point Anti-Slop Rubric (Minimum 90/100)
Grade every single demo strictly out of 100 before adding it to `demos.json`:
- **Anti-Slop Discipline (25 pts):** Strictly light-mode (`#FFFFFF` to `#F3ECE1` / `#FAF8F4`) or approved directional scrim. ZERO dark-mode purple/cyan neon, ZERO glowing multi-color blobs, ZERO 4-unit bento metric walls, ZERO dual floating cards, ZERO browser-chrome mockups, ZERO Apple/third-party brand logos, ZERO hardware frames.
- **Typography & Hierarchy (25 pts):** Crisp H1 under 10 words, tight negative tracking (`-0.02em` to `-0.04em`), compressed line-height (`1.05`–`1.14`), and a verified pairing from `data/font-kits-reference.md` (never Inter+Roboto or Space Grotesk+Poppins).
- **Surface, Scrim & Contrast (25 pts):** Legible text over pure-code CSS gradients, inline `<svg>` geometry, or clean directional scrims without muddy grey washes.
- **Domain & Conversion Fit (25 pts):** Specific, believable CTA and trust affordance. Visible copy must strictly describe the business—never name visual effects like "aura" or "scrim" in UI text.

If any demo scores below **90/100**, DO NOT ship it—iterate and fix the deductions until it scores >= 90/100, or reject and log it.

### Phase 4: Optional Motion & 3D Methods (from `data/codex-methods-and-skills.md`)
When building flagship motion or 3D demos, optionally apply one of the 3 Codex Website Methods:
- **Method 1 (Take One — Motion Video to Landing Page):** Use `github.com/talsiach/take-one` to generate a code-only launch video, extract 1 fps / 4 fps contact sheets via `ffmpeg`, and map its Carrying Idea, Two Surfaces, and scroll Landings into the demo.
- **Method 2 (Three.js Real 3D):** Install `github.com/CloudAI-X/threejs-skills`, build objects with HDRI lighting + soft shadows + Neutral tone mapping, verify on GPU (`headless Chrome --use-angle=metal`) via `review.html`, and bind scroll progress as a 3–5 beat storyboard.
- **Method 3 (Reanimate — Reference Motion Extraction):** Install `npx skills add NiazMorshed2007/reanimate -a codex -y`, record a reference site at `1440x900`, extract `motion.md` + `plan.md`, and rebuild the motion mechanics on native assets, verifying at `1440px` and `390px`.

### Phase 5: Verification
Run `npm run build` to confirm zero TypeScript/Vite errors, verify all `/demos/<slug>/index.html`, `PROMPT.md`, and `DESIGN.md` paths resolve in `demos.json`, and screenshot-verify both `1440px` and `390px` viewports before reporting completion.
```
