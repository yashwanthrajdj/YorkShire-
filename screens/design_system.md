# Design System Strategy: The Artisan Editorial

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Atelier."** 

Unlike generic e-commerce templates that rely on rigid grids and heavy borders, this system treats the screen as a tactile, high-end editorial spread. We are moving away from "web-native" aesthetics toward something that feels printed on heavy, cream-stock paper. The goal is to evoke the smell of flour and the warmth of a wood-fired oven through **intentional asymmetry, overlapping organic layers, and high-contrast typography scales.** 

We break the "template" look by allowing images of artisanal loaves to bleed off the edge of containers and using oversized serif displays that command authority and trust.

---

## 2. Colors & Tonal Depth
Our palette is rooted in the earth: grains, yeast, and fire. 

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning. We do not use "boxes" to contain content. Boundaries must be defined solely through:
*   **Background Color Shifts:** Use `surface-container-low` (#f7f3ec) for the main body and `surface-container` (#f1ede6) to define a featured recipe or product block.
*   **Tonal Transitions:** Use soft changes between `surface` and `surface-variant` to imply structure without visual noise.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine parchment. 
*   **Level 0 (Base):** `surface` (#fdf9f2) - The main canvas.
*   **Level 1 (Sections):** `surface-container-low` (#f7f3ec) - For secondary content areas.
*   **Level 2 (Cards/Floating):** `surface-container-lowest` (#ffffff) - Used for high-priority cards to create a "lifted" feel against the cream background.

### Signature Textures & Gradients
To provide "visual soul," use the **Caramel Crust Gradient**:
*   **Token:** `gradient-caramel-deep`
*   **Values:** `primary-container` (#3d2b1f) to `secondary` (#885200).
*   **Application:** Use for primary CTA backgrounds and Hero headers to mimic the rich browning of a perfect sourdough crust.

---

## 3. Typography: The Editorial Voice
We use typography to bridge the gap between "Handcrafted" and "Professional."

*   **Display & Headlines (Playfair Display):** These are our "Artisan" elements. High-contrast serifs should be used with generous letter-spacing (or slightly tightened for large displays) to convey premium elegance. Use `display-lg` for hero statements to evoke a luxury magazine feel.
*   **Body & UI (DM Sans / Manrope):** The "Trustworthy" element. This sans-serif is used for legibility. Its geometric nature provides a clean counterpoint to the organic curves of the serif headings.
*   **The Hierarchy Rule:** Always pair a `headline-lg` in Playfair Display with a `label-md` in DM Sans (All Caps, 0.05em tracking) to create a sophisticated, labeled-gallery aesthetic.

---

## 4. Elevation & Depth
We eschew "material" shadows in favor of **Ambient Tonal Layering.**

*   **The Layering Principle:** Depth is achieved by stacking. Place a `surface-container-lowest` card (Pure White) on a `surface-container-high` (#ebe8e1) background. This creates a natural, soft separation.
*   **Ambient Shadows:** When a float is required (e.g., a "Quick Add" cart button), use an ultra-diffused shadow: `box-shadow: 0px 20px 40px rgba(61, 43, 31, 0.06);`. Notice the shadow is a tinted version of our `primary` brown, not grey.
*   **The Glassmorphism Rule:** For navigation bars or mobile overlays, use `surface` at 80% opacity with a `12px` backdrop-blur. This allows the warm tones of product photography to bleed through, maintaining a "soft" edge.

---

## 5. Components

### Buttons
*   **Primary:** Background: `gradient-caramel-deep`; Text: `on-primary` (#ffffff); Radius: `sm` (0.125rem) for a sharp, sophisticated edge.
*   **Secondary:** Background: Transparent; Border: **Ghost Border** (`outline-variant` at 20% opacity); Text: `primary` (#26170c).
*   **Tertiary:** Text only; `secondary` (#885200) with a `label-md` weight.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   **Execution:** Use `spacing-8` (2.75rem) to separate list items. For product cards, use a `surface-container-low` background with an image that slightly overlaps the top boundary of the card to create a 3D, artisan feel.

### Input Fields
*   **Refinement:** Use "Minimalist Underlines" rather than boxes. A 1px `outline-variant` bottom-border only. On focus, transition to `secondary` (Caramel Gold).

### Signature Component: "The Crust Badge"
*   A custom `chip` variant using `tertiary-container` (#15351d) for "Organic" or "Sourdough" labels. Use `tertiary-fixed` text to maintain a soft, high-end botanical feel.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical margins. If the left margin is `spacing-12`, try a `spacing-20` for the right to create an editorial layout.
*   **Do** use `sage-green` (`tertiary`) sparingly as an accent for "Success" states or botanical callouts to reinforce the "fresh" brand pillar.
*   **Do** use the `xl` (0.75rem) corner radius only for large containers; use `sm` for buttons to maintain a "refined" rather than "bubbly" look.

### Don't
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#1c1c18) to keep the warmth of the palette.
*   **Don't** use standard "drop shadows." If a component doesn't feel separated enough, increase the background contrast between the two `surface-container` tiers instead.
*   **Don't** center-align long blocks of body text. Maintain left-alignment for a clean, professional editorial structure.

---

## 7. Spacing & Rhythm
Rhythm is dictated by whitespace. To achieve a "Premium" feel, we double the standard padding. 
*   **Hero Padding:** Use `spacing-24` (8.5rem) to let the brand story breathe.
*   **Component Gap:** Use `spacing-4` (1.4rem) as the base unit for internal card elements.

This design system is not a set of constraints, but a recipe for elegance. Use these tokens to build something that feels as intentional as a hand-scored loaf of bread.
