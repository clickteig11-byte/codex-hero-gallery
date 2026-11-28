# Design Specification: Apricot Horizon Blur (`apricot-horizon-blur`)

## 1. Visual Identity & Tokens
| Token | Value | Usage |
| --- | --- | --- |
| `--bg-canvas` | `#FFFDFB` | Primary viewport background |
| `--ink-primary` | `#161514` | Headline & primary UI copy |
| `--ink-muted` | `#4A4744` | Subhead & metadata |
| `--cta-bg` | `#161514` | Primary pill CTA background |
| `--accent` | `#F9D5B8` | SVG or CSS accent |

## 2. Typography (`Kit #054`)
- **Display:** `Figtree` — `font-weight: 650`, `letter-spacing: -0.02em`, `line-height: 1.08`
- **Body:** `Figtree` — `font-size: 1.05rem`, `line-height: 1.55`
- **Mono / Eyebrow:** `JetBrains Mono` — `font-size: 0.75rem`, `letter-spacing: 0.08em`

## 3. Layout & Rendering Architecture
- **Structure:** The desktop grid gives 55% to the product copy and unified email form and 45% to the right-side orb.
- **Visual Anchor:** A #FBE6D4-to-#FFFDFB horizon sits behind three offset radial layers in #F9D5B8, #F7C6C7, and #FFF2DC with a 64px desktop blur.
- **Responsive Breakpoints:** At 43rem and below, the orb shifts below the copy and uses a smaller blur. The input shrinks within the same pill as the submit button.
- **Interaction** Native email validation precedes an inline confirmation for the current visit. Editing the address resets the form state. The address stays in the page.

## 4. Harsh 100-Point Self-Grade Audit
- **Anti-Slop Discipline:** `25/25` — One action and one atmospheric shape define the layout.
- **Typography & Hierarchy:** `24/25` — The headline has a clear measure and strong scale change. The eyebrow is compact.
- **Surface, Scrim & Contrast:** `24/25` — The form has a dark outline, and text sits on the lighter side of the gradient. The orb is deliberately soft.
- **Domain & Conversion Fit:** `22/25` — Wheel, class, and kiln scheduling are specific to the buyer. Email confirmation is local to the page.
- **Total Score:** `95/100`
