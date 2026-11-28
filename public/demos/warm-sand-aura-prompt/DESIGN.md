# Design Specification: Warm Sand Aura Prompt (`warm-sand-aura-prompt`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#F3ECE1` | Primary viewport background |
| `--ink-primary` | `#1A1917` | Headline & primary UI copy |
| `--ink-muted` | `#605A51` | Subhead & metadata |
| `--cta-bg` | `#141413` | Primary pill CTA background |
| `--accent` | `#FAD7C4` | SVG or CSS accent |

## 2. Typography (`Kit #001`)
- **Display:** `Instrument Serif` — `font-weight: 400`, `letter-spacing: -0.02em`, `line-height: 1.08`
- **Body:** `Plus Jakarta Sans` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `JetBrains Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** A centered 45rem column holds the headline, prompt pill, three starter buttons, and inline brief. The bottom navigation links to Method, For practices, and Privacy.
- **Visual Anchor:** Two overlapping CSS radial gradients in peach and cream (#FFF6D6) blur behind the white prompt form. The inline brief has a solid reading surface.
- **Responsive Breakpoints:** The prompt input can shrink independently of the submit button. Starter buttons and footer links wrap, and long prompt text wraps in the preview.
- **Interaction** Selecting a starter fills the prompt and displays its prepared architectural brief. Submitting a custom prompt uses a local brief scaffold. The footer opens studio information and explains how project notes are handled.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — The prompt is the central interaction and the footer stays compact.
- **Typography & Hierarchy:** `24/25` — The italic close reinforces the editorial tone. The narrow layout allows the title to wrap.
- **Surface, Scrim & Contrast:** `24/25` — The form and brief use solid reading surfaces. Small footer links are the quietest element.
- **Domain & Conversion Fit:** `23/25` — Three architectural prompts provide distinct examples. Custom input uses a fixed brief structure.
- **Total Score:** `96/100`
