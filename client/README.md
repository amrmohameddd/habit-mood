---
name: Health Tracker Design System
colors:
  surface: "#f9f9ff"
  surface-dim: "#cfdaf1"
  surface-bright: "#f9f9ff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f0f3ff"
  surface-container: "#e7eeff"
  surface-container-high: "#dee8ff"
  surface-container-highest: "#d8e3fa"
  on-surface: "#111c2c"
  on-surface-variant: "#414753"
  inverse-surface: "#263142"
  inverse-on-surface: "#ebf1ff"
  outline: "#717784"
  outline-variant: "#c1c6d5"
  surface-tint: "#005eb5"
  primary: "#005bb0"
  on-primary: "#ffffff"
  primary-container: "#1974d7"
  on-primary-container: "#fefcff"
  inverse-primary: "#a8c8ff"
  secondary: "#006d3c"
  on-secondary: "#ffffff"
  secondary-container: "#85f6ad"
  on-secondary-container: "#00723f"
  tertiary: "#006191"
  on-tertiary: "#ffffff"
  tertiary-container: "#1a7bb2"
  on-tertiary-container: "#fcfcff"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#d6e3ff"
  primary-fixed-dim: "#a8c8ff"
  on-primary-fixed: "#001b3d"
  on-primary-fixed-variant: "#00468a"
  secondary-fixed: "#88f9b0"
  secondary-fixed-dim: "#6bdc96"
  on-secondary-fixed: "#00210f"
  on-secondary-fixed-variant: "#00522c"
  tertiary-fixed: "#cbe6ff"
  tertiary-fixed-dim: "#8ecdff"
  on-tertiary-fixed: "#001e30"
  on-tertiary-fixed-variant: "#004b71"
  background: "#f9f9ff"
  on-background: "#111c2c"
  surface-variant: "#d8e3fa"
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: "700"
    lineHeight: "1.2"
  display-md:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: "700"
    lineHeight: "1.2"
  headline-lg:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: "600"
    lineHeight: "1.4"
  headline-md:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: "600"
    lineHeight: "1.4"
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.6"
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.6"
  label-lg:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: "600"
    lineHeight: "1.2"
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: "500"
    lineHeight: "1.2"
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

The brand personality of this design system is centered on **calm authority** and **approachable precision**. It aims to evoke a sense of reliability and wellness, reducing the anxiety often associated with health monitoring through a "Zen-clinical" aesthetic.

The design style is **Corporate Modern with a Minimalist focus**. It prioritizes extreme legibility and functional clarity. By utilizing heavy whitespace and a restricted, soothing color palette, the interface stays out of the user's way, allowing biometric data and health trends to take center stage. The visual language avoids decorative clutter, favoring structural integrity and soft, tactile elements that feel friendly yet medically sound.

## Colors

This design system utilizes a palette rooted in "Healing Blues" and "Vitality Greens."

- **Primary Blue (#2A7DE1):** Used for primary actions, navigation, and core branding. It communicates trust and professionalism.
- **Secondary Green (#48BB78):** Reserved for positive health indicators, success states, and growth metrics.
- **Tertiary Blue (#63B3ED):** A softer tint for secondary data visualizations or background accents.
- **Neutral Grays:** Used strictly for typography and structural borders to maintain a crisp, organized hierarchy.
- **Background:** A pure white base ensures maximum contrast and a "sterile" (in a clean, professional sense) environment for data.

## Typography

**Manrope** has been selected for its modern, geometric construction that maintains high legibility in dense data environments.

- Use **Bold/Semi-bold** weights sparingly for headlines and key metrics to create a clear information scent.
- **Regular** weight is used for all body copy to ensure a light, airy feel.
- **Label styles** use a slight letter-spacing increase to improve readability at small sizes, particularly for captions in charts or table headers.
- Maintain a generous line height (1.6) for body text to reduce eye strain during long reading sessions.

## Layout & Spacing

This design system employs a **12-column fixed grid** for desktop (max-width: 1280px) and a **fluid grid** for mobile devices.

- The spacing rhythm follows an **8px linear scale**, ensuring consistent vertical and horizontal alignment.
- **Whitespace is treated as a functional element:** Use `lg` and `xl` spacing to separate major sections, giving the user’s eyes a place to rest between complex data sets.
- Internal card padding should default to `md` (24px) to ensure content does not feel cramped against the rounded edges.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Tonal Layering**.

- Surfaces use an ultra-diffused shadow (`0px 4px 20px rgba(0, 0, 0, 0.05)`) to appear as if they are floating slightly above the background.
- Primary cards should use a white background with a subtle 1px border (`#E2E8F0`) to define their boundaries without adding visual weight.
- Use "Level 0" (Surface Color) for the page background and "Level 1" (White) for the cards. High-priority interactive elements may use a slightly more pronounced shadow on hover to provide tactile feedback.

## Shapes

The shape language is defined by **Rounded (Level 2)** corners to create a friendly and approachable interface.

- Standard components (buttons, input fields) utilize a **0.5rem (8px)** radius.
- Container elements and Cards utilize a **1rem (16px)** radius to emphasize the "card-based" architecture.
- For interactive elements like progress bars or chips, use the **rounded-xl (1.5rem)** or full pill-shape to distinguish them from structural containers.

## Components

- **Cards:** The primary container. Must include a 16px corner radius, a subtle border, and a soft ambient shadow. Group related metrics within a single card to maintain a clean layout.
- **Buttons:** Use high-contrast primary blue for main actions. Secondary buttons should use a ghost style (border only) or a light blue tint. Corners are 8px.
- **Input Fields:** Minimalist design with a 1px border. Focus states should transition the border color to the primary blue with a soft outer glow.
- **Chips/Badges:** Used for status indicators (e.g., "Normal," "Elevated"). These should use the pill-shape (32px radius) and low-saturation background tints derived from the primary and secondary colors.
- **Progress Rings & Charts:** Utilize the secondary green for health goals and primary blue for general data. Line weights in charts should be consistent (2px) with rounded caps.
- **Lists:** Use generous vertical padding (16px) between list items and subtle separators to maintain the airy, professional feel.
