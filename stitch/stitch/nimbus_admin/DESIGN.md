# Design System Document

## 1. Overview & Creative North Star: "The Digital Atélier"

This design system is not a rigid framework of boxes and lines; it is a **Digital Atélier**. It treats the admin dashboard as a premium, curated workspace where high-density data is handled with the grace of an editorial layout. 

The Creative North Star focuses on **Effortless Authority**. We move away from the "cluttered database" look by utilizing intentional white space, sophisticated tonal layering, and high-contrast typography. By prioritizing background shifts over borders and utilizing subtle glassmorphism, we create a UI that feels light, breathable, and premium—transforming routine commerce management into an elevated experience.

---

## 2. Colors: Tonal Architecture

Our palette is anchored by the deep, authoritative Nuvem Blue, balanced by a sophisticated range of neutral surfaces that define hierarchy without visual noise.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off content. Boundaries must be defined solely through background color shifts. A section should sit on `surface-container-low` (#f3f3f3) against a `surface` (#f9f9f9) background. Structural integrity comes from color geometry, not lines.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine paper. 
- **Base Layer:** `surface` (#f9f9f9)
- **Primary Workspaces:** `surface-container-lowest` (#ffffff) for cards or main content areas to make them "pop."
- **Secondary Utility:** `surface-container` (#eeeeee) for sidebars or recessed navigation.

### The "Glass & Gradient" Rule
To escape the "flat" look of standard dashboards, use Glassmorphism for floating elements (like modals or tooltips). Use semi-transparent surface colors with a `backdrop-blur` of 12px–20px. 

### Signature Textures
Main CTAs and Hero moments should utilize a subtle linear gradient:
- **From:** `primary` (#003b93) 
- **To:** `primary_container` (#0050c3)
This creates a "soulful" depth that a flat hex code cannot replicate, suggesting light and movement.

---

## 3. Typography: Editorial Precision

The system utilizes a dual-font strategy to balance character with utility.

- **Display & Headlines (Plus Jakarta Sans):** These are our "Brand Voice" moments. With a weight of 99%, use these for large headers to convey confidence. The wide apertures and modern geometric shapes of Jakarta Sans provide a friendly yet professional air.
- **Body & Titles (Inter):** Our "Functional Voice." Inter is chosen for its exceptional readability at small sizes and high data density. 

**Hierarchy as Identity:** 
Large `display-lg` typography should be paired with generous `spacing-16` to create an "Editorial" feel. Use `headline-sm` for card titles to ensure authority without taking up excessive vertical real estate in data-heavy views.

---

## 4. Elevation & Depth: Tonal Layering

We avoid the "card-on-gray" cliché by using elevation as a functional tool, not a stylistic flourish.

- **The Layering Principle:** Stacking determines importance. Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural lift that guides the eye naturally.
- **Ambient Shadows:** For floating components (Modals/Popovers), shadows must be extra-diffused. 
    - **Blur:** 32px to 64px.
    - **Opacity:** 4%–6%.
    - **Color:** Use a tinted version of `on-surface` (#1a1c1c) to mimic natural light.
- **The "Ghost Border" Fallback:** If a border is essential for accessibility (e.g., in high-contrast modes), use the `outline-variant` token at **15% opacity**. 100% opaque borders are strictly forbidden.
- **Backdrop Blurs:** When a user opens a fly-out menu, the content underneath should be visible but blurred, keeping the user grounded in their current context while highlighting the new interaction layer.

---

## 5. Components: Refined Primitives

### Buttons
- **Primary:** Rounded (`radius-full`), featuring the signature Primary-to-Container gradient. High internal horizontal padding (`spacing-6`).
- **Secondary:** `surface-container-lowest` background with a `ghost-border`. 
- **Tertiary:** Text-only, using `primary` color, with a `surface-variant` hover state.

### Input Fields & Forms
- **The Floating Input:** Use `surface-container-lowest` for the input fill. Focus states should not use a thick border, but rather a 2px glow using `primary` at 20% opacity.
- **Validation:** Error states use `error` (#ba1a1a) text with a `error_container` (#ffdad6) background shift for the entire input row to ensure it is unmissable.

### Tables (Data Density)
- **The No-Divider Table:** Forbid horizontal lines between rows. Use a alternating background shift (`surface` vs `surface-container-low`) or simply generous vertical white space (`spacing-4`).
- **Interactive Rows:** On hover, a row should transition to `primary_fixed` (#dae2ff) at 30% opacity to highlight selection without jarring the user.

### Cards
- **Construction:** Use `radius-lg` (1rem). No borders. Use `surface-container-lowest` on a `surface` background to define the container.

---

## 6. Do’s and Don’ts

### Do:
- **Use Asymmetry:** Place a large `display-md` title off-center to create an editorial, high-end look.
- **Embrace White Space:** If data density is high, increase the gutter spacing between containers to `spacing-8` to allow the eye to rest.
- **Use Nested Surfaces:** Place a `label-md` chip with a `secondary_container` background inside a `surface-container-lowest` card.

### Don’t:
- **Don’t use 1px black or grey borders.** It breaks the "Digital Atélier" feel and makes the UI look like a template.
- **Don’t use standard Drop Shadows.** Avoid the "fuzzy-bottom" look; stick to our Ambient Shadow or Tonal Layering rules.
- **Don’t crowd the headers.** Let your Plus Jakarta Sans headlines breathe. If a header is crowded, the brand loses its "Premium" authority.
- **Don’t use pure black (#000000).** Use `on-surface` (#1a1c1c) for all text to maintain a softer, more professional contrast ratio.