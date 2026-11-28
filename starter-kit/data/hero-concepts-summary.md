# Approved Pure-Code Hero Page Directions (Expanded 188-Concept Edition)

> Source Google Doc ID: `1KVV0Rs9K_0eD2r9WaC5Ni_i52FtoRApJPGI0Bg46yiU` (Folder: `Hero Library Raw Assets`)

Approved Pure-Code Hero Page Directions
This document catalogs the 11 approved light-mode, pure-code hero page directions selected from the comprehensive 15-concept design review. Each layout detailed herein is engineered to be buildable strictly using native front-end web technologies—HTML, CSS, inline SVG elements, and lightweight React or Canvas gradients. None of these concepts rely on heavy 3D asset renders, stock photography, external media libraries, or third-party brand logos. Additionally, this guide outlines global architectural guardrails and explicitly catalogs the 4 rejected layout patterns to maintain high craft standards for future production builds.
Global Pure-Code Guardrails
* Light-Mode First Canvases: All canvases must strictly utilize light, atmospheric backgrounds ranging from warm sand, alabaster, and ivory to crisp pure white (#FFFFFF to #F3ECE1).
* Pure-Code Rendering Only: Visual interest must be driven exclusively through CSS radial-gradient and linear-gradient declarations paired with CSS filter: blur(), clean inline <svg> paths, circles, vector ribbons, and high-craft HTML/CSS UI components.
* Zero External Visual Dependencies: Strictly avoid third-party raster assets, hardware mockups, stock photography, 3D render pipelines, or corporate brand iconography.
The 11 Approved Hero Directions
#1 Warm Sand Aura Prompt

* Layout Structure: Full-viewport centered single-column stack (max-width: 720px) with generous vertical breathing room, display headline and 1-line subtitle positioned directly above a pill-shaped prompt input bar, anchored by a minimal 3-link footer near the viewport bottom.
* Color Tokens: Canvas #F3ECE1 (Warm Sand); Primary Text #1A1917; Muted Text #6E6A63; Prompt Surface #FFFFFF; Primary CTA #141413 with #FFFFFF label; Aura Glow #FAD7C4 (Peach) and #FFF6D6 (Warm Cream).
* CSS / SVG Build Notes: Position two overlapping absolute div layers behind the central prompt bar using radial-gradient fills (#FAD7C4 left, #FFF6D6 right) paired with filter: blur(80px) and pointer-events: none. Style the central prompt container with border-radius: 9999px and box-shadow: 0 12px 32px rgba(26, 25, 23, 0.06), embedding an inline dark pill submit button (border-radius: 9999px).
#2 Pure White SVG Ribbon

* Layout Structure: Centered editorial stack set upon an open pure white canvas featuring a 2-line display serif headline, a 1-line sans subtitle, dual side-by-side pill CTAs (solid primary alongside a hairline secondary border), and a full-bleed sweeping ribbon graphic occupying the lower third.
* Color Tokens: Canvas #FFFFFF; Primary Text #141414; Muted Text #5A5A5E; Primary CTA #0D0D0D; Secondary CTA Border #D4D4D8; Ribbon Gradient Stops #D9D2FF (Soft Lavender), #C9EEFF (Ice Blue), #E0F7F4 (Pale Mint).
* CSS / SVG Build Notes: Render the bottom wave structure via an inline <svg viewBox="0 0 1440 360" preserveAspectRatio="none"> containing 2 to 3 overlapping cubic Bézier <path> ribbons. Fill paths with semi-transparent <linearGradient> definitions (opacity: 0.45–0.65, mix-blend-mode: multiply or layered alpha channels) so visual intersections deepen naturally without using raster assets.
#4 Dot Matrix Command Bar

* Layout Structure: Centered productivity tool layout featuring a tight-tracked geometric sans headline, a 2-line subtitle, a floating command-palette input bar complete with a ⌘K keyboard shortcut badge, and a horizontal row of 3 pill quick-action chips directly underneath.
* Color Tokens: Canvas #FBFBFC; Dot Pattern #D4D7DD; Primary Text #141619; Muted Text #525866; Input Surface #FFFFFF; Border #E2E5EC; Chip Icon/Text #3F4451.
* CSS / SVG Build Notes: Generate the corner dot matrix background using pure CSS: background-image: radial-gradient(#D4D7DD 1.25px, transparent 1.25px); background-size: 16px 16px;. Combine this with a CSS mask-image: radial-gradient(circle at top right, black 0%, transparent 60%) (and a mirrored layer for the bottom-left) to transition dots smoothly into the clean center canvas.
#7 Apricot Horizon Blur

* Layout Structure: Asymmetric 2-column split (55% left column copy and email capture, 45% right atmospheric glow orb). The left column aligns the display headline, a 2-line subtitle, and a unified pill email capture form (Enter your email text field + dark Get started pill button).
* Color Tokens: Top Horizon Gradient #FBE6D4 fading to #FFFDFB; Primary Text #161514; Muted Text #4A4744; Form Border #3D3A37; Primary CTA #161514; Orb Accents #F9D5B8, #F7C6C7, and #FFF2DC.
* CSS / SVG Build Notes: Apply a full-bleed top-to-bottom background gradient using linear-gradient(180deg, #FBE6D4 0%, #FFFDFB 55%) on the hero container. Construct the right atmospheric element using 2 to 3 nested, offset div nodes styled with border-radius: 50%, pastel radial-gradient fills, and filter: blur(64px).
#8 Ivory Dual SVG Waves

* Layout Structure: Centered architectural editorial layout consisting of a 2-line bold sans headline, a 3-line centered subtitle, a single dark pill CTA (Get started), and delicate dual-line overlapping wave contour strokes anchored along the bottom viewport edge.
* Color Tokens: Canvas #FAF8F4 (Ivory); Primary Text #191917; Muted Text #4F4E4A; Primary CTA #1C1C1A; Wave Stroke 1 #8AA298 (Muted Sage); Wave Stroke 2 #C8B8A2 (Warm Taupe).
* CSS / SVG Build Notes: Embed an inline <svg> pinned to position: absolute; bottom: 0; width: 100%; with 2 to 3 thin (stroke-width: 1.5) cubic Bézier <path> elements using fill="url(#softTint)" at 0.12 opacity in sage and taupe tones. Maintain stroke opacities between 0.55 and 0.75 for precise line quality.
#9 Concentric Hairline Ripple

* Layout Structure: Minimal top navigation bar (wordmark on left, 3 text links on right) positioned above a centered hero stack (2-line headline, 2-line subtitle, solid black pill CTA) framed by fine concentric hairline rings radiating from the exact center of the viewport.
* Color Tokens: Canvas #FFFFFF; Primary Text #121417; Muted Text #4B515B; Primary CTA #0B0B0C; Ring Stroke #E5E7EB fading to transparent at outer boundary radii.
* CSS / SVG Build Notes: Render 12 to 16 concentric <circle> vector paths within a centered, absolute <svg> container (fill="none", stroke="#E5E7EB", stroke-width="1"). Mask the layer with mask-image: radial-gradient(circle, rgba(0,0,0,0.85) 20%, transparent 72%) to ensure outer ring strokes dissolve seamlessly into the white canvas.
#10 Sky Glow Segmented Tabs

* Layout Structure: Complete SaaS application header (brand mark, 4 centered navigation links, dark Get Started CTA + Sign In), centered headline and subtitle, a 3-option pill segmented tab switcher (Analytics | Workflows | Team), and an elevated UI preview card below displaying live metrics (24,892, +12.4%) alongside an SVG sparkline chart.
|---|#FAFBFD; Top Sky Glow #D9EEFF; Primary Text #0F172A; Muted Text #475569; Active Tab/CTA #263042; Positive Delta #16A34A; Chart Stroke #4F46E5 / #3B82F6.
* CSS / SVG Build Notes: Position a top-centered glow element via radial-gradient(ellipse at 50% 0%, #D9EEFF 0%, transparent 60%) on the main wrapper. Build the tab control using display: inline-flex; padding: 4px; border-radius: 9999px; border: 1px solid #E2E8F0; and construct the preview card's line chart as a responsive inline <svg> with a matching <linearGradient> area fill.
#11 Editorial Serif & Mono

   * Layout Structure: Pure typographic hero layout completely devoid of decorative graphic layers: features a centered uppercase monospaced pill eyebrow badge, a large 2-line high-contrast editorial serif headline, a 1-line clean sans subtitle, and a single solid black pill CTA.
   * Color Tokens: Canvas #F3EFE6 (Warm Parchment); Primary Text #1A1816; Muted Text #4A4640; Eyebrow Border #C9C2B6; Primary CTA #0C0C0B.
   * CSS / SVG Build Notes: Requires zero SVG rendering or blur filters. Execution relies on pure CSS typography and whitespace hierarchy: monospace eyebrow badge (font-size: 0.75rem; letter-spacing: 0.1em; border: 1px solid #C9C2B6; border-radius: 9999px; padding: 6px 14px;), high-contrast display serif (line-height: 1.08; letter-spacing: -0.025em;), and ample section padding (padding: 120px 24px).
#12 Emerald Horizon Chat Preview

   * Layout Structure: Centered top navigation links with a right-aligned outlined Subscribe button; centered 2-line bold headline, 2-line subtitle, emerald green pill CTA (Get Started Free →), and a cropped bottom UI card previewing an AI chat exchange (user prompt bubble, AI response container with AI badge, and input composer field).
   * Color Tokens: Canvas #FFFFFF; Bottom Horizon Glow #E6F7EE; Primary Text #111827; Muted Text #4B5563; Emerald CTA #159E68; User Bubble #EEF1F5; AI Bubble #ECFDF3.
   * CSS / SVG Build Notes: Apply a bottom background glow utilizing radial-gradient(ellipse 90% 45% at 50% 100%, #E6F7EE 0%, transparent 70%). Build the chat preview component using standard HTML flexbox containers styled with border: 1px solid #E5E7EB, border-bottom: none, and border-radius: 16px 16px 0 0 pinned flush to the lower edge.
#13 Alabaster Asymmetric Glow

   * Layout Structure: Minimal top navbar (Brand name left, 4 text links right) positioned over an asymmetric 2-column hero: left-aligned 3-line bold sans headline, 2-line subtitle, solid black pill CTA alongside an inline text link (Learn more ↗), balanced on the right by a soft organic amber/ochre glow orb.
   * Color Tokens: Canvas #F7F5F0 (Alabaster); Primary Text #181715; Muted Text #524F4A; Primary CTA #0D0D0C; Glow Orb #E7C08D (Ochre) and #F2D5B0 (Warm Sand).
   * CSS / SVG Build Notes: Absolute position an elliptical container (width: 340px; height: 280px; border-radius: 50%; transform: rotate(-18deg);) in the right column using background: radial-gradient(circle, #E5BC87 0%, #F2D8B6 55%, transparent 75%); filter: blur(48px); to generate an atmospheric studio-lighting effect.
#15 Warm Cream Amber Ribbon

   * Layout Structure: Asymmetric 2-column split: left column includes a muted eyebrow label (Design Studio or Platform), a 3-line tight-tracked bold sans headline, a 2-line subtitle, and a high-contrast cobalt-blue pill CTA (Get started for free >); right column features a vertical spiraling translucent amber SVG ribbon spanning from top to bottom.
   * Color Tokens: Canvas #FBF9F5 (Warm Cream); Primary Text #1A1917; Muted Text #57534E; Primary CTA #0066CC (Cobalt Blue); Ribbon Gradient Stops #F29F4B (Amber), #E8C088 (Sand), and #D8CFC2 (Muted Taupe).
   * CSS / SVG Build Notes: Construct the vertical ribbon assembly using an inline <svg> containing 2 to 3 layered <path> segments (separating foreground and background fold curves) filled with <linearGradient> instances varying from opacity: 0.85 on front loops to opacity: 0.35 on receding curves.
Batch 2: 17 Approved Pure-Code Hero Directions
#1 Top-Arc Sunrise Wash

   * Layout Structure: Centered 4-link minimal top nav (Features  Pricing  About  Contact) sitting inside a warm top sunrise arc, centered 1-line bold sans headline ("Design that moves as fast as you."), 1-line subtitle, and single solid black pill CTA (Get Started Free).
   * Color Tokens: Canvas #FFFFFF; Top Arc Glow #FDE8C8 (Warm Apricot) + #FCE0D2 (Soft Peach); Primary Text #161616; Muted Text #525252; Primary CTA #0A0A0A.
   * CSS / SVG Build Notes: Render the top arc with radial-gradient(ellipse 75% 48% at 50% 0%, #FDE8C8 0%, #FCE0D2 38%, transparent 72%) on a pointer-events: none header backdrop.
#3 Warm Linen Command Pill

   * Layout Structure: Centered pure-typography + command-bar stack on warm linen: uppercase tracked eyebrow (INTRODUCING THE STUDIO), 2-line high-contrast editorial serif headline, 1-line subtitle, and an elevated white pill search/command input (Search or ask anything... with ⌘ K keycap badge).
   * Color Tokens: Canvas #F5F1E8 (Warm Linen); Primary Text #181715; Muted Text #4E4B45; Input Surface #FFFFFF; Keycap Surface #F3EFE6; Keycap Border #D9D2C5.
   * CSS / SVG Build Notes: Zero decorative SVG. Use box-shadow: 0 10px 28px rgba(24, 23, 21, 0.06) on the pill input (border-radius: 9999px) and style the ⌘ K badge as a <kbd> element with border-radius: 8px; border: 1px solid #D9D2C5;.
#4 Mint & Sky Prompt Bar

   * Layout Structure: Minimal top navbar (Aura left, 3 links right), centered 2-line bold geometric headline, 2-line subtitle, wide rounded-rectangle prompt bar with circular black arrow submit button, and 3 inline prompt suggestion links underneath.
   * Color Tokens: Canvas #F9FBFD; Center Aura #D8F5EA (Mint) + #D7ECFF (Sky Blue); Primary Text #0F172A; Muted Text #334155; Input Surface #FFFFFF; Border #DCE3EC; Submit Button #0B0F17.
   * CSS / SVG Build Notes: Layer two soft blurred radial blobs behind the hero copy (filter: blur(90px), mint left, sky blue right). Style the prompt container with border-radius: 14px and a 36px × 36px circular submit button on the right.
#5 Alabaster SVG Waveform

   * Layout Structure: Centered calm editorial stack on warm alabaster: 2-line bold sans headline ("A simpler way to build and think."), 1-line subtitle, single black pill CTA (Get Started), and 3–4 intersecting multi-frequency SVG sine waveforms spanning full-width at the bottom.
   * Color Tokens: Canvas #F7F5F0 (Alabaster); Primary Text #1A1917; Muted Text #4F4C46; Primary CTA #0D0D0C; Wave Strokes #2B2A27, #7A756C, #D6C5AA.
   * CSS / SVG Build Notes: Use an inline <svg viewBox="0 0 1440 240" preserveAspectRatio="none"> pinned to the bottom with 3–4 smooth cubic Bézier <path> strokes (fill="none", stroke-width="1.5" to "2") in charcoal, warm gray, and sand.
#6 Diagonal Sage & Sky Ribbon

   * Layout Structure: Centered 3-link top nav (Features  Pricing  Docs), left-aligned 2-line bold headline ("Simplifying how you build for the web."), 3-line subtitle, black pill CTA (Get started), secondary underlined text links, and a sweeping diagonal translucent ribbon rising from bottom-left to top-right.
   * Color Tokens: Canvas #FFFFFF; Primary Text #18191B; Muted Text #4A4D52; Primary CTA #141517; Ribbon Gradient #9CC5A1 (Sage) to #B8D8EB (Sky Blue).
   * CSS / SVG Build Notes: Render 2 overlapping diagonal <path> bands in a full-bleed background <svg> (pointer-events: none; z-index: 0;) with linearGradient fills at 0.45–0.65 opacity so overlapping curves create natural depth.
#7 Warm Sand Toggle Preview

   * Layout Structure: Top navbar (design.io left, 3 links right), centered tracked eyebrow (INTRODUCING THE STUDIO), 2-line editorial serif headline, 1-line subtitle, interactive pill toggle (Editor | Preview), and a crisp white article preview card below.
   * Color Tokens: Canvas #F4F0E8 (Warm Sand); Primary Text #181715; Muted Text #4F4C46; Toggle Active #161514; Card Surface #FFFFFF; Card Border #E5E1D8.
   * CSS / SVG Build Notes: Build the Editor | Preview segmented toggle with border: 1.5px solid #181715; border-radius: 9999px; padding: 3px; and toggle state via React/JS to swap the preview card between raw markdown/editor view and formatted article preview.
#8 Periwinkle Haze Waitlist

   * Layout Structure: Centered minimalist waitlist hero: 2-line bold sans headline ("A simpler way to capture thought."), 1-line subtitle, and a unified pill email capture bar (Enter your email... + black Join waitlist pill button) floating over a soft dual-tone haze.
   * Color Tokens: Canvas #FAFAFC; Left Haze #DDE1FF (Soft Periwinkle); Right Haze #FFF4DC (Warm Cream); Primary Text #141518; Muted Text #52555E; Primary CTA #0D0D0F.
   * CSS / SVG Build Notes: Position two large radial-gradient blurs (filter: blur(100px)) side-by-side behind the centered content block. Wrap the email input and submit button inside a single border-radius: 9999px; background: #FFFFFF; border: 1px solid #E2E4EA; container.
#9 Ivory Radial Grid Fade

   * Layout Structure: Centered studio hero over an ivory graph-paper grid: bold 1-line 3-word headline ("Design. Build. Ship."), 3-line centered subtitle, and dual pill CTAs (solid black Get Started + outlined Learn More).
   * Color Tokens: Canvas #FAF8F4 (Ivory); Grid Lines #E7E2D8; Primary Text #181715; Muted Text #4A4742; Primary CTA #111110; Secondary Border #3F3D39.
   * CSS / SVG Build Notes: Create the subtle grid with background-image: linear-gradient(to right, #E7E2D8 1px, transparent 1px), linear-gradient(to bottom, #E7E2D8 1px, transparent 1px); background-size: 40px 40px; and apply mask-image: radial-gradient(ellipse 65% 65% at 50% 50%, black 35%, transparent 80%) so edges dissolve smoothly.
#10 Warm Cream Prompt Drawer

   * Layout Structure: Centered AI builder hero on warm cream: 2-line bold sans headline ("What would you like to build today?"), 1-line subtitle, and a tall docked prompt drawer anchored at the bottom with placeholder text, send icon, 3 pill suggestion chips, and mic/attachment icons.
   * Color Tokens: Canvas #F8F5EE (Warm Cream); Primary Text #161514; Muted Text #4D4A44; Drawer Surface #FFFFFF; Drawer Border #DCD6CA; Chip Surface #F5F2EB.
   * CSS / SVG Build Notes: Style the bottom drawer with border-radius: 16px 16px 0 0; border: 1px solid #DCD6CA; border-bottom: none; box-shadow: 0 -4px 24px rgba(22, 21, 20, 0.04); and lay out the suggestion chips and utility icons with Flexbox.
#12 Warm Sand Horizon Band

   * Layout Structure: Centered 3-link minimal top nav (Articles  Spaces  About), centered 2-line editorial serif headline ("Gathering the pieces of an intentional life."), 2-line subtitle, single black pill CTA (Begin now), and a soft peach-to-cream horizon gradient strip anchored across the bottom edge.
   * Color Tokens: Canvas #F6F2EB (Warm Sand); Primary Text #191816; Muted Text #4A4742; Primary CTA #0D0D0C; Bottom Band #F9D6C1 fading into #F9EBD9.
   * CSS / SVG Build Notes: Add a height: 96px bottom horizon strip using linear-gradient(90deg, #F9D6C1 0%, #F9EBD9 100%) with a soft top edge mask-image or linear-gradient(180deg, transparent 0%, #F9D6C1 100%) to evoke a calm sunrise band.
#13 Alabaster Search-First Hero

   * Layout Structure: Centered 4-link top nav (Features  Pricing  About  Contact), 2-line bold geometric sans headline ("Discover your next favorite thing."), 1-line subtitle, and a prominent white pill search bar with magnifying-glass icon and circular black arrow button.
   * Color Tokens: Canvas #F6F3EC (Alabaster); Primary Text #1A1917; Muted Text #4A4742; Search Surface #FFFFFF; Border #DED8CC; Submit Circle #141413.
   * CSS / SVG Build Notes: Zero decorative SVG. Focus on generous vertical spacing and tactile elevation: border-radius: 9999px; box-shadow: 0 8px 24px rgba(26, 25, 23, 0.06); padding: 8px 8px 8px 24px;.
#14 Pastel Corner SVG Arcs

   * Layout Structure: Minimal top navbar (3 links left, Primary action right), centered 2-line bold headline ("Create without boundaries."), 1-line subtitle, bright blue pill CTA (Get Started for Free), framed by two large thick-stroke quarter-circle arcs in the bottom-left and bottom-right corners.
   * Color Tokens: Canvas #FAFBF9; Primary Text #14181F; Muted Text #4B525E; Primary CTA #006EE6 (Cobalt Blue); Left Arc #BFD9FF; Right Arc #C3EEDC.
   * CSS / SVG Build Notes: Place two position: absolute; bottom: 0; inline <svg>s (or CSS border-radius: 50%; border: 64px solid #BFD9FF;) cropped to the bottom-left and bottom-right corners with overflow: hidden on the hero section.
#16 Soft Sage Asymmetric Ribbon

   * Layout Structure: Minimal top navbar (AURA wordmark left, 4 links right), left-aligned 2-line bold sans headline ("Design that feels natural."), 2-line subtitle, black pill CTA (Get Started →), balanced by a translucent sage-and-sand double-wave SVG ribbon sweeping across the bottom-right corner.
   * Color Tokens: Canvas #F7F6F2; Primary Text #181917; Muted Text #4D4F4A; Primary CTA #0D0E0C; Ribbon Tones #A3B8A6 (Soft Sage) + #DEC7AC (Warm Sand).
   * CSS / SVG Build Notes: Render 2–3 overlapping cubic Bézier <path> ribbons in a bottom-right <svg> (opacity: 0.55–0.75) with subtle linearGradient fills in sage green and warm sand.
#17 Minimal Live Action Bar

   * Layout Structure: Ultra-minimal top navbar (Abstract left, Docs  Pricing right) on pure white, centered 2-line bold headline ("Build anything you can describe."), 1-line subtitle, and a floating white pill action bar with a glowing green live-status dot, prompt text, and black Run pill button.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141517; Muted Text #4B4E54; Bar Border #E2E5E9; Live Dot #34D399 (with soft #A7F3D0 glow); Run Button #09090B.
   * CSS / SVG Build Notes: Add a subtle pulse/halo around the live status dot using box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.22);. Keep the canvas completely clean white with zero background gradients.
#18 Warm Stone Radial Spotlight

   * Layout Structure: Minimal top navbar (work  about  services left, get in touch right), centered 2-line editorial serif headline ("Crafting digital simplicity."), 1-line subtitle, black pill CTA (Start a Project), and a minimal bottom footer bar (Scroll to explore → center, social  about  links right) framed by a soft center-bright radial spotlight.
   * Color Tokens: Outer Stone #EDE9DF; Center Spotlight #FCFBF8; Primary Text #181715; Muted Text #4E4B45; Primary CTA #141413.
   * CSS / SVG Build Notes: Achieve the studio vignette purely in CSS with background: radial-gradient(circle at 50% 48%, #FCFBF8 0%, #F4F0E8 45%, #EAE5DA 100%);—zero extra DOM elements or SVGs needed.
#19 Ice White 3-Step Progress

   * Layout Structure: Centered ultra-clean hero on ice white: uppercase 2-line bold headline ("DESIGNING THE FUTURE"), 1-line subtitle, black pill CTA (Get Started), and a horizontal 3-step progress stepper (DISCOVER — CREATE — LAUNCH) anchored below.
   * Color Tokens: Canvas #F7F9FB (Ice White); Primary Text #111827; Muted Text #4B5563; Primary CTA #09090B; Active Step #111827; Inactive Step & Line #CBD5E1.
   * CSS / SVG Build Notes: Build the 3-step stepper with Flexbox (align-items: center; justify-content: space-between;) and 1px solid #CBD5E1 connector lines between 10px × 10px circular step dots.
#20 Ivory Diagonal Gradient Wash

   * Layout Structure: Centered typographic hero over a subtle diagonal warm-to-cool wash: 2-line bold tight-tracked headline ("The future of thoughtful design."), 2-line subtitle, and a unified pill waitlist form (Enter your email address + black Get early access pill button).
   * Color Tokens: Diagonal Left #FBEFE2 (Warm Apricot Tint); Center #FAF9F6 (Ivory); Diagonal Right #EBF3FA (Cool Ice Blue Tint); Primary Text #161615; Muted Text #3E3D3A; Primary CTA #111110.
   * CSS / SVG Build Notes: Apply a single full-bleed CSS linear-gradient(125deg, #FBEFE2 0%, #FAF9F6 50%, #EBF3FA 100%) on the hero container and style the waitlist form with a double-pill border (padding: 4px; border: 1px solid #DCD8D0; border-radius: 9999px; background: #FFFFFF;).
Batch 3: 16 Approved Pure-Code Hero Directions
#2 Pale Lemon Radial Glow
   * Layout Structure: Centered minimalist hero stack with generous top/bottom whitespace, bold sans headline, 1–2 line subtitle, and single dark pill CTA centered over a soft pale lemon radial glow.
   * Color Tokens: Canvas #FFFFFF; Center Glow #FEF9D7 (Pale Lemon) fading to transparent; Primary Text #171717; Muted Text #525252; Primary CTA #111111.
   * CSS / SVG Build Notes: Apply a centered radial-gradient(circle at 50% 45%, #FEF9D7 0%, rgba(254, 249, 215, 0.4) 40%, transparent 72%) behind the headline block (pointer-events: none).
#9 Left-Edge Apricot S-Curve
   * Layout Structure: Asymmetric hero with copy and CTA anchored to the right/center-right, balanced by a tall sweeping apricot S-curve SVG ribbon hugging the left viewport edge.
   * Color Tokens: Canvas #FAF8F4; Primary Text #191816; Muted Text #4F4C46; Primary CTA #141413; S-Curve Gradient #FAD4B8 (Apricot) to #FCE8D5 (Warm Cream).
   * CSS / SVG Build Notes: Render an inline <svg> pinned left: 0; top: 0; height: 100%; with a smooth cubic Bézier <path> filled with a vertical linearGradient at 0.75 opacity.
#10 Bold Cobalt Underline
   * Layout Structure: Centered typographic hero with a high-impact sans headline featuring an accented keyword underlined by a thick cobalt-blue SVG/CSS stroke, 1-line subtitle, and matching dark or cobalt pill CTA.
   * Color Tokens: Canvas #FFFFFF; Primary Text #111827; Muted Text #4B5563; Cobalt Accent #0057FF; Primary CTA #0057FF.
   * CSS / SVG Build Notes: Wrap the target headline keyword in <span class="relative inline-block"> with an absolute bottom <svg> or ::after bar (height: 6px; border-radius: 9999px; background: #0057FF;).
#12 Split Header & Bottom Gradient
   * Layout Structure: Split top navbar (brand mark left, nav links + CTA right), centered headline and subtitle in the upper-middle fold, and a smooth full-width pastel gradient wash anchored along the bottom edge.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141517; Muted Text #4E5259; Primary CTA #111113; Bottom Wash #E8F3FF (Ice Blue) to #F5EBDD (Warm Sand).
   * CSS / SVG Build Notes: Position a height: 140px bottom backdrop using linear-gradient(180deg, transparent 0%, #E8F3FF 60%, #F5EBDD 100%) with pointer-events: none.
#14 Ice White Center Spotlight
   * Layout Structure: Centered single-column SaaS/studio hero on a cool ice-white canvas with a bright pure-white center spotlight, tight-tracked headline, 2-line subtitle, and solid dark pill CTA.
   * Color Tokens: Outer Canvas #F1F5F9 (Ice White); Center Spotlight #FFFFFF; Primary Text #0F172A; Muted Text #475569; Primary CTA #0F172A.
   * CSS / SVG Build Notes: Pure CSS background vignette: background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F8FAFC 45%, #F1F5F9 100%);.
#15 Overlapping Pastel SVG Pills
   * Layout Structure: Centered or asymmetric hero copy framed by 2–3 large, soft-opacity overlapping pill/capsule shapes rendered in inline SVG along one side or behind the focal area.
   * Color Tokens: Canvas #FCFBF8; Primary Text #18181B; Muted Text #52525B; Primary CTA #18181B; Pastel Pills #DCEEFF (Sky), #E4F5EC (Mint), #FCE8D8 (Peach).
   * CSS / SVG Build Notes: Use inline <svg> <rect rx="999" ry="999"> elements rotated -15deg to 15deg with opacity: 0.45–0.6 and mix-blend-mode: multiply.
#16 Editorial Newsletter Hero
   * Layout Structure: Clean publication-style centered stack with a serif headline, 2-line editorial deck, inline pill email subscription input (Enter your email + Subscribe pill CTA), and subtle subscriber/frequency note below.
   * Color Tokens: Canvas #FAF7F2 (Warm Paper); Primary Text #1A1816; Muted Text #57534E; Input Surface #FFFFFF; Border #D6D0C4; Primary CTA #141413.
   * CSS / SVG Build Notes: Zero decorative graphics; rely on editorial serif hierarchy (line-height: 1.08; letter-spacing: -0.02em;) and a max-width: 460px pill form container.
#19 Pill-Highlighted Keyword
   * Layout Structure: Centered bold sans headline where one key phrase is wrapped inside a soft pastel pill highlight (border-radius: 9999px or 12px), paired with a 1–2 line subtitle and dual pill CTAs.
   * Color Tokens: Canvas #FFFFFF; Primary Text #111827; Muted Text #4B5563; Keyword Pill Surface #E6F4EA (Mint) or #FEF3C7 (Warm Butter); Primary CTA #111827.
   * CSS / SVG Build Notes: Style the inline keyword <span> with padding: 2px 14px; border-radius: 9999px; background-color: #E6F4EA; display: inline-block;.
#20 (Refined) Ivory Serif, Sage Glow & SVG Geometry
   * Layout Structure: Asymmetric 2-column split on warm ivory: left-aligned editorial serif headline, 2-line sans subtitle, and dark pill CTA; balanced on the right by a refined abstract SVG geometric composition of quarter-circles, arcs, and 1px hairlines layered over a soft pale-sage radial glow.
   * Color Tokens: Canvas #FAF8F4 (Ivory); Primary Text #191815; Muted Text #4F4C46; Primary CTA #141413; Right Glow #D8E5DC (Pale Sage) + #F5EFE4 (Warm Cream); SVG Geometry Fills/Strokes #C9D9CE (Muted Sage Fill, 0.35 opacity) + #8FA395 / #C4BEB3 (1px hairline strokes).
   * CSS / SVG Build Notes: Place a soft radial-gradient(circle, #D8E5DC 0%, #F5EFE4 55%, transparent 75%) (filter: blur(56px)) behind an inline <svg viewBox="0 0 420 420"> on the right column containing clean geometric <path> quarter-circles, concentric arc segments, and stroke-width="1" hairline dividers.
Chosen Variant: #20B — Full-Width Bottom SVG Panorama
   * Layout Structure: Centered upper-half stack on a warm ivory canvas featuring an editorial charcoal serif headline, crisp subtext, and a forest-green pill CTA, anchored along the bottom edge by a full-width translucent geometric SVG panorama (quarter-circles, arcs, and 1px hairlines) layered over a soft pale-sage radial glow.
   * Color Tokens: Canvas #F9F8F6 (Warm Ivory); Primary Text #1C1917 (Editorial Charcoal); Primary CTA #15803D (Forest Green) with #FFFFFF label; Bottom Panorama Fills/Strokes Sage, Warm Sand, and Ochre (0.35–0.65 opacity + 1px hairlines) over a Pale-Sage radial glow.
   * CSS / SVG Build Notes: Center the upper copy block (max-width: 720px; text-align: center;) above a full-bleed bottom <svg viewBox="0 0 1440 320" preserveAspectRatio="none"> pinned to bottom: 0; width: 100%; containing translucent sage, warm-sand, and ochre <path> quarter-circles, concentric arcs, and stroke-width="1" hairlines over a radial-gradient pale-sage backdrop (filter: blur(64px)).
#21 Blush Diagonal Wash
   * Layout Structure: Centered or left-aligned minimal hero over a soft diagonal blush-to-ivory gradient wash, with bold tight-tracked headline, 2-line subtitle, and solid charcoal pill CTA.
   * Color Tokens: Diagonal Start #FCE8E6 (Soft Blush); Diagonal End #FAF8F4 (Ivory); Primary Text #1A1716; Muted Text #524B49; Primary CTA #171413.
   * CSS / SVG Build Notes: Single CSS background rule: background: linear-gradient(135deg, #FCE8E6 0%, #FDF4F2 42%, #FAF8F4 100%);.
#22 Warm Sand Join Pill
   * Layout Structure: Centered community/early-access hero on warm sand: compact bold headline, 1-line subtitle, and a high-contrast pill waitlist/join bar (Your email + Join button) with generous surrounding whitespace.
   * Color Tokens: Canvas #F3ECE1 (Warm Sand); Primary Text #1A1917; Muted Text #5C574F; Pill Surface #FFFFFF; Border #DDD5C7; Primary CTA #141413.
   * CSS / SVG Build Notes: Style the form wrapper as display: flex; border-radius: 9999px; padding: 4px; background: #FFFFFF; border: 1px solid #DDD5C7; max-width: 420px;.
#23 Faint Plus-Sign Grid
   * Layout Structure: Centered developer/tool hero over a crisp off-white background patterned with ultra-faint + crosshairs, bold geometric sans headline, 2-line subtitle, and solid black pill CTA.
   * Color Tokens: Canvas #FAFAFB; Plus-Sign Stroke #E2E4E9; Primary Text #141518; Muted Text #4E525B; Primary CTA #0D0D0F.
   * CSS / SVG Build Notes: Tile a tiny inline SVG data-URI (24px × 24px containing a centered #E2E4E9 + path) as background-image combined with mask-image: radial-gradient(circle at 50% 45%, black 30%, transparent 78%).
#26 Top-Right Amber Arc
   * Layout Structure: Minimal top navbar, left-aligned or centered hero copy + CTA, accented by a large soft-edged warm amber quarter-circle arc anchored in the top-right corner.
   * Color Tokens: Canvas #FFFDF9; Primary Text #181614; Muted Text #524D47; Primary CTA #141311; Top-Right Arc #F7D7A8 (Warm Amber) fading to #FCECD4.
   * CSS / SVG Build Notes: Position a position: absolute; top: -180px; right: -180px; width: 520px; height: 520px; border-radius: 50%; element with radial-gradient fill and filter: blur(40px) inside an overflow: hidden hero wrapper.
#27 Wide Eyebrow & Dual Pills
   * Layout Structure: Centered pure-typography hero with a wide-tracked uppercase eyebrow (letter-spacing: 0.16em), bold 2-line sans headline, 1-line subtitle, and dual side-by-side pill CTAs (solid primary + outlined secondary).
   * Color Tokens: Canvas #FAF9F6; Primary Text #141413; Muted Text #52504C; Eyebrow #6E6B65; Primary CTA #141413; Secondary Border #D4D0C8.
   * CSS / SVG Build Notes: Zero SVG/blur elements; use gap: 12px flex row for the dual pill buttons (border-radius: 9999px; padding: 12px 24px;).
#28 Mint-to-Sand Horizon
   * Layout Structure: Centered calm hero with bold sans headline, 2-line subtitle, and solid dark pill CTA resting above a soft horizontal mint-to-warm-sand horizon gradient across the lower third.
   * Color Tokens: Top Canvas #FFFFFF; Left Horizon #DCF3EA (Soft Mint); Right Horizon #F7EADB (Warm Sand); Primary Text #141716; Muted Text #4B524F; Primary CTA #111312.
   * CSS / SVG Build Notes: Combine a horizontal linear-gradient(90deg, #DCF3EA 0%, #F7EADB 100%) on the lower 35% of the hero with a vertical mask-image: linear-gradient(to bottom, transparent 0%, black 100%) for a seamless fade into #FFFFFF.
#30 Lavender-Sky SVG Ribbon
   * Layout Structure: Centered or asymmetric hero copy + CTA paired with a smooth, translucent lavender-to-sky-blue double-fold SVG ribbon sweeping across the lower or right side of a pure white canvas.
   * Color Tokens: Canvas #FFFFFF; Primary Text #14151A; Muted Text #4E5260; Primary CTA #111217; Ribbon Stops #D9D2FF (Soft Lavender) + #BFE3FF (Sky Blue).
   * CSS / SVG Build Notes: Render 2 overlapping cubic Bézier <path> ribbons inside <svg viewBox="0 0 1440 360"> with linearGradient fills (opacity: 0.45–0.65) so fold intersections naturally deepen.
Explicitly Rejected Patterns & Excluded Assets
To maintain high craft execution, consistent performance, and clean codebases across future front-end hero implementations, the following 4 structural patterns evaluated during the 15-concept review are explicitly rejected:
   * #2 Vertical SVG Hairline Streams (Batch 2): Rejected thin vertical decorative hairline line-art.
   * #11 Tilted SVG Ellipse Orbits (Batch 2): Rejected thin tilted orbital ellipse line-art.
   * #15 Editorial Manifesto & Margin (Batch 2): Rejected sparse margin-caption editorial layouts.

   * Batch 3 Rejected Concepts (#1, #3, #4, #5, #6, #7, #8, #11, #13, #17, #18, #24, #25, #29): Rejected Japanese Ma bottom-right quadrant text, color swatch pill bar, drop-cap intro, overlapping pastel circles, mono launch waitlist, diagonal wedge, live status pill above H1, search pill + category tags, numbered index hairlines, right-edge gradient strip, prompt + output preview strip, scroll hairline, design token readout pill, and italic pull-quote strip.
Direction ID & Name
	Pattern Description
	Rejection Rationale
	#3 Frosted Glass Study Cards
	Overlapping translucent frosted-glass floating card stacks
	High visual clutter; creates excessive backdrop-filter GPU rendering overhead across mobile devices.
	#5 Cool Mist Cropped Sheet
	Generic cropped spreadsheet/document preview peeking from bottom
	Generic SaaS template trope; lacks distinct brand personality and breaks editorial visual hierarchy.
	#6 Warm Stone 4-Unit Bento
	4-unit modular bento grid layout contained within the hero fold
	Overcrowded hero section; forces secondary content features into the primary conversion area.
	#14 Dual Floating Feature Cards
	Symmetrical dual floating feature UI cards flanking central copy
	Visual distraction; disrupts single-column reading flow and draws attention away from primary call-to-action.
	Excluded Asset Guardrails
   * 3D Renders & Assets: Zero WebGL scenes, pre-rendered 3D objects, or isometric asset graphics.
   * Photography: Zero hardware mockups, device frames, stock photos, or lifestyle imagery.
   * Logos & Badges: Zero Apple badges, third-party partner icons, or corporate brand logos.
   * Layout Constraints: No boxed split-screen frames, Swiss grid borders, cluttered toggle arrays, or dark-mode neon/purple AI gradients.
   * Batch 2 Guardrail: Avoid thin decorative hairline/orbit line-art and sparse margin-caption editorial layouts.
   * Minimal 3D / Spline Rejected Concepts (#3 Brushed Brass Arc & Sphere, #8 Cone & Aluminum Equilibrium, #13 Aluminum Bar & Glass Prism): Avoid precarious balance/equilibrium props.

Approved Minimal 3D / Spline-Style Geometry Directions
### 1. Frosted Torus & Sand Sphere
   * Layout Structure: Centered or asymmetric editorial serif hero on warm alabaster featuring a translucent frosted torus interlocking or hovering beside a matte-sand sphere.
   * Color Tokens: Canvas #F7F5F0; Primary Text #1A1917; Torus Frosted Glass #FFFFFF (transmission: 0.85, roughness: 0.35); Sphere Matte Sand #E3D5C3.
   * Three.js / Spline Primitive Build Notes: THREE.TorusGeometry(1.2, 0.35, 32, 100) with MeshPhysicalMaterial (transmission, ior: 1.45, thickness: 0.6, roughness: 0.35) paired with THREE.SphereGeometry(0.75, 48, 48) using MeshStandardMaterial (roughness: 0.88, metalness: 0.02).
### 2. Stacked Matte-Ceramic Discs
   * Layout Structure: Left-aligned sans headline and CTA balanced on the right by 4 horizontally offset, gently floating matte-ceramic discs stacked vertically.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141517; Ceramic Discs #F4F1EA, #EAE5DC, #DDD6CA, #CFD6D1.
   * Three.js / Spline Primitive Build Notes: 4 THREE.CylinderGeometry(1.1, 1.1, 0.18, 64) (or beveled lathe discs) with staggered X/Z offsets and MeshStandardMaterial (roughness: 0.78, metalness: 0.05) lit by a soft three-point studio directional light + ambient fill.
### 4. Pastel Matte-Clay Capsules
   * Layout Structure: Left-aligned sans headline and CTA paired on the right with 3 gently tilted, floating pastel matte-clay capsules.
   * Color Tokens: Canvas #FAFAFA; Primary Text #141619; Capsule Fills #DCE8F5 (Powder Blue), #DFECE3 (Pale Sage), #F5E3D7 (Soft Peach).
   * Three.js / Spline Primitive Build Notes: 3 THREE.CapsuleGeometry(0.38, 1.1, 16, 32) primitives with MeshStandardMaterial (roughness: 0.85, metalness: 0.0) and subtle sinusoidal Y-axis bobbing via requestAnimationFrame.
### 5. Nested Limestone 3D Arches
   * Layout Structure: Centered editorial serif hero anchored by 3 nested extruded limestone arches framed symmetrically behind or below the copy.
   * Color Tokens: Canvas #F9F8F6; Primary Text #1C1917; Limestone Arches #EAE5DC, #DFD8CC, #D2C9BA.
   * Three.js / Spline Primitive Build Notes: Build 3 concentric arch THREE.Shape paths extruded with THREE.ExtrudeGeometry (bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04) and matte limestone MeshStandardMaterial (roughness: 0.9).
### 6. Charcoal Ring & Ceramic Spheres
   * Layout Structure: Left-aligned sans headline and CTA paired with a thin tilted charcoal torus encircled or accompanied by 3 smooth ceramic spheres.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141517; Charcoal Torus #262626; Ceramic Spheres #F3EFE6, #E5E0D5, #D4CFC4.
   * Three.js / Spline Primitive Build Notes: THREE.TorusGeometry(1.4, 0.08, 24, 96) in matte charcoal (roughness: 0.65) paired with 3 THREE.SphereGeometry meshes (roughness: 0.72).
### 7. Smooth Twisted Ribbon Loop
   * Layout Structure: Centered sans headline and CTA paired with a smooth, continuous extruded periwinkle-and-cream twisted ribbon loop.
   * Color Tokens: Canvas #F8FAFC; Primary Text #0F172A; Loop Gradient #C7D2FE (Soft Periwinkle) to #FEF3C7 (Warm Cream).
   * Three.js / Spline Primitive Build Notes: Generate a closed THREE.CatmullRomCurve3 Möbius/ribbon path and extrude or sweep a rounded rectangle profile with MeshPhysicalMaterial (roughness: 0.35, clearcoat: 0.25) and vertex/UV gradient.
### 9. Beveled Glass Prism Cube
   * Layout Structure: Centered sans headline and CTA balanced with a crisp beveled glass prism cube casting subtle warm amber refraction.
   * Color Tokens: Canvas #FFFFFF; Primary Text #111827; Glass Prism #FFFFFF (transmission: 0.92, ior: 1.52); Warm Amber Core/Refraction #F59E0B / #FDE68A.
   * Three.js / Spline Primitive Build Notes: RoundedBoxGeometry (from Three.js examples) with MeshPhysicalMaterial (transmission: 0.92, roughness: 0.08, thickness: 1.2, attenuationColor: '#FDE68A').
### 10. Ascending Matte-Stone Cylinders
   * Layout Structure: Centered sans headline and CTA anchored by 4 ascending matte-stone cylinders arranged in a clean stepped rhythm.
   * Color Tokens: Canvas #F7F5F0; Primary Text #191815; Matte-Stone Cylinders #EDE8DF, #E2DCD0, #D6CFC1, #C8C0B0.
   * Three.js / Spline Primitive Build Notes: 4 THREE.CylinderGeometry(0.45, 0.45, h, 48) meshes with stepped heights (h = 0.8, 1.3, 1.8, 2.3) and MeshStandardMaterial (roughness: 0.92, metalness: 0.0).
### 11. Matte-Clay Torus Knot
   * Layout Structure: Centered editorial serif hero featuring a smooth, low-complexity cream and sage matte-clay torus knot.
   * Color Tokens: Canvas #F5F2EB; Primary Text #181715; Torus Knot #EAE4D7 (Cream) / #C9D6CB (Soft Sage).
   * Three.js / Spline Primitive Build Notes: THREE.TorusKnotGeometry(0.95, 0.28, 160, 32, 2, 3) with MeshStandardMaterial (roughness: 0.82, metalness: 0.02) and slow continuous Y-axis rotation.
### 12. Floating Rounded Cube Cluster
   * Layout Structure: Left-aligned sans headline and CTA balanced on the right by a cluster of 6 floating rounded white and pastel-blue beveled cubes.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141518; Beveled Cubes #FFFFFF, #F1F5F9, #DBEAFE (Pastel Blue).
   * Three.js / Spline Primitive Build Notes: 6 RoundedBoxGeometry(0.65, 0.65, 0.65, 4, 0.12) instances at varied rotations with MeshStandardMaterial (roughness: 0.45, metalness: 0.05).
### 14. Terracotta & Ivory Hemispheres
   * Layout Structure: Left-aligned editorial serif headline and CTA paired with 2 clean matte-ceramic hemispheres (one terracotta, one ivory) resting in calm proportion.
   * Color Tokens: Canvas #FBF9F5; Primary Text #1A1816; Terracotta Hemisphere #C86D51; Ivory Hemisphere #F0EAE0.
   * Three.js / Spline Primitive Build Notes: 2 THREE.SphereGeometry(0.9, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2) capped with a flat disc (CircleGeometry) and matte ceramic MeshStandardMaterial (roughness: 0.8).
### 15. Frosted Pastel Glass Spheres
   * Layout Structure: Centered sans headline and CTA accompanied by 3 frosted pastel glass spheres at varied depths.
   * Color Tokens: Canvas #FFFFFF; Primary Text #111827; Frosted Spheres #E0F2FE (Sky), #DCFCE7 (Mint), #FCE7F3 (Blush).
   * Three.js / Spline Primitive Build Notes: 3 THREE.SphereGeometry meshes with MeshPhysicalMaterial (transmission: 0.78, roughness: 0.32, thickness: 0.8, pastel attenuationColor).
### 16. Isometric Matte-Ivory Steps
   * Layout Structure: Left-aligned sans headline and CTA balanced on the right by 4 isometric matte-ivory architectural blocks forming an ascending stair.
   * Color Tokens: Canvas #FAFAFA; Primary Text #18181B; Ivory Blocks #F5F2EB, #ECE7DD, #E2DCD0, #D8D0C2.
   * Three.js / Spline Primitive Build Notes: Use an OrthographicCamera at isometric angles (rotation: [atan(1/sqrt(2)), PI/4, 0]) with 4 RoundedBoxGeometry blocks and soft directional shadows.
### 17. Sage, Brass & Cream Totem
   * Layout Structure: Centered editorial serif hero featuring a calm vertical sculptural stack of a sage cylinder, thin brushed-brass disc, and cream sphere.
   * Color Tokens: Canvas #F7F5F0; Primary Text #1A1917; Sage Cylinder #B8C9BA; Brass Disc #D4B475 (metalness: 0.85, roughness: 0.25); Cream Sphere #F2ECE1.
   * Three.js / Spline Primitive Build Notes: Group CylinderGeometry, thin CylinderGeometry (brass), and SphereGeometry inside a THREE.Group centered on the vertical axis with roughness: 0.82 on matte clay parts.
### 18. Smooth Matte-White Torus Halo
   * Layout Structure: Centered sans headline and CTA framed by a large, tilted matte-white torus halo floating behind or around the focal point.
   * Color Tokens: Canvas #F5F2EB; Primary Text #181715; Torus Halo #FFFFFF (roughness: 0.78).
   * Three.js / Spline Primitive Build Notes: THREE.TorusGeometry(1.6, 0.24, 32, 120) tilted along X/Y axes with subtle soft-shadow casting onto a shadow-catcher ShadowMaterial plane.
### 19. Parallel Glass & Chrome Tubes
   * Layout Structure: Left-aligned sans headline and CTA balanced by 3 parallel curved glass and brushed-chrome tubes sweeping smoothly across the right side.
   * Color Tokens: Canvas #FFFFFF; Primary Text #141517; Glass Tubes #F8FAFC (transmission: 0.9); Brushed Chrome Tube #D1D5DB (metalness: 0.92, roughness: 0.22).
   * Three.js / Spline Primitive Build Notes: 3 parallel THREE.TubeGeometry curves along CatmullRomCurve3 paths with MeshPhysicalMaterial (glass) and MeshStandardMaterial (chrome) lit by a studio environment map (PMREMGenerator).
### 20. Interlocking Ochre & Sage L-Blocks
   * Layout Structure: Centered editorial serif hero featuring 2 rounded matte-clay L-blocks in warm ochre and soft sage interlocking cleanly.
   * Color Tokens: Canvas #F9F8F6; Primary Text #1C1917; Ochre Block #D9A76A; Sage Block #A7BCA9.
   * Three.js / Spline Primitive Build Notes: Extrude two L-shaped THREE.Shape profiles with ExtrudeGeometry (bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 6) and matte clay MeshStandardMaterial (roughness: 0.86).
Approved Blue-Collar Hero Page Directions (#20–#40)
#20 Handyman & Upkeep (Pure-Code)
   * Layout Structure: Centered or asymmetric pure-code light-mode stack with a clean top nav, warm stone/ivory canvas, subtle CSS dot-grid or hairline rule, crisp service badge, headline, and single dark pill CTA.
   * Color Tokens: Canvas #F7F5F0; Primary Text #1A1917; Muted Text #524F4A; Primary CTA #1C1917; Accent #B45309 (Warm Ochre).
   * Typography Pairing: Instrument Serif (Display, 400, -0.02em) + Plus Jakarta Sans (Body) + JetBrains Mono (Service Badge).
   * CTA Copy: Book a Walk-Through
   * Pure-Code Notes: Zero photography; uses a subtle CSS radial-gradient dot matrix or 1px architectural hairline dividers with generous whitespace.
#21 Custom Home Builder
   * Layout Structure: Full-bleed architectural residence photo backdrop with left-aligned editorial copy column, trust/license eyebrow, and dual pill CTAs.
   * Color Tokens: Light Scrim #FAF8F4 (0.92 to 0.25 opacity); Primary Text #181715; Muted Text #4F4C46; Primary CTA #1C1917; Accent #9A7B56 (Warm Cedar).
   * Typography Pairing: Fraunces (Display, 500, -0.025em) + DM Sans (Body) + DM Mono (License/Year Eyebrow).
   * CTA Copy: Schedule a Consultation / View Recent Builds
   * Photo-Backdrop / Scrim Notes: Pair sunlit limestone/timber home photography with a left-to-right directional light scrim (linear-gradient(90deg, rgba(250,248,244,0.94) 0%, rgba(250,248,244,0.75) 48%, rgba(250,248,244,0.12) 100%)) for crisp contrast.
#22 Pool & Stonework
   * Layout Structure: Split or upper-half light-mode editorial copy block anchored above a wide-angle travertine pool & limestone coping photo.
   * Color Tokens: Canvas #F8FAF9; Primary Text #141E1C; Muted Text #4A5956; Primary CTA #0F766E (Deep Mineral Teal); Accent #D6CFC2 (Travertine).
   * Typography Pairing: Newsreader (Display, 500, -0.02em) + Public Sans (Body) + IBM Plex Mono (Eyebrow).
   * CTA Copy: Request a Site Estimate
   * Photo-Backdrop / Scrim Notes: Use a top-down ivory-to-clear gradient scrim (linear-gradient(180deg, #F8FAF9 0%, rgba(248,250,249,0.88) 45%, rgba(248,250,249,0.08) 100%)) so water and stonework stay vibrant below the headline.
#23 Standing Seam Roofing
   * Layout Structure: Left-aligned bold sans headline and scope summary over a crisp matte-charcoal/zinc standing-seam roof detail photo on the right.
   * Color Tokens: Canvas #F8FAFC; Primary Text #0F172A; Muted Text #475569; Primary CTA #1E293B; Accent #64748B (Zinc Slate).
   * Typography Pairing: Schibsted Grotesk (Display, 700, -0.03em) + Public Sans (Body) + Geist Mono (Gauge/Spec Tag).
   * CTA Copy: Get a Roof Inspection
   * Photo-Backdrop / Scrim Notes: Apply a soft diagonal ice-white scrim (linear-gradient(115deg, #F8FAFC 42%, rgba(248,250,252,0.15) 100%)) over architectural metal-roof photography.
#24 Custom Millwork
   * Layout Structure: Warm alabaster left-aligned editorial serif stack paired with a warm-lit custom white-oak cabinetry & joinery photo backdrop.
   * Color Tokens: Canvas #FAF7F2; Primary Text #1C1917; Muted Text #57534E; Primary CTA #292524; Accent #B08968 (White Oak).
   * Typography Pairing: Lora (Display, 600, -0.015em) + Instrument Sans (Body) + Martian Mono (Dimension/Detail Tag).
   * CTA Copy: Start Your Millwork Project
   * Photo-Backdrop / Scrim Notes: Use a warm-linen radial/linear scrim (rgba(250,247,242,0.92) on left fading to 0.1 on right) to highlight wood grain and joinery details.
#25 Architectural Concrete
   * Layout Structure: Minimalist Swiss grid header with bold tight-tracked headline and CTA anchored over a sunlit board-formed concrete patio/wall photo.
   * Color Tokens: Canvas #F4F4F5; Primary Text #18181B; Muted Text #52525B; Primary CTA #18181B; Accent #A1A1AA (Raw Concrete).
   * Typography Pairing: Archivo (Display, 700, -0.025em) + Hanken Grotesk (Body) + Azeret Mono (PSI/Finish Spec).
   * CTA Copy: Request Concrete Bid
   * Photo-Backdrop / Scrim Notes: Apply a clean cool-stone scrim (linear-gradient(90deg, rgba(244,244,245,0.95) 0%, rgba(244,244,245,0.72) 50%, rgba(244,244,245,0.15) 100%)) preserving concrete texture on the right.
#26 Plumbing & Copper
   * Layout Structure: Clean white left-aligned utility hero with trust badge, bold sans headline, and phone/booking CTA over a close-up brushed-copper manifold & PEX installation photo.
   * Color Tokens: Canvas #FFFFFF; Primary Text #111827; Muted Text #4B5563; Primary CTA #B45309 (Burnished Copper); Secondary #111827.
   * Typography Pairing: Plus Jakarta Sans (Display, 700, -0.025em) + Figtree (Body) + JetBrains Mono (License/24-Hr Badge).
   * CTA Copy: Book Same-Day Service
   * Photo-Backdrop / Scrim Notes: Crisp white-to-transparent left scrim (linear-gradient(90deg, #FFFFFF 38%, rgba(255,255,255,0.8) 58%, rgba(255,255,255,0.12) 100%)) keeping copper fittings sharp on the right.
#27 HVAC & Air Quality
   * Layout Structure: Centered or left-aligned crisp ice-white SaaS-grade service hero with SEER/air-quality callout pill and dark CTA over a bright modern home interior/ductless vent photo.
   * Color Tokens: Canvas #F7FAFC; Primary Text #0F172A; Muted Text #475569; Primary CTA #0284C7 (Clean Air Blue); Surface #FFFFFF.
   * Typography Pairing: Geist (Display, 700, -0.03em) + Geist (Body) + Geist Mono (SEER2/CFM Readout).
   * CTA Copy: Schedule System Check
   * Photo-Backdrop / Scrim Notes: Use a soft airy radial-top scrim (radial-gradient(ellipse at 30% 45%, rgba(247,250,252,0.96) 0%, rgba(247,250,252,0.65) 55%, rgba(247,250,252,0.18) 100%)).
#29 Native Stone & Yards
   * Layout Structure: Left-aligned editorial serif headline, native-landscape subtext, and forest-green pill CTA over a sunlit limestone dry-stack wall & native grass yard photo.
   * Color Tokens: Canvas #F9F8F4; Primary Text #1C1917; Muted Text #4A4D46; Primary CTA #15803D (Forest Green); Accent #D6CFC2.
   * Typography Pairing: Source Serif 4 (Display, 600, -0.02em) + Manrope (Body) + Fira Code (Service Area Tag).
   * CTA Copy: Plan Your Landscape
   * Photo-Backdrop / Scrim Notes: Warm ivory directional scrim (linear-gradient(90deg, rgba(249,248,244,0.94) 0%, rgba(249,248,244,0.72) 48%, rgba(249,248,244,0.1) 100%)) letting native greenery and limestone breathe on the right.
#30 Structural Steel & Welding
   * Layout Structure: High-contrast light-mode industrial hero with bold condensed/grotesque headline and CTA over an architectural steel beam & clean weld detail photo.
   * Color Tokens: Canvas #F8F9FA; Primary Text #111315; Muted Text #495057; Primary CTA #111315; Accent #C2410C (Forge Ember).
   * Typography Pairing: Barlow (Display, 700, -0.02em) + Public Sans (Body) + Share Tech Mono (AWS/Spec Badge).
   * CTA Copy: Request Fabrication Quote
   * Photo-Backdrop / Scrim Notes: Clean off-white gradient scrim (linear-gradient(100deg, #F8F9FA 40%, rgba(248,249,250,0.78) 60%, rgba(248,249,250,0.15) 100%)) with zero dark-mode clichés.
#31 Cedar & Steel Gates
   * Layout Structure: Asymmetric editorial hero with serif headline and CTA on warm cream, paired with a custom horizontal cedar-slat & blackened-steel driveway gate photo.
   * Color Tokens: Canvas #FAF8F4; Primary Text #1A1917; Muted Text #524E48; Primary CTA #1A1917; Accent #9A5B32 (Western Red Cedar).
   * Typography Pairing: Playfair Display (Display, 600, -0.02em) + Hanken Grotesk (Body) + DM Mono (Span/Specs Tag).
   * CTA Copy: Design Your Gate
   * Photo-Backdrop / Scrim Notes: Warm cream left-side scrim (rgba(250,248,244,0.93) to 0.1) showcasing warm cedar tones and matte black steel hardware.
#32 Stone Restoration & Wash
   * Layout Structure: Centered upper-fold light-mode copy stack above a crisp sunlit restored limestone patio & façade photo.
   * Color Tokens: Canvas #FBF9F5; Primary Text #191816; Muted Text #524F4A; Primary CTA #1C1917; Accent #C8B8A2 (Clean Limestone).
   * Typography Pairing: Instrument Sans (Display, 700, -0.025em) + Figtree (Body) + JetBrains Mono (Process Eyebrow).
   * CTA Copy: Book a Stone Assessment
   * Photo-Backdrop / Scrim Notes: Top-down ivory scrim (linear-gradient(180deg, #FBF9F5 0%, rgba(251,249,245,0.86) 46%, rgba(251,249,245,0.1) 100%)) emphasizing bright, freshly restored stone below.
#34 Arborist & Oak Care
   * Layout Structure: Calm left-aligned editorial serif hero with certified-arborist eyebrow and forest-green CTA over a dappled sunlight live-oak canopy photo.
   * Color Tokens: Canvas #F7F8F5; Primary Text #141915; Muted Text #48524A; Primary CTA #166534 (Live Oak Green); Accent #A3B8A6.
   * Typography Pairing: Literata (Display, 600, -0.015em) + Onest (Body) + IBM Plex Mono (ISA Cert Tag).
   * CTA Copy: Schedule Tree Health Check
   * Photo-Backdrop / Scrim Notes: Soft sage-ivory left scrim (linear-gradient(90deg, rgba(247,248,245,0.94) 0%, rgba(247,248,245,0.74) 50%, rgba(247,248,245,0.12) 100%)).
#35 Grading & Site Prep
   * Layout Structure: Left-aligned heavy geometric sans headline, earthwork scope subtext, and dark CTA over a clean laser-graded pad & limestone base photo.
   * Color Tokens: Canvas #FAF8F5; Primary Text #181715; Muted Text #4F4B44; Primary CTA #181715; Accent #D97706 (Survey Amber).
   * Typography Pairing: Manrope (Display, 700, -0.03em) + Public Sans (Body) + Martian Mono (Elevation/Grade Tag).
   * CTA Copy: Request Site Bid
   * Photo-Backdrop / Scrim Notes: Warm stone left-to-right scrim (rgba(250,248,245,0.93) to 0.14) keeping heavy-equipment/site-pad clarity intact.
#37 Frameless Glass & Showers
   * Layout Structure: Ultra-clean pure-white asymmetric hero with crisp sans headline and CTA over a bright, spa-like frameless glass shower & brushed-nickel hardware photo.
   * Color Tokens: Canvas #FFFFFF; Primary Text #0F172A; Muted Text #475569; Primary CTA #0F172A; Accent #BAE6FD (Crystal Glass Tint).
   * Typography Pairing: Albert Sans (Display, 600, -0.025em) + Albert Sans (Body) + Geist Mono (3/8" Tempered Spec).
   * CTA Copy: Book Glass Measurement
   * Photo-Backdrop / Scrim Notes: Bright white directional scrim (linear-gradient(90deg, #FFFFFF 38%, rgba(255,255,255,0.82) 56%, rgba(255,255,255,0.08) 100%)) to preserve airy glass reflections.
#38 Gutters & Rainwater
   * Layout Structure: Left-aligned clean sans hero with rainwater-harvesting callout and deep-slate CTA over a modern copper/galvalume gutter & architectural downspout photo.
   * Color Tokens: Canvas #F8FAFB; Primary Text #14191E; Muted Text #4B5560; Primary CTA #1E3A5F (Rainwater Navy); Accent #94A3B8.
   * Typography Pairing: Work Sans (Display, 600, -0.02em) + Karla (Body) + Overpass Mono (Capacity/K-Style Tag).
   * CTA Copy: Get a Gutter Quote
   * Photo-Backdrop / Scrim Notes: Cool-mist left scrim (rgba(248,250,251,0.94) fading to 0.12) framing clean roofline geometry on the right.
#39 Carriage Doors & Iron
   * Layout Structure: Editorial serif left-aligned hero on warm ivory paired with a custom arched wood carriage-house garage door & hand-forged iron hardware photo.
   * Color Tokens: Canvas #FAF7F2; Primary Text #1A1816; Muted Text #524D47; Primary CTA #1A1816; Accent #78350F (Aged Iron/Walnut).
   * Typography Pairing: Cormorant Garamond (Display, 600, -0.015em) + Figtree (Body) + Space Mono (Hardware Spec).
   * CTA Copy: Explore Custom Doors
   * Photo-Backdrop / Scrim Notes: Warm parchment scrim (linear-gradient(90deg, rgba(250,247,242,0.94) 0%, rgba(250,247,242,0.72) 48%, rgba(250,247,242,0.1) 100%)).
#40 Handyman & Upkeep (Photo-Backdrop Variant)
   * Layout Structure: Friendly, high-trust light-mode hero with warm sand left copy column and pill CTA over a sunlit, tidy craftsman workbench/home-maintenance detail photo.
   * Color Tokens: Canvas #F6F2EA; Primary Text #1A1917; Muted Text #4F4B45; Primary CTA #141413; Accent #15803D (Trusted Green).
   * Typography Pairing: Figtree (Display, 700, -0.02em) + Plus Jakarta Sans (Body) + DM Mono (Same-Week Availability Tag).
   * CTA Copy: Book Your Handyman
   * Photo-Backdrop / Scrim Notes: Warm sand left scrim (linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.75) 50%, rgba(246,242,234,0.12) 100%)) keeping tools/craftsmanship crisp without clutter.
Rejected Patterns (Blue-Collar Batch #20–#40)
   * #28 Electrical & Lighting: Excluded from approved blue-collar hero directions.
   * #33 Kitchen & Bath Remodel: Excluded from approved blue-collar hero directions.
   * #36 Paint & Limewash: Excluded from approved blue-collar hero directions.
Expanded Blue-Collar & Trades Hero Library (108 New Concepts: #81–#188)
Every layout direction in this expanded library is rigorously evaluated against a 100-point self-grade rubric spanning Anti-Slop (25), Typography (25), Surface/Contrast (25), and Conversion/Fit (25), requiring a minimum score of 90/100 for production approval.
Part A: Editorial Architectural Light-Mode & Warm Craftsman Tactile (#81–#108)
#81 Hill Country Limestone Custom Homes (Custom Home Building)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 97/100 (Anti-Slop 24/25 · Typography 25/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Homes built into the limestone ridge." | Subhead: "Site-specific residential architecture, passive solar orientation, and native stone." | CTA: Schedule Walk-Through
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#82 Courtyard Pool & Travertine Terraces (Custom Pools)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Still water framed in honed travertine." | Subhead: "Zero-edge architectural pools, integrated spas, and permeable stone decks." | CTA: Plan Your Pool
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#83 Steel-Framed Glass Pavilions (Architectural Steel & Glass)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 25/25 · Surface/Contrast 23/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Slim steel sightlines for open living." | Subhead: "Thermally broken pivot doors and structural window walls." | CTA: View Profiles
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#84 Rammed-Earth & Stucco Residences (Custom Masonry & Stucco)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Breathable walls with thermal mass." | Subhead: "Three-coat lime stucco and compacted regional earth construction." | CTA: Request Portfolio
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#85 Standing Seam Estate Roofs (Architectural Roofing)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Clean roofline geometry for 60 years." | Subhead: "24-gauge concealed-fastener standing seam in weathered zinc and bronze." | CTA: Book Roof Consult
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#86 Architectural Landscape Masterplans (Landscape Architecture)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Outdoor rooms anchored in native flora." | Subhead: "Graded limestone terraces, dry creek swales, and mature oak preservation." | CTA: Start Masterplan
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#87 Custom Wine & Tasting Rooms (Wine Cellar Craft)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Climate-precise glass and rift oak." | Subhead: "Frameless thermal enclosures and whisper-quiet split refrigeration." | CTA: Consult Specialist
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#88 Minimalist Cistern & Pump Houses (Rainwater Architecture)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Potable rainwater, architecturally screened." | Subhead: "Corrugated galvalume tanks tucked behind cedar and limestone screens." | CTA: Calculate Storage
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#89 Exposed-Truss Timber Additions (Timber Framing)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 25/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Structural Douglas fir, pegged by hand." | Subhead: "Mortise-and-tenon vaulted great rooms and covered verandas." | CTA: Review Timber Specs
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#90 Honed Concrete & Terrazzo Floors (Architectural Flooring)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Monolithic floors poured for permanence." | Subhead: "Diamond-ground aggregate slabs with zero-VOC penetrating sealers." | CTA: Request Sample Box
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#91 Custom Carriage & Pivot Entries (Architectural Doors)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "An entry proportioned to the facade." | Subhead: "Hand-forged iron hardware and solid white-oak pivot doors." | CTA: Commission Door
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#92 Acoustic Walnut Studio Rooms (Acoustic Carpentry)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Quiet rooms tuned for clarity." | Subhead: "Fluted walnut slat walls over mineral wool bass trapping." | CTA: Book Room Audit
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#93 Bespoke Butler Pantries & Libraries (Architectural Millwork)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "Floor-to-ceiling joinery without gaps." | Subhead: "Inset white-oak cabinetry, rolling ladders, and stone counters." | CTA: Schedule Measure
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#94 Estate Grounds & Seasonal Stewardship (Estate Maintenance)
   * Style Family: Editorial Architectural Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Asymmetric left editorial serif column over sunlit architectural residence photo with directional ivory scrim.
   * Hex Palette: Canvas #FAF8F4 | Primary Text #181715 | Muted Text #524E48 | Primary CTA #1C1917 | Accent #9A7B56
   * Google Font Pairing: Newsreader (600, -0.02em) / Public Sans / IBM Plex Mono
   * Copy: Headline: "One discreet team for the whole property." | Subhead: "Quarterly envelope inspections, stone sealing, and mechanical PM." | CTA: Request Estate Plan
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(250,248,244,0.95) 0%, rgba(250,248,244,0.74) 48%, rgba(250,248,244,0.12) 100%)
#95 Hand-Planed White Oak Cabinetry (Custom Cabinetry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Dovetail drawers built to outlive trends." | Subhead: "Locally milled hardwood boxes, soft-close brass hardware, and hand-rubbed oil." | CTA: Start Cabinet Bid
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#96 Forged Iron Stair Railings (Ornamental Ironwork)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Hand-forged iron with warm patina." | Subhead: "Custom curved balustrades, bronze handrails, and laser-measured stringers." | CTA: Book Stair Measure
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#97 Heritage Brick & Chimney Restoration (Brick Masonry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Lime-mortar tuckpointing done right." | Subhead: "Historic chimney rebuilds, Rumford fireboxes, and breathable mortar matching." | CTA: Schedule Masonry Check
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#98 Cedar Siding & Board-and-Batten (Exterior Carpentry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Tight miters that shed rain cleanly." | Subhead: "Clear vertical-grain Western red cedar with stainless ring-shank fastening." | CTA: Get Siding Quote
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#99 Hand-Troweled Lime Plaster Walls (Plaster & Venetian Finish)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Soft mineral depth on every wall." | Subhead: "Natural slaked-lime plaster and tadelakt wet-room finishes." | CTA: Order Plaster Samples
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#100 Custom Copper Gutters & Scuppers (Copper Sheet Metal)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Soldered copper that ages gracefully." | Subhead: "16-oz half-round copper gutters, leader heads, and rain chains." | CTA: Request Copper Quote
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#101 Reclaimed Heart-Pine Flooring (Hardwood Flooring)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Wide-plank floors with 100-year grain." | Subhead: "Kiln-dried reclaimed timber milled, nailed, and matte-finished on site." | CTA: View Plank Grades
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#102 Bespoke Mudroom & Locker Joinery (Finish Carpentry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Built-in storage for boots, gear, and coats." | Subhead: "Solid maple benches, ventilated cubbies, and heavy brass hooks." | CTA: Plan Your Mudroom
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#103 Hand-Split Cedar Shake Roofing (Specialty Roofing)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Textured cedar shakes with ventilated underlay." | Subhead: "Certi-Split heavy cedar shakes installed over breathable cedar breather." | CTA: Book Shake Inspection
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#104 Custom Hearth & Limestone Mantels (Fireplace Masonry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Carved stone hearths anchored to the room." | Subhead: "Honed Lueders limestone surrounds and level-2 gas/wood flue installs." | CTA: Design Your Hearth
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#105 Artisan Tile & Zellige Wet Rooms (Tile & Stone Setting)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Hand-set zellige with razor-thin grout." | Subhead: "Waterproof Schluter-kerdi showers and handmade terracotta floors." | CTA: Book Tile Estimate
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#106 Craftsman Pergolas & Arbors (Outdoor Carpentry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Mortised cedar shade with zero exposed bolts." | Subhead: "Rough-sawn cedar rafters, concealed knife plates, and oiled finishes." | CTA: Design Cedar Shade
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#107 Fine Furniture & Live-Edge Slabs (Custom Woodwork)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Dining tables milled from a single log." | Subhead: "Air-dried pecan and walnut slabs stabilized with hand-cut bowties." | CTA: Commission a Table
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
#108 Traditional Sash Window Restoration (Window Carpentry)
   * Style Family: Warm Craftsman Tactile
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm parchment hero with tactile serif headline, craftsman badge, and close-up workshop/material backdrop.
   * Hex Palette: Canvas #F6F2EA | Primary Text #1A1816 | Muted Text #544F48 | Primary CTA #78350F | Accent #B08968
   * Google Font Pairing: Lora (600, -0.015em) / Plus Jakarta Sans / DM Mono
   * Copy: Headline: "Save original wavy glass, stop the draft." | Subhead: "Weighted pulley rebuilds, bronze weatherstripping, and glazing putty." | CTA: Assess Your Windows
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(246,242,234,0.95) 0%, rgba(246,242,234,0.78) 50%, rgba(246,242,234,0.14) 100%)
Part B: Blueprint/Technical Mono & Neo-Brutalist Light-Mode (#109–#135)
#109 Commercial VRF & Chiller Retrofits (Commercial HVAC)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Sub-degree zoning for multi-story buildings." | Subhead: "Variable refrigerant flow engineering, BMS integration, and 24/7 telemetry." | CTA: Request BMS Audit
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#110 Whole-Home Solar + LFP Microgrids (Solar & Storage)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "40kWh LFP backup with automatic islanding." | Subhead: "Tier-1 N-type panels, hybrid inverters, and load-shedding subpanels." | CTA: Size Your Microgrid
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#111 PE-Stamped Helical Pier Foundations (Foundation Engineering)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Torque-monitored piers to refusal depth." | Subhead: "Laser-leveled slab lifting, soil borings, and transferable warranties." | CTA: Book Elevation Survey
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#112 Enterprise Wi-Fi 7 & Fiber Pre-Wire (Structured Cabling)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "10GbE backbone wired cleanly to every room." | Subhead: "OM4 fiber runs, Cat6A termination, and rack-mounted UPS cooling." | CTA: Schedule Pre-Wire
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#113 Aerobic Septic & Subsurface Drip (Septic Engineering)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "TCEQ-permitted wastewater for rocky lots." | Subhead: "Perc testing, multi-stage treatment tanks, and pressure-dosed drip fields." | CTA: Book Perc Test
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#114 Deep Well Drilling & Constant Pressure (Water Well Systems)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Trinity aquifer wells with VFD pressure." | Subhead: "Rotary drilling, sanitary seals, and stainless submersible pumps." | CTA: Check Well Depth
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#115 NFPA-25 Fire Riser & Backflow (Fire Protection)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Code-ready suppression for commercial builds." | Subhead: "Wet/dry sprinkler retrofits, annual flow tests, and backflow certs." | CTA: Book Compliance Test
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#116 Geothermal Closed-Loop Heat Pumps (Geothermal HVAC)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "4.8 COP heating and cooling year-round." | Subhead: "Vertical borefields, hydronic radiant slabs, and desuperheater hot water." | CTA: Model Geo Savings
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#117 Laser-Graded Pad & Drainage Plans (Civil Earthwork)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Cut-and-fill balanced to 0.02-foot tolerance." | Subhead: "GPS-guided grading, compacted select fill, and engineered swales." | CTA: Send Site Survey
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#118 Closed-Cell Spray Foam Envelope (Building Science)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Airtight R-38 roofs with ERV fresh air." | Subhead: "Blower-door verified encapsulation and conditioned attic conversions." | CTA: Book Blower Test
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#119 Standby Natural Gas Generators (Backup Power)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "10-second transfer with load management." | Subhead: "24kW–48kW liquid-cooled units, gas sizing, and remote telemetry." | CTA: Calculate kW Load
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#120 Potable Rainwater UV & RO Systems (Water Treatment)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "99.99% pure water off-grid or municipal." | Subhead: "Dual-sediment stages, NSF-55 UV sterilization, and whole-house carbon." | CTA: Test Your Water
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#121 Commercial Grease Trap & Hydro-Jet (Commercial Plumbing)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 95/100 (Anti-Slop 23/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "High-PSI jetting with HD sewer camera logs." | Subhead: "4,000 PSI descaling, interceptor pumping, and trenchless pipe lining." | CTA: Dispatch Jetter
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#122 Acoustic & Vibration Isolation (Mechanical Isolation)
   * Style Family: Blueprint & Technical Mono
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Drafting-paper grid background (1px solid #E2E8F0 at 48px) with monospaced spec readout pill and crisp photo card.
   * Hex Palette: Canvas #F8FAFC | Primary Text #0F172A | Muted Text #475569 | Primary CTA #0284C7 | Accent #CBD5E1
   * Google Font Pairing: IBM Plex Mono (600, -0.02em) / IBM Plex Sans / IBM Plex Mono
   * Copy: Headline: "Silent mechanical rooms under living spaces." | Subhead: "Spring isolators, mass-loaded vinyl, and lined plenum ductwork." | CTA: Book Sound Test
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.8) 50%, rgba(248,250,252,0.16) 100%)
#123 Structural Steel & Moment Frames (Structural Steel)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 97/100 (Anti-Slop 25/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Heavy wide-flange steel, certified welds." | Subhead: "AISC-compliant erection, crane rigging, and architectural exposed steel." | CTA: Send Structural Plans
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#124 Board-Formed Architectural Concrete (Concrete Forming)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 97/100 (Anti-Slop 25/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Poured-in-place walls with crisp wood grain." | Subhead: "5,000 PSI mixes, architectural ties, and cantilevered concrete stairs." | CTA: Request Pour Bid
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#125 Commercial Asphalt & Curbing (Heavy Paving)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Built for 80,000-lb truck traffic." | Subhead: "Hot-mix asphalt overlays, slip-form curbing, and ADA striping." | CTA: Get Paving Estimate
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#126 Industrial Polyurea Shop Floors (Industrial Coatings)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Forklift-proof floors cured in 4 hours." | Subhead: "Shot-blasted prep, moisture vapor barrier, and safety line striping." | CTA: Book Slab Prep
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#127 Roll-Off Dumpsters & Site Haul (Site Logistics)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "On-time 20–40 yard cans, zero driveway damage." | Subhead: "Same-day swaps for framing, roofing tear-offs, and land clearing." | CTA: Order Dumpster
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#128 Rock-Milled Trenching & Utilities (Utility Excavation)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Clean trenches cut through solid limestone." | Subhead: "Water, gas, and conduit trenching with sand bedding and compaction." | CTA: Book Trench Crew
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#129 Heavy Equipment & Fleet Wash (Fleet Maintenance)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "On-site hot-water wash with reclaim mats." | Subhead: "Degreasing for excavators, concrete mixers, and box-truck fleets." | CTA: Schedule Fleet Wash
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#130 Commercial Glass & Storefront (Glazing Contractors)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Anodized aluminum storefronts installed fast." | Subhead: "1-inch insulated low-E glass units and heavy commercial closers." | CTA: Bid Storefront
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#131 Warehouse High-Bay LED & Controls (Commercial Lighting)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Cut warehouse power draw by 60%." | Subhead: "Occupancy-harvesting high-bays and utility rebate paperwork handled." | CTA: Get Lighting Audit
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#132 Demolition & Selective Interior Strip (Demolition)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Surgical demo ready for day-one framing." | Subhead: "Dust-contained commercial strip-outs and concrete slab saw-cutting." | CTA: Book Site Walk
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#133 Galvanized Pipe & Ranch Fencing (Ranch Fencing)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Schedule-40 pipe fence built to hold." | Subhead: "Welded top-rail, no-climb horse wire, and solar gate automation." | CTA: Walk Fence Line
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#134 Concrete Sawing & Core Drilling (Concrete Cutting)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Clean core holes from 2 to 24 inches." | Subhead: "Wet-diamond wall sawing, egress cuts, and GPR rebar scanning." | CTA: Dispatch Saw Rig
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
#135 Steel Building Erection & Barndos (Metal Buildings)
   * Style Family: Neo-Brutalist Light-Mode
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Raw concrete light canvas with 2px solid #111111 borders, oversized grotesque headline, and sharp unblurred photo split.
   * Hex Palette: Canvas #F4F4F5 | Primary Text #111111 | Muted Text #3F3F46 | Primary CTA #111111 | Accent #D97706
   * Google Font Pairing: Archivo Black (400, -0.02em) / Archivo / Azeret Mono
   * Copy: Headline: "Clear-span red iron engineered for wind." | Subhead: "Red-iron erection, insulated R-panel walls, and concrete slabs." | CTA: Price Your Building
   * CSS / Scrim Build Notes: linear-gradient(90deg, rgba(244,244,245,0.96) 0%, rgba(244,244,245,0.82) 46%, rgba(244,244,245,0.08) 100%)
Part C: Asymmetric Magazine & Sunlit Material Macro Backdrops (#136–#162)
#136 Custom Cedar & Steel Driveway Gates (Automated Gates)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 97/100 (Anti-Slop 24/25 · Typography 25/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "A quiet entrance with architectural weight." | Subhead: "Cantilevered blackened steel frames clad in oiled Western red cedar." | CTA: Design Your Gate
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#137 Frameless Starphire Glass Showers (Architectural Glass)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Low-iron glass with zero green tint." | Subhead: "3/8-inch tempered Starphire panels with solid brass minimal clamps." | CTA: Book Glass Measure
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#138 Limewash & Mineral Exterior Paint (Mineral Finishes)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Matte mineral pigments that breathe." | Subhead: "Imported silicate and limewash coatings for brick, stone, and stucco." | CTA: Order Swatch Kit
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#139 Custom Closet & Dressing Rooms (Custom Closets)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Tailored storage in rift-cut white oak." | Subhead: "Integrated valet rods, velvet jewelry drawers, and warm LED channels." | CTA: Book Closet Consult
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#140 Dry-Creek & Native Pollinator Yards (Ecological Landscaping)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 97/100 (Anti-Slop 24/25 · Typography 25/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Meadows that thrive on natural rainfall." | Subhead: "Zero-turf native sedges, limestone boulders, and drip-irrigated beds." | CTA: Plan Native Yard
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#141 Steel-Divided Interior Partitions (Interior Steel Doors)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Daylight flows across quiet home offices." | Subhead: "Acoustic laminated glass inside slim 1-inch powder-coated steel." | CTA: Explore Partitions
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#142 Hand-Made Saltillo & Terracotta (Specialty Flooring)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Warm clay tiles sealed for bare feet." | Subhead: "Imported Mexican terracotta laid with matte penetrating sealer." | CTA: Request Tile Sample
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#143 Outdoor Copper Showers & Pool Baths (Outdoor Plumbing)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Rinse off under brushed architectural copper." | Subhead: "Freeze-proof mixing valves, cedar duckboards, and stone drainage." | CTA: Plan Pool Shower
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#144 Custom Garage Storage & Workbenches (Garage Millwork)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Steel-framed cabinets built for real tools." | Subhead: "Powder-coated drawers, butcher-block tops, and slatwall systems." | CTA: Design Your Shop
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#145 Sunroom & Four-Season Enclosures (Sunrooms)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Year-round daylight without summer glare." | Subhead: "Low-E solar-control glazing and insulated aluminum framing." | CTA: Book Sunroom Quote
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#146 Arched Carriage-House Garage Doors (Custom Garage Doors)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "True stile-and-rail cedar garage doors." | Subhead: "Whisper-quiet belt drives paired with hand-forged iron strap hinges." | CTA: Configure Doors
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#147 Bespoke Home Libraries & Bars (Custom Interiors)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Warm walnut millwork built to the ceiling." | Subhead: "Concealed appliance panels, brass bar sinks, and dimmable puck lights." | CTA: Schedule Design
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#148 Stone Coping & Pool Deck Refinishing (Pool Restoration)
   * Style Family: Asymmetric Magazine Layouts
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: 60/40 asymmetric magazine split with vertical 1px hairline divider, offset inset photo frame, and bottom stat strip.
   * Hex Palette: Canvas #FAF9F6 | Primary Text #191815 | Muted Text #4F4C46 | Primary CTA #141413 | Accent #C8B8A2
   * Google Font Pairing: Playfair Display (600, -0.02em) / Hanken Grotesk / Space Mono
   * Copy: Headline: "Cool travertine underfoot, zero cracks." | Subhead: "Re-leveled pool coping, polymeric sand joints, and quartz plaster." | CTA: Get Refinish Bid
   * CSS / Scrim Build Notes: Solid #FAF9F6 left column + clean un-scrimmed 40% right inset architectural photo.
#149 Burnished Copper Manifold Plumbing (Master Plumbing)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Clean solder joints, zero hidden leaks." | Subhead: "Type-L copper repipes, tankless recirculation, and smart shutoff valves." | CTA: Book Master Plumber
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#150 24-Gauge Zinc Standing Seam (Metal Roofing)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Double-lock standing seams built for storms." | Subhead: "Roll-formed on site in matte zinc, weathering steel, and Kynar charcoal." | CTA: Get Seam Quote
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#151 Chiseled Texas Lueders Limestone (Stone Masonry)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Hand-pitched stone laid with tight joints." | Subhead: "Ashlar veneer, dry-stack garden walls, and bullnose pool coping." | CTA: Request Stone Bid
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#152 Rift-Cut White Oak Joinery (Architectural Millwork)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Straight-grain oak matched panel by panel." | Subhead: "Custom kitchen islands, floating vanities, and flush base trim." | CTA: Start Millwork Bid
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#153 TIG-Welded Stainless & Aluminum (Custom Welding)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Mirror-clean TIG beads on architectural metal." | Subhead: "Custom marine-grade handrails, range hoods, and kitchen counters." | CTA: Send Metal Specs
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#154 Quartz-Pebble Pool Plaster (Pool Finishes)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Smooth mineral finish with subtle sparkle." | Subhead: "Acid-washed exposed quartz aggregate in coastal slate and white." | CTA: Price Pool Plaster
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#155 Seeded River-Stone Aggregate (Architectural Concrete)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Natural river pebble locked into crisp slabs." | Subhead: "Slip-resistant pool decks, motor courts, and stepped garden walks." | CTA: Get Aggregate Bid
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#156 Hand-Rubbed Waxed Venetian Plaster (Decorative Plaster)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Seamless stone-like sheen on feature walls." | Subhead: "Multi-coat marble-dust plaster burnished to a satin glow." | CTA: Book Plaster Sample
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#157 Rough-Sawn Western Red Cedar (Timber & Fencing)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Clear aromatic cedar milled for outdoor longevity." | Subhead: "Horizontal privacy fences, soffit ceilings, and pergola beams." | CTA: Order Cedar Quote
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#158 Satin-Flake Polyaspartic Quartz (Garage Coatings)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 95/100 (Anti-Slop 23/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Industrial quartz broadcast that never yellows." | Subhead: "4-coat polyaspartic garage floors with cove base molding." | CTA: Book Floor Day
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#159 Honed Travertine Paver Decks (Hardscaping)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Cool-to-the-touch stone around pools." | Subhead: "Sand-set French pattern travertine over compacted decomposed granite." | CTA: Estimate Paver Deck
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#160 Blackened Hot-Rolled Steel Plate (Interior Steelwork)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Rich gunmetal patina sealed in beeswax." | Subhead: "Fireplace surrounds, range shrouds, and floating shelf brackets." | CTA: Request Steel Quote
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#161 Insulated Bronze-Anodized Glazing (Window Replacement)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Ultra-slim thermal frames, triple-pane quiet." | Subhead: "Impact-rated architectural windows with concealed drainage tracks." | CTA: Book Window Audit
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
#162 Washed River-Rock French Drains (Drainage Solutions)
   * Style Family: Sunlit Material Macro Backdrops
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Extreme close-up sunlit macro texture of real trade materials on right with clean warm-ivory directional scrim on left.
   * Hex Palette: Canvas #FBF9F5 | Primary Text #1A1917 | Muted Text #524E48 | Primary CTA #1A1917 | Accent #B45309
   * Google Font Pairing: Instrument Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Subsurface flow engineered away from slabs." | Subhead: "4-inch perforated SDR-35 pipe wrapped in non-woven geotextile." | CTA: Check Site Slope
   * CSS / Scrim Build Notes: linear-gradient(90deg, #FBF9F5 36%, rgba(251,249,245,0.82) 56%, rgba(251,249,245,0.12) 100%)
Part D: Twilight Architectural Washes, Pure-Code Trade Utilities & Harsh Grader Rejection Log (#163–#188)
#163 2700K Brass Landscape Up-Lighting (Landscape Lighting)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Warm brass fixtures hidden in the canopy." | Subhead: "Solid cast-brass downlights, path washes, and astronomical timers." | CTA: Book Night Demo
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#164 Illuminated Cedar Pavilions & Fire Pits (Outdoor Living)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Evening gathering spaces built for Texas nights." | Subhead: "Gas fire bowls, sunken limestone seating, and dimmable rafters." | CTA: Plan Outdoor Room
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#165 Underwater LED Pool & Spa Lighting (Pool Systems)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Soft moonlit water without harsh glare." | Subhead: "Low-voltage nicheless LEDs, automated spillways, and heat pumps." | CTA: Upgrade Pool Tech
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#166 Lit Stone Entry Columns & Gates (Estate Entries)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Welcoming stonework that guides you home." | Subhead: "Recessed limestone wall washers and quiet solar gate operators." | CTA: Design Entry Gate
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#167 Under-Tread Step & Retaining Wall LEDs (Hardscape Lighting)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Safe, subtle glow beneath every stone tread." | Subhead: "IP68 concealed aluminum channels tucked under cantilevered steps." | CTA: Light Your Steps
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#168 Motorized Louvered Patio Roofs (Smart Pergolas)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Sun when you want it, rain-tight at a tap." | Subhead: "Extruded aluminum louvers with rain sensors and recessed heaters." | CTA: Price Louver Roof
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#169 Evening Tennis & Pickleball Courts (Sport Courts)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 23/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Zero-spill court lighting for backyard play." | Subhead: "Post-tensioned acrylic courts with dark-sky compliant LED poles." | CTA: Quote Sport Court
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#170 Glowing Steel-and-Glass Pool Houses (Cabanas & ADUs)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Turnkey guest cabanas beside the water." | Subhead: "Folding glass walls, outdoor showers, and compact mini-split HVAC." | CTA: Tour Cabana Plans
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#171 Warm Sconce-Lit Carriage Garages (Garage Architecture)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Architectural curb appeal after sundown." | Subhead: "Solid brass exterior lanterns, cedar doors, and apron stonework." | CTA: Upgrade Curb Appeal
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#172 Live-Oak Canopy Moonlighting (Arborist & Lighting)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Dappled moonlight filtered through heritage oaks." | Subhead: "Tree-safe stainless mounts and structural pruning by ISA arborists." | CTA: Book Oak Consult
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#173 Backyard Putting Greens & Turf (Luxury Turf)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 94/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Tour-speed bentgrass feel, zero mowing." | Subhead: "Laser-contoured base, sand-filled nylon turf, and cup lighting." | CTA: Design Putting Green
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#174 Outdoor Pizza Ovens & Grill Islands (Masonry Kitchens)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Wood-fired stone ovens built into limestone." | Subhead: "Refractory brick domes, marine-grade stainless doors, and honed granite." | CTA: Build Outdoor Kitchen
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#175 Covered Veranda Screen Enclosures (Motorized Screens)
   * Style Family: Twilight Outdoor Architectural Washes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Warm golden-hour/twilight outdoor architectural lighting photo anchored bottom/right with airy top-left ivory scrim.
   * Hex Palette: Canvas #FAF8F5 | Primary Text #161513 | Muted Text #4F4B45 | Primary CTA #B45309 | Accent #FDE8D7
   * Google Font Pairing: Fraunces (600, -0.025em) / DM Sans / DM Mono
   * Copy: Headline: "Bug-free evenings at the press of a button." | Subhead: "Recessed Phantom-style tracks hidden inside cedar porch beams." | CTA: Measure Your Porch
   * CSS / Scrim Build Notes: linear-gradient(105deg, rgba(250,248,245,0.96) 0%, rgba(250,248,245,0.82) 48%, rgba(250,248,245,0.12) 100%)
#176 Instant Roof Square-Footage Estimator (Roofing SaaS/Local)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 98/100 (Anti-Slop 25/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 25/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Know your metal roof range in 30 seconds." | Subhead: "Enter your zip and rough footprint for an instant 24-gauge estimate." | CTA: Calculate Roof Cost
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#177 Same-Day Plumber Dispatch Status (Emergency Plumbing)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 97/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 25/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "2 master plumbers available in Barton Creek." | Subhead: "Live GPS dispatch windows with upfront flat-rate diagnostic pricing." | CTA: Claim Next Slot
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#178 HVAC Tonnage & SEER2 Quick-Check (HVAC Service)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Right-size your AC before summer hits." | Subhead: "Quick home-age and square-footage check for Manual-J sizing." | CTA: Check System Size
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#179 Solar Offset & Battery Payback Pill (Residential Solar)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "See your exact kWh offset before a call." | Subhead: "Enter your average monthly electric bill for a pure-math solar sizing." | CTA: Estimate Offset
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#180 Dumpster Size Selector Command Bar (Waste & Roll-Off)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Pick the right roll-off in three clicks." | Subhead: "Compare 15, 20, 30, and 40-yard capacities with driveway clearance." | CTA: Select Container
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#181 Handyman Task-List Quick-Booker (Handyman & Upkeep)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 98/100 (Anti-Slop 25/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 25/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Check off five repairs in one half-day visit." | Subhead: "Bundle drywall, trim, hardware, and caulking into one flat-rate block." | CTA: Build Task List
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#182 Fence Linear-Foot Instant Calculator (Fencing)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Instant cedar vs. iron pricing per foot." | Subhead: "Slide your linear footage and gate count for a transparent ballpark." | CTA: Price Your Fence
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#183 Generator kW Load-Check Hero (Standby Power)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Will a 24kW unit run both AC zones?" | Subhead: "Toggle your major appliances to verify automatic transfer sizing." | CTA: Run Load Check
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#184 Septic Inspection & Pump Reminder (Septic Maintenance)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 23/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Stay compliant with zero surprise backups." | Subhead: "Enter your tank type for your recommended pump and filter interval." | CTA: Schedule Pump-Out
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#185 Garage Floor Sq-Ft Quote Pill (Epoxy Flooring)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "2-car or 3-car bay pricing upfront." | Subhead: "Select your bay count and flake blend for a 1-day install date." | CTA: Lock Floor Price
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#186 Tree Canopy & Oak Wilt Risk Check (Arborist Care)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 96/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "Seasonal pruning windows for Texas live oaks." | Subhead: "Check safe pruning months and book a certified ISA walk-through." | CTA: Check Pruning Window
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#187 Rainwater Tank Gallon Sizing Bar (Rainwater Systems)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 95/100 (Anti-Slop 24/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 23/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "How many gallons can your roof capture?" | Subhead: "Enter roof square footage to calculate annual rainwater harvest." | CTA: Calculate Gallons
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
#188 Estate Preventative PM Checklist Hero (Property Care)
   * Style Family: Pure-Code Trade Utility & Estimator Heroes
   * Harsh Self-Grade: 97/100 (Anti-Slop 25/25 · Typography 24/25 · Surface/Contrast 24/25 · Conversion/Fit 24/25)
   * Layout Architecture: Zero-photo pure-code hero with interactive CSS-only estimator pill, live dispatch status dot, or SVG contour line.
   * Hex Palette: Canvas #FFFFFF | Primary Text #111827 | Muted Text #4B5563 | Primary CTA #15803D | Accent #E6F4EA
   * Google Font Pairing: Plus Jakarta Sans (700, -0.025em) / Figtree / JetBrains Mono
   * Copy: Headline: "48 seasonal checks, handled automatically." | Subhead: "Pure-code quarterly maintenance schedule for custom homes." | CTA: View 48-Point Plan
   * CSS / Scrim Build Notes: Pure CSS light-mode canvas (#FFFFFF / #FAF8F4) with subtle radial glow or SVG contour.
Harsh Grader Rejection Log (20 Candidates Scored <90/100)
   * R-01 Neon Purple Glass Trade SaaS (Pure-Code) — 62/100 (Anti-Slop 10, Typo 18, Contrast 16, Fit 18): Purple-to-magenta dark gradient + generic 3-card glass wall; quintessential AI slop.
   * R-02 Inter + Roboto Default Contractor (Blue-Collar) — 71/100 (Anti-Slop 12, Typo 15, Contrast 22, Fit 22): Overused Inter + Roboto pairing with zero tracking discipline or craft identity.
   * R-03 Space Grotesk + Poppins Plumber (Blue-Collar) — 68/100 (Anti-Slop 11, Typo 16, Contrast 20, Fit 21): Generic startup cliché font stack paired with rainbow gradient pill buttons.
   * R-04 Cluttered 12-Service Toggle Wall (Pure-Code) — 74/100 (Anti-Slop 18, Typo 20, Contrast 18, Fit 18): Overwhelms the hero fold with 12 switches and zero focal hierarchy.
   * R-05 Boxed 50/50 Split-Screen Frame (Blue-Collar) — 76/100 (Anti-Slop 15, Typo 20, Contrast 20, Fit 21): Hard boxed split-screen border feels dated and claustrophobic.
   * R-06 Low-Contrast Gray-on-Sand (Editorial) — 72/100 (Anti-Slop 22, Typo 19, Contrast 11, Fit 20): Fails WCAG AA contrast (#9E9A90 text on #F3ECE1 canvas).
   * R-07 Stock-Photo Smiling Hardhat (Blue-Collar) — 64/100 (Anti-Slop 10, Typo 19, Contrast 19, Fit 16): Cheesy stock-photo pose destroys authenticity and local trade trust.
   * R-08 Muddy Gray-Brown Scrim HVAC (Blue-Collar) — 73/100 (Anti-Slop 20, Typo 19, Contrast 13, Fit 21): Dirty gray-brown overlay muddies photography and reduces headline legibility.
   * R-09 Red/Yellow Flashing Coupon Banner (Blue-Collar) — 61/100 (Anti-Slop 10, Typo 16, Contrast 17, Fit 18): Aggressive discount coupon banner looks spammy and low-craft.
   * R-10 Unscrimmed Busy Jobsite Photo (Blue-Collar) — 70/100 (Anti-Slop 21, Typo 18, Contrast 11, Fit 20): Text sits directly over high-contrast foliage/equipment with no directional scrim.
   * R-11 Tiny 11px Body + 4 Equal CTAs (Blue-Collar) — 74/100 (Anti-Slop 20, Typo 14, Contrast 21, Fit 19): Competes for clicks with four equal-weight buttons and unreadable body copy.
   * R-12 Swiss Grid 9-Box Checkerboard (Neo-Brutalist) — 77/100 (Anti-Slop 16, Typo 21, Contrast 21, Fit 19): Explicitly rejected heavy Swiss checkerboard grid boxes in hero.
   * R-13 Fake AI Customer Avatar Row (Blue-Collar) — 68/100 (Anti-Slop 12, Typo 19, Contrast 20, Fit 17): AI-generated circular avatar row feels manufactured and untrustworthy.
   * R-14 Heavy Drop-Shadow Card Stack (Pure-Code) — 75/100 (Anti-Slop 15, Typo 20, Contrast 20, Fit 20): Stacked overlapping cards with heavy shadows clutter the hero fold.
   * R-15 Dark-Mode Chrome Liquid Blob (Minimal 3D) — 67/100 (Anti-Slop 12, Typo 19, Contrast 17, Fit 19): Dark-mode chrome liquid trope violates light-mode studio aesthetic.
   * R-17 3D Floating Truck Clipart (Blue-Collar) — 66/100 (Anti-Slop 11, Typo 18, Contrast 19, Fit 18): Plastic 3D service-van render looks cheap compared to real craft photography.
   * R-18 Generic Multi-Trade Carousel (Blue-Collar) — 72/100 (Anti-Slop 14, Typo 19, Contrast 20, Fit 19): Auto-rotating 5-slide hero carousel dilutes conversion and hurts LCP.
   * R-19 Full-Screen Video Loop + White Text (Blue-Collar) — 73/100 (Anti-Slop 17, Typo 19, Contrast 15, Fit 22): Heavy un-scrimmed video background tanks mobile speed and contrast.
   * R-20 Over-Styled Script Font Headline (Craftsman) — 69/100 (Anti-Slop 14, Typo 14, Contrast 21, Fit 20): Decorative cursive script headline is hard to scan on mobile screens.
