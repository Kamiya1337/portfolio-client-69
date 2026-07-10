---
name: Academic Editorial
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5a403c'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8e706b'
  outline-variant: '#e3beb8'
  surface-tint: '#b52619'
  primary: '#610000'
  on-primary: '#ffffff'
  primary-container: '#8b0000'
  on-primary-container: '#ff907f'
  inverse-primary: '#ffb4a8'
  secondary: '#a23c36'
  on-secondary: '#ffffff'
  secondary-container: '#fd8176'
  on-secondary-container: '#731a17'
  tertiary: '#2c2d2a'
  on-tertiary: '#ffffff'
  tertiary-container: '#424340'
  on-tertiary-container: '#b0afac'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#920703'
  secondary-fixed: '#ffdad6'
  secondary-fixed-dim: '#ffb4ac'
  on-secondary-fixed: '#410002'
  on-secondary-fixed-variant: '#832521'
  tertiary-fixed: '#e4e2de'
  tertiary-fixed-dim: '#c8c6c3'
  on-tertiary-fixed: '#1b1c1a'
  on-tertiary-fixed-variant: '#474744'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 84px
    fontWeight: '400'
    lineHeight: 92px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 42px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  label-caps:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.1em
spacing:
  margin-page: 64px
  gutter-editorial: 32px
  stack-sm: 8px
  stack-md: 24px
  stack-lg: 48px
  stack-xl: 96px
---

## Brand & Style
The design system is rooted in the "Academic Editorial" aesthetic—a blend of scholarly prestige and high-fashion boutique sensibilities. It targets an audience that values intellectual depth, artisanal quality, and refined storytelling. The emotional response is one of warmth, nostalgia, and curated excellence.

The style leverages **Minimalism** through generous whitespace and **Tactile** design through subtle paper textures and hand-drawn motifs. It avoids the sterile, repetitive patterns of modern SaaS in favor of asymmetrical, book-like compositions. Decorative elements like ribbons and bows are used as structural anchors or soft corner flourishes, softening the formal academic foundation with a touch of personal, handcrafted charm.

## Colors
The palette is built on a foundation of "Warm Parchment" (#fdfbf7), providing a softer, more organic reading experience than pure white. 

- **Primary (Deep Cherry):** Used for oversized headlines, primary calls to action, and key brand motifs.
- **Secondary (Muted Burgundy):** Used for hover states, deep emphasis, and structural borders.
- **Tertiary (Paper Base):** The primary background color. Can be layered with a subtle noise texture to simulate high-weight stock paper.
- **Neutral:** A very dark charcoal used exclusively for body text to ensure high legibility without the harshness of pure black.
- **Accent (Faded Blush):** Used for secondary illustrations (like the light bows in the reference) to provide depth without competing with the content.

## Typography
Typography is the primary vehicle for the "Editorial" feel. 

**Playfair Display** is utilized for its high-contrast strokes and exquisite italic variants. Large display titles should almost always use the italic weight to evoke handwriting or vintage mastheads. 

**Work Sans** provides a functional, neutral counterpoint. It is used for long-form reading and functional labels. The contrast between the expressive serif and the utilitarian sans-serif creates the "Academic" tension—the balance of art and information. 

Line heights are intentionally generous (1.6x - 1.8x for body text) to reinforce the premium, unhurried atmosphere of the design system.

## Layout & Spacing
The layout philosophy rejects standard grids in favor of an **Editorial Composition** model. 

- **Asymmetry:** Key elements (images, quotes) should often be offset from the center or bleed off the edge of the container to create a sense of movement.
- **The "Safe Margin":** A wide 64px gutter surrounds the primary viewport, ensuring content never feels cramped.
- **Vertical Rhythm:** Use the `stack-xl` (96px) spacing for major section breaks to allow the "paper" background to breathe.
- **Mobile Reflow:** On mobile, asymmetry is reduced to a single-column layout, but the wide top and bottom margins are preserved to maintain the premium feel.

## Elevation & Depth
In this design system, depth is achieved through **Tonal Layers** rather than shadows. 

Avoid drop shadows. Instead, use "Paper Stacking": 
- **Level 0:** The base cream background with texture.
- **Level 1:** Slightly lighter or darker cream panels used to group related content, often with a 1px border in Muted Burgundy.
- **Visual Depth:** Created by overlapping elements (e.g., a ribbon illustration slightly overlapping a photograph). 

If a shadow is absolutely necessary for a floating element (like a modal), use a very large, ultra-soft, low-opacity burgundy tint (#630d0d at 5% opacity) to simulate the way paper casts a soft ambient shadow on a desk.

## Shapes
The shape language is primarily **Sharp (0px)**. 

Sharp corners evoke the edges of cut paper, hardcover books, and formal stationery. Do not use rounded corners for cards, buttons, or images. 

The only "roundness" in the system comes from the decorative ribbon illustrations and the circular profile avatars, which act as organic breaks in an otherwise structured, rectilinear world.

## Components

### Buttons
Buttons are strictly rectangular.
- **Primary:** Deep Cherry background with Cream text. 
- **Secondary:** Transparent background with a 1px Burgundy border and Burgundy text.
- **Hover:** Text underlines with a thin 1px line, moving slightly upward.

### Input Fields
Inputs should look like lines on a page. Use a 1px bottom-border only. Labels should use `label-caps` and sit above the line.

### Cards
Avoid the "container" look. Use "Editorial Groups": a headline, a small piece of body text, and a sharp-edged image with no border. Grouping is implied by proximity and whitespace rather than a box.

### Ribbons & Bows
These are functional decorative components. 
- Use a **Ribbon** to anchor "Featured" tags or category labels.
- Use a **Bow** as a subtle divider or a corner flourish for high-importance modals or headers.

### Lists
Lists should use custom Deep Cherry "dash" markers instead of standard bullets, mimicking hand-inked annotations.