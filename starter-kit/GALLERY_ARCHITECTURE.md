# Gallery Architecture: React + Vite + Tailwind Shell & Isolated Demos

## 1. Repository Directory Structure
```text
codex-hero-gallery/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── src/
│   ├── main.tsx
│   ├── App.tsx                  # Routes: / (Gallery Grid) & /demo/:slug (Full-screen Viewer)
│   ├── data/
│   │   └── demos.json           # Master manifest of all approved (>=90/100) demos
│   ├── components/
│   │   ├── GalleryHeader.tsx    # Search, category filter, build-mode filter, font-kit filter
│   │   ├── DemoCard.tsx         # Live scaled iframe preview OR crisp thumbnail + score badge
│   │   ├── DemoViewer.tsx       # Full-bleed iframe + viewport switcher (1440px / 390px) + Prompt/Design drawer
│   │   └── MarkdownDrawer.tsx   # Fetches & renders /demos/<slug>/PROMPT.md and DESIGN.md
└── public/
    └── demos/
        └── <slug>/
            ├── index.html       # Self-contained single-file HTML/CSS/SVG/JS demo
            ├── PROMPT.md        # Exact prompt & constraints used to generate the demo
            └── DESIGN.md        # Color tokens, font kit, layout notes & 100-pt self-grade
```

## 2. Isolation & Rendering Rules
1. **Why `public/demos/<slug>/index.html` + `<iframe>`?**
   - Each hero concept loads its own Google Fonts `<link>`, CSS reset, custom properties, and optional Three.js / motion script without leaking styles into the React gallery shell or colliding with Tailwind's preflight.
   - Users can open `/demos/<slug>/index.html` directly as a standalone file or view it inside `DemoViewer` with a `1440px` / `390px` responsive toggle and side-by-side `PROMPT.md` / `DESIGN.md` inspection.
2. **Routing:**
   - `/` — Filterable gallery grid with category pills (`Pure-Code`, `Minimal 3D`, `Blue-Collar & Trades`, `Motion / Reanimate`), font-kit search, and harsh-score filter (`>= 90`).
   - `/demo/:slug` — Full-viewport isolated `<iframe>` (`sandbox="allow-scripts allow-same-origin"`) plus top toolbar: Back to Gallery, Desktop (`1440px`) / Mobile (`390px`) toggle, `View PROMPT.md`, `View DESIGN.md`, and `Open Raw HTML`.

## 3. `src/data/demos.json` Manifest Schema
```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "array",
  "items": {
    "type": "object",
    "required": [
      "slug",
      "title",
      "conceptNumber",
      "category",
      "buildMode",
      "score",
      "fontKit",
      "palette",
      "demoPath",
      "promptPath",
      "designPath"
    ],
    "properties": {
      "slug": { "type": "string", "pattern": "^[a-z0-9-]+$" },
      "title": { "type": "string" },
      "conceptNumber": { "type": "integer" },
      "category": {
        "type": "string",
        "enum": ["pure-code", "minimal-3d", "blue-collar-trades", "motion-video", "reanimate"]
      },
      "buildMode": {
        "type": "string",
        "enum": ["pure-code", "threejs-3d", "take-one-motion", "reanimate-motion"]
      },
      "score": { "type": "integer", "minimum": 90, "maximum": 100 },
      "scoreBreakdown": {
        "type": "object",
        "properties": {
          "antiSlop": { "type": "integer", "maximum": 25 },
          "typography": { "type": "integer", "maximum": 25 },
          "surfaceContrast": { "type": "integer", "maximum": 25 },
          "conversionFit": { "type": "integer", "maximum": 25 }
        }
      },
      "fontKit": {
        "type": "object",
        "properties": {
          "kitNumber": { "type": "string" },
          "kitName": { "type": "string" },
          "display": { "type": "string" },
          "body": { "type": "string" },
          "mono": { "type": "string" }
        }
      },
      "palette": {
        "type": "object",
        "properties": {
          "canvas": { "type": "string" },
          "ink": { "type": "string" },
          "cta": { "type": "string" },
          "accent": { "type": "string" }
        }
      },
      "demoPath": { "type": "string" },
      "promptPath": { "type": "string" },
      "designPath": { "type": "string" }
    }
  }
}
```

### Example `demos.json` Entry
```json
[
  {
    "slug": "warm-sand-aura-prompt",
    "title": "Warm Sand Aura Prompt",
    "conceptNumber": 1,
    "category": "pure-code",
    "buildMode": "pure-code",
    "score": 96,
    "scoreBreakdown": {
      "antiSlop": 25,
      "typography": 24,
      "surfaceContrast": 24,
      "conversionFit": 23
    },
    "fontKit": {
      "kitNumber": "001",
      "kitName": "Warm Parchment Editorial",
      "display": "Instrument Serif",
      "body": "Plus Jakarta Sans",
      "mono": "JetBrains Mono"
    },
    "palette": {
      "canvas": "#F3ECE1",
      "ink": "#1A1917",
      "cta": "#141413",
      "accent": "#FAD7C4"
    },
    "demoPath": "/demos/warm-sand-aura-prompt/index.html",
    "promptPath": "/demos/warm-sand-aura-prompt/PROMPT.md",
    "designPath": "/demos/warm-sand-aura-prompt/DESIGN.md"
  }
]
```
