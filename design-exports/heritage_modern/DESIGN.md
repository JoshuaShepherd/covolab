# Design System Specification: The Quiet Authority

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Sanctuary."** 

Unlike traditional educational platforms that use aggressive "gamification" or high-energy startup aesthetics, this system is built for the "tired user"—the covocational leader balancing a career and a spiritual calling. We reject the "template" look of rigid grids and 1px borders. Instead, we embrace a **High-End Editorial** approach characterized by intentional asymmetry, generous negative space, and tonal depth. The goal is to create an environment that feels dignified, grounded, and profoundly calm.

### Breaking the Template
*   **Intentional Asymmetry:** Avoid perfectly centered layouts for everything. Use offset typography and varied column widths to create an editorial, magazine-like feel.
*   **Breathing Room:** We prioritize "white space" as a functional component. It is not "empty"; it is a tool to reduce cognitive load.
*   **The Human Touch:** Softened corners and organic tonal shifts replace the cold, sharp edges of standard enterprise software.

---

## 2. Colors & Surface Philosophy
The palette is grounded in earthen charcoals (`primary: #1C282E`) and warm ivories (`background: #FAF9F5`). We avoid pure blacks and neon accents to prevent eye strain.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off content. Boundaries must be defined solely through background color shifts or subtle tonal transitions. For example, a `surface-container-low` card sitting on a `surface` background provides all the definition a user needs without the visual noise of a line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-weight paper.
*   **Base:** `surface` (#FAF9F5)
*   **Subtle Recess:** `surface-container-low` (#F4F4F0) for secondary content areas.
*   **Raised Content:** `surface-container-lowest` (#FFFFFF) for primary cards or interactive modules.
*   **Information Density:** Use `surface-container-high` (#E8E8E4) only for nested utility elements within a card.

### The "Glass & Soul" Rule
To add professional polish without "flash," use **Glassmorphism** for floating elements (like navigation bars or modals). 
*   **Implementation:** Use a semi-transparent `surface` color with a `backdrop-filter: blur(20px)`.
*   **Gradients:** Use "Micro-Gradients" for primary CTAs. Transition from `primary` (#1C282E) to `primary-container` (#323E44) at a 135-degree angle. This adds a "lithographic" depth that flat colors lack.

---

## 3. Typography
We employ a "Dual-Tone" typographic strategy: an authoritative Serif for reflection and a high-legibility Sans-Serif for action.

*   **The Voice (Newsreader):** Used for `display` and `headline` levels. This serif font communicates heritage, wisdom, and dignity. Use `headline-lg` (2rem) for section intros to establish a "study-like" atmosphere.
*   **The Engine (Manrope):** Used for `title`, `body`, and `label` levels. Manrope provides the geometric clarity needed for users who may be scrolling through lessons late at night. 

**Hierarchy Note:** Always pair a `headline-md` serif with a `body-lg` sans-serif. The contrast in stroke weight and style creates an immediate visual anchor, guiding the eye to the most important "thought" first.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering**, not structural shadows.

*   **The Layering Principle:** Instead of a drop shadow, place a `surface-container-lowest` (#FFFFFF) card on a `surface-container-low` (#F4F4F0) background. This creates a soft, natural lift.
*   **Ambient Shadows:** If a "floating" effect is required (e.g., a mobile menu), use a shadow with a blur of `40px` and an opacity of `6%`. The shadow color must be a tinted version of `on-surface` (#1A1C1A), never pure black.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` (#C4C6CD) at **15% opacity**. This creates a suggestion of a boundary rather than a hard barrier.

---

## 5. Components

### Buttons & Interaction
*   **Primary:** Uses the Micro-Gradient (`primary` to `primary-container`). 12px (`md`) roundedness. Large padding (16px top/bottom, 32px left/right) to ensure high tap-target accessibility.
*   **Secondary:** No fill. A "Ghost Border" (outline-variant @ 20%) with `primary` text.
*   **Tertiary:** Text-only with a subtle `secondary-container` (#C4E6E6) background on hover.

### Cards & Content Modules
*   **Constraint:** Zero dividers. 
*   **Separation:** Use 32px–48px of vertical whitespace between content blocks.
*   **Surface:** Primary cards use `surface-container-lowest` (#FFFFFF) with a `DEFAULT` (0.5rem) or `lg` (1rem) corner radius.

### Input Fields
*   **Style:** Minimalist. No bottom line only. Use a full-enclosure box with `surface-container-low` fill. 
*   **Focus State:** Shift background to `surface-container-lowest` and add a 1px `primary` ghost-border. This creates a "lighting up" effect that feels premium and responsive.

### Specialized Component: The "Reflective Module"
Given the educational context, use a "Reflective Module" for deep-thinking prompts.
*   **Style:** `tertiary-container` (#304035) background, `on-tertiary-container` (#99AB9D) text, using `headline-sm` serif typography. It should look like a call-out in a high-end journal.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use `secondary` (#446464) and `tertiary` (#1A2A20) colors for quiet emphasis in labels or chips.
*   **Do** utilize the `XL` (1.5rem) rounding for large-scale containers to soften the overall "vibe" of the platform.
*   **Do** ensure all text on `background` meets a 7:1 contrast ratio where possible, but never lower than 4.5:1.

### Don’t:
*   **Don't** use "Startup Blue" or aggressive "Action Reds." Stick to the slate and teal tones.
*   **Don't** use icons as the sole carrier of meaning. Pair them with a `label-md` for clarity.
*   **Don't** use traditional dividers (lines). Use a 16px–24px jump in the spacing scale to indicate a new content group.
*   **Don't** use "Hype" language. The UI should step back and let the educational content lead.