# Design Specification: Pebble Scale Motion Story (`pebble-scale-motion-story`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#242721` | Headline & primary UI copy |
| `--ink-muted` | `#54594D` | Subhead & metadata |
| `--cta-bg` | `#414D39` | Primary pill CTA background |
| `--accent` | `#657153` | SVG/CSS/3D accent |

## 2. Typography (`Kit #031`)
- **Display:** `Wix Madefor Display` — `font-weight: 700`, `letter-spacing: -0.035em`, `line-height: 1.08`
- **Body:** `Wix Madefor Text` — `font-size: 1rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `DM Mono` — `font-size: 0.72rem`, `letter-spacing: 0.035em`

## 3. Layout & Rendering Architecture
- **Structure:** Cairnworks Studio pins a figure and four navigation links beside snap-aligned story sections. Below 740px the figure and links move above the story, with scroll padding for section jumps.
- **Visual Anchor:** A circular scale mark links a mineral sample, parcel contours, and a foundation elevation. Scroll crossfades the drawings and updates the scale and sheet readouts. Reduced motion uses discrete visual states.
- **Responsive Breakpoints:** The layout targets `1440px` desktop and `390px` mobile using fluid widths and wrapping controls. Viewport rendering was reviewed through source only.

## 4. Hero Copy
- **Headline:** "Build from the ground up."
- **Subhead:** "We survey slopes and build stonework for sites where grade, drainage and access shape the job."
- **Primary CTA:** "Request a site study"

## 5. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The sequence follows a site-study workflow from source material to foundation levels.
- **Typography & Hierarchy:** `24/25` — Madefor Display and Text separate headings from site facts. The four-part mobile navigation uses compact labels.
- **Surface, Scrim & Contrast:** `23/25` — Ink and controls use strong contrast. The fine survey annotations are less legible in the compact drawing.
- **Domain & Conversion Fit:** `22/25` — The request form prompts for useful scope and location details and prepares a shareable summary. Delivery is manual.
- **Total Score:** `94/100`
