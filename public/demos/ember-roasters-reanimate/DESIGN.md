# Design Specification: Ember Roasters (`ember-roasters-reanimate`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FAF8F4` | Primary viewport background |
| `--ink-primary` | `#30231C` | Headline & primary UI copy |
| `--ink-muted` | `#695347` | Subhead & metadata |
| `--cta-bg` | `#60331F` | Selected roast profile background and timeline button text |
| `--accent` | `#9D472D` | SVG/CSS/3D accent |
| `--paper` | `#F5EFE6` | Radial parchment wash |

## 2. Typography (`Kit #002`)
- **Display:** `Fraunces` — `font-weight: 500`, `letter-spacing: -0.025em`, `line-height: 1.06`
- **Body:** `DM Sans` — `font-size: 1rem`, `line-height: 1.5`
- **Mono / Eyebrow:** `DM Mono` — `font-size: 0.72rem`, `letter-spacing: 0.045em`

## 3. Layout & Rendering Architecture
- **Structure:** One full-screen sticky stage holds the masthead, roast selection, illustration and telemetry. At 760px and below, the grid stacks copy above the SVG and allows the readout to wrap. A minimum stage height keeps the controls reachable in short viewports.
- **Visual Anchor:** Inline SVG gradients, ribbing and a speckle pattern give the dripper and server their ceramic finish. A damped spring advances the chart reveal and moves the vessel while elapsed time, bean temperature and roast phase follow the cursor. Selecting another roast springs the curve to the new profile and updates its tasting notes. Reduced motion removes spring easing and vessel movement.
- **Responsive Breakpoints:** The layout targets `1440px` desktop and `390px` mobile using fluid widths and wrapping controls. Viewport rendering was reviewed through source only.

## 4. Hero Copy
- **Headline:** "Every origin has its roast."
- **Subhead:** "Follow three roast profiles and see how time and heat shape what lands in your cup."
- **Primary CTA:** "Follow the roast ↓"

## 5. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — A ceramic pour-over and roast records carry the composition on one light stage.
- **Typography & Hierarchy:** `24/25` — Fraunces gives the headline a distinct voice. Mono aligns the telemetry, though mobile plot lettering remains compact.
- **Surface, Scrim & Contrast:** `24/25` — Espresso ink and controls separate from parchment. The guide curve is intentionally lighter than the active trace.
- **Domain & Conversion Fit:** `22/25` — The selectors connect roast behavior to tasting notes. The interaction focuses on roast discovery ahead of any ordering flow.
- **Total Score:** `95/100`
