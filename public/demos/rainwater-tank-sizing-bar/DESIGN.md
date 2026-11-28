# Design Specification: Rainwater Tank Gallon Sizing Bar (`rainwater-tank-sizing-bar`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FFFFFF` | Primary viewport background |
| `--ink-primary` | `#111827` | Headline & primary UI copy |
| `--ink-muted` | `#4B5563` | Subhead & metadata |
| `--cta-bg` | `#15803D` | Primary CTA background |
| `--accent` | `#E6F4EA` | SVG/CSS/3D accent |

## 2. Typography (`Kit #085`)
- **Display:** `Plus Jakarta Sans` — `font-weight: 700`, `letter-spacing: -0.025em`, `line-height: 1.08`
- **Body:** `Figtree` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `JetBrains Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** The heading and a small roof-to-cistern diagram sit above one split estimator. Inputs are presented on ivory and results on pale green. At 720px the results follow the input form.
- **Visual Anchor:** A roof runoff schematic reinforces the service, while annual gallons lead the results and starting cistern volume sits beneath a ruled divider.
- **Responsive Breakpoints:** Cleanly scales from `1440px` desktop down to `390px` mobile without horizontal overflow or colliding text.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `24/25` — The calculator is the main conversion surface. The roof diagram directly illustrates catchment.
- **Typography & Hierarchy:** `24/25` — The headline leads and the result scale distinguishes annual harvest from tank volume.
- **Surface, Scrim & Contrast:** `24/25` — White and ivory frame readable green results. Muted diagram strokes carry no required information.
- **Domain & Conversion Fit:** `23/25` — The inputs update both estimates immediately. Regional presets and two-inch storage sizing are planning assumptions.
- **Total Score:** `95/100`
