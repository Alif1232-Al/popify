---
name: Midnight Ambient
colors:
  surface: '#141218'
  surface-dim: '#141218'
  surface-bright: '#3b383e'
  surface-container-lowest: '#0f0d13'
  surface-container-low: '#1d1b20'
  surface-container: '#211f24'
  surface-container-high: '#2b292f'
  surface-container-highest: '#36343a'
  on-surface: '#e6e0e9'
  on-surface-variant: '#cbc4d2'
  inverse-surface: '#e6e0e9'
  inverse-on-surface: '#322f35'
  outline: '#948e9c'
  outline-variant: '#494551'
  surface-tint: '#cfbcff'
  primary: '#cfbcff'
  on-primary: '#381e72'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#6750a4'
  secondary: '#cdc0e9'
  on-secondary: '#342b4b'
  secondary-container: '#4d4465'
  on-secondary-container: '#bfb2da'
  tertiary: '#e7c365'
  on-tertiary: '#3e2e00'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#141218'
  on-background: '#e6e0e9'
  surface-variant: '#36343a'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-md:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 16px
  margin-mobile: 20px
  margin-desktop: 48px
---

## Brand & Style
The design system is centered on the concept of "Midnight Solitude"—the emotional, intimate experience of listening to music during a rainy night. It prioritizes immersion and emotional resonance over utility-first density. 

The style is **Modern Minimalist with Glassmorphic layering**. It utilizes a "Dark Mode First" philosophy where depth is created not through light, but through varying levels of shadow, translucency, and colored ambient glows. The interface should feel like a window into a different atmosphere, evoking nostalgia and a sense of calm. High-end finishes like backdrop blurs and subtle noise textures are essential to prevent the dark interface from feeling flat or sterile.

## Colors
The palette is rooted in the depth of a night sky. The primary background uses **Deep Black (#050505)** to ensure OLED true-blacks, while **Dark Charcoal** and **Midnight Blue** provide the foundation for container surfaces.

**Accents & Glows:**
- **Soft Neon Green:** Reserved for primary actions (Play, Active states) and progress bars.
- **Dim Purple & Warm Orange:** Used for ambient background glows (mesh gradients) behind album art or specialized playlists to evoke "Nostalgic" and "Emotional" moods.
- **Bluish Ambient Light:** Used for subtle border highlights and secondary interactions, mimicking the cool light of a city at night.

## Typography
This design system utilizes **Inter** for its exceptional legibility and neutral character, allowing the music's visual assets to lead. 

Headings are bold and elegant, featuring tighter letter-spacing to feel premium and "editorial." Body text maintains generous line-height for readability during long browsing sessions. Labels use a slight uppercase tracking to distinguish them from standard prose. On mobile devices, display sizes are scaled down to ensure the emotional impact of the typography is maintained without causing horizontal overflow.

## Layout & Spacing
The layout follows a **fluid grid** model with significant negative space to promote a "Minimalist" feel. 

- **Mobile:** A single-column vertical scroll with 20px side margins. 
- **Desktop:** A 12-column grid with 48px margins and 24px gutters.
- **Rhythm:** Spacing follows a 4px/8px baseline. Content groupings should favor `md (24px)` spacing to ensure the UI feels "breathable" and high-end.

Large sections (like the Player or Featured Artist) should span the full width or large column blocks to maximize the "Immersive" experience.

## Elevation & Depth
Depth is created through **Glassmorphism and Ambient Glows** rather than traditional shadows.

1.  **Base Layer:** Deep Black (#050505).
2.  **Surface Layer:** Midnight Blue/Charcoal containers with 60-80% opacity and a `20px to 40px` backdrop blur.
3.  **Active Layer:** Elements that are "playing" or selected emit a soft, diffused `box-shadow` using the accent color (e.g., Green or Purple) with a blur radius of at least `32px` at low opacity (20%).
4.  **Borders:** Use 1px "Ghost Borders"—semi-transparent white (10% opacity) or subtle bluish light to define edges without adding visual weight.

## Shapes
The shape language is smooth and approachable. The standard radius is `0.5rem (8px)`, while larger containers and cards use `1rem (16px)` to create a softer, more modern aesthetic. 

Album art and primary action buttons (like Play) should utilize the `rounded-xl` setting or a full pill-shape to draw the eye and reinforce the "Smooth" tactile feel of the system.

## Components

- **Buttons:** Primary buttons are pill-shaped with a vibrant Neon Green background. Secondary buttons use a glassmorphic style (blurred background with white border).
- **Glassmorphic Cards:** Used for albums and playlists. They feature a 1px inner border and a slight `10%` white overlay to catch the "light" from the ambient background.
- **Glow States:** Active items (the current song in a list) should have a soft left-hand glow or a subtle background gradient that fades from the accent color to transparent.
- **Lists:** Clean, high-contrast rows. The "Active" row should feature a glowing typography treatment or a subtle "breathing" animation.
- **Input Fields:** Dark, recessed backgrounds with a glowing border-bottom on focus.
- **Music Player (PWA):** A full-screen "Immersive" mode featuring a mesh gradient background that reacts to the dominant colors of the current album art.
- **Chips:** Small, rounded tags used for genres, featuring a semi-transparent Midnight Blue background and white text.