# Design Specification: Frosted Torus & Sand Sphere (`frosted-torus-sand-sphere`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#261E19` | Headline & primary UI copy |
| `--ink-muted` | `#65554B` | Subhead & metadata |
| `--cta-bg` | `#69422F` | Primary pill CTA background |
| `--accent` | `#A16A43` | SVG/CSS/3D accent |

## 2. Typography (`Kit #001`)
- **Display:** `Instrument Serif` — `font-weight: 400`, `letter-spacing: -0.032em`, `line-height: 1.08`
- **Body:** `Plus Jakarta Sans` — `font-size: 1rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `JetBrains Mono` — `font-size: 0.72rem`, `letter-spacing: 0.045em`

## 3. Layout & Rendering Architecture
- **Structure:** Silt & Kiln pairs a sticky right-hand object study with three left-hand sections covering the collection, materials, and trade orders. At 700px and below, a shorter sticky visual sits above the story.
- **Visual Anchor:** A sand ceramic sphere sits inside a satin-frosted torus over a low plinth. Three.js responds to scroll and desktop pointer movement. Inline SVG carries the same silhouette as a fallback.
- **Responsive Breakpoints:** The layout targets `1440px` desktop and `390px` mobile using fluid widths and wrapping controls. Viewport rendering was reviewed through source only.

## 4. Hero Copy
- **Headline:** "Objects for quiet rooms."
- **Subhead:** "Hand-finished ceramic and cast glass, made in small editions for interiors."
- **Primary CTA:** "Ask about editions"

## 5. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — A single object pairing gives the studio a recognizable material study.
- **Typography & Hierarchy:** `24/25` — Instrument Serif sets a clear hierarchy. Small mono navigation carries secondary information.
- **Surface, Scrim & Contrast:** `24/25` — Dark copy sits on parchment. Fine differences in the glass finish depend on the WebGL view.
- **Domain & Conversion Fit:** `22/25` — The edition enquiry follows dimensions, samples and lead-time information. The example email address requires a live inbox.
- **Total Score:** `95/100`
