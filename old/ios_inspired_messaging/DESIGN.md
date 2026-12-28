---
name: iOS-Inspired Messaging
colors:
  surface: '#faf9fe'
  surface-dim: '#dad9df'
  surface-bright: '#faf9fe'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f8'
  surface-container: '#eeedf3'
  surface-container-high: '#e9e7ed'
  surface-container-highest: '#e3e2e7'
  on-surface: '#1a1b1f'
  on-surface-variant: '#414755'
  inverse-surface: '#2f3034'
  inverse-on-surface: '#f1f0f5'
  outline: '#717786'
  outline-variant: '#c1c6d7'
  surface-tint: '#005bc1'
  primary: '#0058bc'
  on-primary: '#ffffff'
  primary-container: '#0070eb'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#5d5e60'
  on-secondary: '#ffffff'
  secondary-container: '#dfdfe1'
  on-secondary-container: '#616365'
  tertiary: '#006b27'
  on-tertiary: '#ffffff'
  tertiary-container: '#008733'
  on-tertiary-container: '#f7fff2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#e2e2e4'
  secondary-fixed-dim: '#c6c6c8'
  on-secondary-fixed: '#1a1c1d'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#72fe88'
  tertiary-fixed-dim: '#53e16f'
  on-tertiary-fixed: '#002107'
  on-tertiary-fixed-variant: '#00531c'
  background: '#faf9fe'
  on-background: '#1a1b1f'
  surface-variant: '#e3e2e7'
typography:
  large-title:
    fontFamily: Inter
    fontSize: 34px
    fontWeight: '700'
    lineHeight: 41px
    letterSpacing: 0.37px
  title-1:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: 0.36px
  title-2:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0.35px
  title-3:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 25px
    letterSpacing: 0.38px
  headline:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: -0.41px
  body:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.41px
  callout:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 21px
    letterSpacing: -0.32px
  subheadline:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: -0.24px
  footnote:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: -0.08px
  caption-1:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  margin-page: 16px
  gutter-bubble: 8px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 20px
  header-height: 44px
  nav-bar-height: 83px
---

## Brand & Style
The design system is engineered to replicate the familiar, reliable, and high-performance feel of native iOS communication interfaces. It prioritizes clarity, immediate recognition, and tactile feedback to ensure users feel "at home" within a PWA environment.

The aesthetic follows **Corporate / Modern** principles with heavy influences of **Glassmorphism**. It utilizes a "content-first" philosophy where the interface recedes to highlight user conversations. The style is defined by soft shapes, high-legibility typography, and the strategic use of background blurs to maintain context during navigation.

## Colors
The color palette is rooted in the classic iOS ecosystem. **Primary Blue** is reserved for actionable items, links, and outgoing message bubbles to denote user intent. **Secondary Gray** serves as the container for incoming information, providing a neutral, low-strain contrast against the primary white background.

**Tertiary Green** is used sparingly for specific success states or alternative message types (SMS), while the **Neutral Gray** is utilized for metadata and inactive states. The background is a crisp pure white to maximize readability and ensure the glassmorphic blurs in the header and footer remain vibrant and clean.

## Typography
This design system uses **Inter** as the primary typeface to emulate the San Francisco system font. The hierarchy is strictly based on the Apple Human Interface Guidelines (HIG), utilizing dynamic type sizes that prioritize legibility on mobile screens.

Headlines use semi-bold and bold weights to provide clear entry points, while body text maintains a consistent 17px base for optimal reading comfort. Letter spacing is slightly tightened for larger headings and loosened for smaller captions to ensure maximum clarity across all optical sizes.

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for the 375pt–430pt mobile viewport range. A standard **16px side margin** is applied to all primary content containers. 

Messaging-specific rhythm is established with an 8px gutter between message bubbles of different authors and a 2px vertical gap between bubbles from the same author to create visual grouping. The header and navigation areas use fixed heights (44px for top bars) to match the native iOS chrome, ensuring the PWA feels integrated into the operating system's UI.

## Elevation & Depth
Depth is achieved through **Glassmorphism** and tonal stacking rather than heavy shadows. 

1.  **Top Navigation & Bottom Input Bars:** These elements use a `backdrop-filter: blur(20px)` with a semi-transparent white background (`rgba(255, 255, 255, 0.8)`). A 0.5px hair-line border in a soft gray (`#C6C6C8`) separates these fixed elements from the scrolling content.
2.  **Message Bubbles:** These sit on the base layer. They do not have shadows, relying instead on high-contrast colors (#007AFF for primary, #E9E9EB for secondary) to stand out.
3.  **Modals & Sheets:** Use a subtle ambient shadow (Black, 15% opacity, 20px blur) and sit on top of a dimmed backdrop to signify the highest level of the Z-index.

## Shapes
The shape language is defined by **Rounded** geometries. Message bubbles utilize a complex corner radius: 18px for the main body to create the characteristic "squircle" feel.

Actionable components like buttons and segmented controls follow a 10px–12px radius. Toggles and text input fields use fully circular (pill-shaped) ends to maintain the soft, approachable aesthetic of the design system.

## Components

### Message Bubbles
- **Outgoing:** Primary Blue (#007AFF) background with White text. Bubbles feature a "tail" on the bottom right of the final message in a cluster.
- **Incoming:** Secondary Gray (#E9E9EB) background with Black text. Bubbles feature a "tail" on the bottom left.

### Navigation & Input
- **Navigation Bar:** Centered Title 3 typography. Left/Right slots for text-based "Buttons" using Primary Blue.
- **Message Input:** A pill-shaped field with a subtle 1px border. The "Send" button is a solid Primary Blue circle with a white arrow icon, appearing only when the field is focused/active.

### Control Elements
- **Segmented Control:** A soft gray track with a sliding white pill that elevates slightly on selection.
- **iOS Toggle:** A pill-shaped track that turns Green (#34C759) when active, featuring a circular white thumb that slides with a subtle shadow.
- **Lists:** Inset grouped lists with 16px margins, white backgrounds, and 0.5px dividers that do not extend into the icon/label margin.

### Cards
- Used for rich link previews. These should be full-width with a 0.5px border and no shadow, using a 12px corner radius.