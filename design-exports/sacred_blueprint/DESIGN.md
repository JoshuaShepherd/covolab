# Design System Document: The Editorial Sanctuary

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Cathedral"**

This design system is built to honor the weight of the user's calling. For church planters—often operating under high stress and cognitive fatigue—the UI must act as a digital sanctuary. We move away from the "aggressive startup" aesthetic (sharp corners, neon gradients, frantic animations) in favor of **Soft Minimalism** and **Editorial Authority**.

The system breaks the "template" look by utilizing intentional asymmetry, oversized serif typography, and tonal layering. We treat the screen not as a grid of boxes, but as a series of curated, physical layers—fine paper, heavy ink, and frosted glass—to create an environment that feels established, stable, and deeply supportive.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule
We use color to define space rather than lines. This creates a softer, more sophisticated interface that reduces visual noise for tired eyes.

### The Palette
- **Primary (`#031632`)**: A deep, scholarly navy used for core brand presence and high-authority moments.
- **Secondary (`#48626e`)**: A soft slate that bridges the gap between the dark primary and light backgrounds.
- **Tertiary (`#2c0e00`)**: A warm, grounded earth tone used sparingly for clear, accessible calls to action.
- **Surface Tiers**: We use the `surface-container` scale (`lowest` to `highest`) to create hierarchy.

### Core Principles
- **The No-Line Rule:** Designers are strictly prohibited from using 1px solid borders to section off content. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` card sits on a `surface` background to create a "ghost" boundary.
- **Surface Hierarchy & Nesting:** Treat the UI as stacked sheets.
    - *Base:* `surface` (`#f7f9fc`)
    - *Secondary Sections:* `surface-container-low` (`#f2f4f7`)
    - *Interactive Elements:* `surface-container-lowest` (`#ffffff`) for maximum "pop" without shadows.
- **Signature Textures:** Use subtle vertical gradients transitioning from `primary` to `primary_container` for hero headers. This adds "soul" and depth that a flat hex code cannot achieve.

---

## 3. Typography: The Editorial Voice
Typography is our primary tool for establishing credibility. We pair a high-contrast serif with a functional sans-serif to balance tradition with modern utility.

- **The Display & Headline Scale (Newsreader):** Use for all headings. The serif evokes the feeling of a printed journal or a theological tome. It feels "established."
    - *Usage Tip:* Use `display-lg` with generous leading and occasional asymmetrical alignment (e.g., left-aligned with a massive left margin) to break the "standard web" feel.
- **The Body & Label Scale (Manrope):** A modern sans-serif chosen for its high x-height and open apertures, ensuring readability on mobile devices even at low brightness.
    - *Body-lg:* 1rem for standard reading. Never go smaller than `body-md` (0.875rem) for primary content to ensure WCAG AA compliance.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows and borders create "clutter." In this design system, we convey depth through light and transparency.

- **The Layering Principle:** Depth is achieved by "stacking" surface tokens. Place a `surface-container-lowest` card on a `surface-container-high` background to create a natural "lift."
- **Ambient Shadows:** When an element must float (e.g., a bottom navigation bar or a modal), use a shadow color tinted with the `on-surface` value at 4–6% opacity. Blur values should be large (24px–40px) to mimic soft, ambient light.
- **The Glassmorphism Rule:** For floating headers or mobile overlays, use semi-transparent `surface` colors with a 12px-20px backdrop-blur. This allows the content behind to bleed through subtly, preventing the UI from feeling "pasted on" and keeping the user grounded in their context.
- **The Ghost Border Fallback:** If a border is required for accessibility, use the `outline-variant` token at 15% opacity. Never use 100% opaque borders.

---

## 5. Components: Clarity & Comfort
Components are designed with "Fat Finger" accessibility (minimum 48px tap targets) and generous internal padding.

- **Buttons:**
    - *Primary:* Solid `primary` background. Use `xl` (0.75rem) roundedness. Avoid sharp 90-degree corners.
    - *Tertiary (Accent):* Use the `tertiary` color for high-priority educational "nudges."
- **Cards & Lists:**
    - **No Dividers.** Separate list items using 16px of vertical white space or by alternating background colors between `surface` and `surface-container-low`. 
    - Card containers should use `xl` (0.75rem) corner radius to feel approachable.
- **Input Fields:**
    - Use `surface-container-highest` for the input background to create a "recessed" feel. 
    - Labels must always be visible (no placeholder-only labels) using `label-md` in `on-surface-variant`.
- **Progress Trackers (Specialty Component):**
    - For church planters tracking their journey, use thick, 8px "pill" indicators using `secondary_fixed` for empty states and `primary` for completed states.

---

## 6. Do’s and Don'ts

### Do:
- **Do use generous whitespace.** If you think there is enough space, add 16px more. Users are often tired; give their eyes room to rest.
- **Do use "Newsreader" for emphasis.** Use the serif font for pull-quotes or key insights within a lesson.
- **Do use color shifts for hover states.** Transitions should be slow (300ms) and subtle (e.g., shifting from `surface-container-low` to `surface-container-high`).

### Don't:
- **Don't use "Startup Blue."** Stick to the deep `primary` navy. We are building trust, not "hype."
- **Don't use 1px borders.** It creates visual "cages." Let the content breathe.
- **Don't use high-saturation reds for errors.** Use the `error` (`#ba1a1a`) and `error_container` tokens to ensure the "calm" vibe isn't shattered by aggressive alerts.
- **Don't use center-alignment for long text.** Keep body copy left-aligned for maximum legibility. Use center-alignment only for `display-sm` titles.