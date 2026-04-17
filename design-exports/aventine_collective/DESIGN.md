# Design System Strategy: The Living Resource

## 1. Overview & Creative North Star
This design system is built to move church planting from a static "organization" to a dynamic, "Living Resource." The Creative North Star for this system is **"Architectural Editorial."** 

Unlike generic community platforms that rely on heavy boxes and rigid grids, this system uses intentional asymmetry, expansive whitespace, and tonal layering to create a digital environment that feels both grounded and aspirational. We are not just building a website; we are building a sanctuary for innovation. By breaking the standard "template" look with overlapping elements and high-contrast typography, we communicate that church planting is a blend of sacred tradition and modern, entrepreneurial energy.

---

## 2. Colors: Tonal Architecture
The palette is rooted in a deep, sophisticated Indigo (`primary: #2a14b4`) and a vibrant, life-giving Teal (`secondary: #006a61`), set against a canvas of soft, luminous whites (`surface: #faf8ff`).

### The "No-Line" Rule
To achieve a high-end editorial feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined solely through background color shifts.
- Use `surface_container_low` (`#f2f3ff`) to define a section against the main `surface`.
- Use `surface_container_highest` (`#dae2fd`) for high-impact content areas that need to "recede" or "anchor" the eye.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. 
- **Base:** `surface` (`#faf8ff`)
- **Layer 1:** `surface_container_low` for large content blocks.
- **Layer 2 (The Interactive Layer):** `surface_container_lowest` (`#ffffff`) for cards or floating modules. Placing a "Lowest" white card on a "Low" background creates a soft, natural lift that looks premium and intentional.

### The "Glass & Gradient" Rule
To add "soul" to the digital experience:
- **Floating Elements:** Use Glassmorphism for navigation bars and floating action panels. Apply `surface` at 80% opacity with a `20px` backdrop-blur.
- **Vibrancy:** Apply subtle linear gradients (from `primary` to `primary_container`) for hero backgrounds or primary CTAs. This prevents the "flat" look and introduces professional depth.

---

## 3. Typography: Editorial Authority
We utilize two high-performance sans-serifs to balance utility with personality.

- **Display & Headlines (Manrope):** This is our "voice." **Manrope** provides a geometric yet friendly tone. Use `display-lg` (`3.5rem`) for hero statements to create a bold, "Behance-style" entry point.
- **Body & Titles (Inter):** This is our "engine." **Inter** is used for maximum readability in resource-rich contexts.
- **The Hierarchy Strategy:** Create massive contrast. Pair a `display-md` headline with a `body-md` description. The "gap" in scale creates a sophisticated, modern aesthetic that feels curated rather than crowded.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are often messy. In this system, depth is achieved through light and tone.

- **The Layering Principle:** Use the `surface_container` tiers. A `surface_container_high` module sitting inside a `surface_container_low` section provides clear visual hierarchy without a single line of CSS border.
- **Ambient Shadows:** When a "float" is necessary (e.g., a primary resource card), use a shadow with a 24px blur and 4% opacity. The shadow color should be derived from `on_surface` (`#131b2e`) to mimic natural, ambient light.
- **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline_variant` token at **15% opacity**. This creates a "suggestion" of a container rather than a hard cage.

---

## 5. Components: The Building Blocks

### Buttons
- **Primary:** Rounded-xl (`0.75rem`) or Full. Background: Gradient from `primary` to `primary_container`. Text: `on_primary`.
- **Secondary:** Surface-only with a "Ghost Border." Focus on the `secondary` (`#006a61`) color for text and icons to signify life and growth.
- **Interaction:** On hover, buttons should shift slightly in elevation (subtle shadow) rather than just changing color.

### Cards & Resource Modules
- **Rule:** No dividers. Use `title-md` for headers and `body-sm` for metadata. 
- **Layout:** Use asymmetrical padding (e.g., more padding at the bottom than the top) to give the content a "weighted" editorial feel. 
- **Backgrounds:** Use `surface_container_low` as the card base to make it feel integrated into the page.

### Input Fields
- **Aesthetic:** Minimalist. No background fill—only a bottom "Ghost Border."
- **Focus State:** The border transitions to a 2px `primary` Indigo. Helper text uses `label-md` in `on_surface_variant`.

### Specialized Components
- **The "Growth Path" Stepper:** Use `secondary_container` for completed steps and `surface_dim` for upcoming ones. Avoid lines; use the proximity of elements to show connection.
- **The Resource Hub Grid:** Use a "Masonry" style layout for church planting resources to emphasize a "collection" of unique tools rather than a repetitive list.

---

## 6. Do's and Don'ts

### Do:
- **Embrace White Space:** If you think there is enough space, add 24px more. White space is "clarity" in a church-planting context.
- **Use "Signature" Overlaps:** Allow images to slightly overlap the edge of a `surface_container` to break the "boxed-in" feel.
- **Mix Type Weights:** Use `Manrope Bold` for headlines and `Inter Regular` for body to create a clear visual path.

### Don't:
- **Don't use 100% Black:** Always use `on_surface` (`#131b2e`) for text. It’s softer, more professional, and easier on the eyes.
- **Don't use Standard Grids:** While the underlying structure is 12 columns, feel free to offset content by 1 or 2 columns to create a custom, high-end layout.
- **Don't use hard corners:** Stick to the `xl` (`0.75rem`) rounding for cards and `md` (`0.375rem`) for smaller UI elements to maintain a "welcoming" brand personality.