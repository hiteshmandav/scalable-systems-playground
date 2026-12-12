# Notebook styling

Read this guide for changes to CSS, theme tokens, branding, layout, or motion.

## Styles and themes

- Keep light and dark palettes in separate files under
  `apps/web/src/styles/themes/`. Use shared semantic custom properties in both
  palettes and map the ones Tailwind utilities need in `src/app/globals.css`.
- Keep global CSS limited to Tailwind, theme imports, token mappings, and
  document defaults. Colocate custom feature styles in CSS modules and use
  Tailwind utilities for straightforward layout and spacing.
- Reuse semantic tokens for colors, including text, focus, paper, borders, and
  diagrams. Check contrast and focus visibility in both themes.
- Use the shared `public/notebook-mark.svg` for the masthead and favicon. Its
  fixed palette is part of the logo asset.

## Notebook behavior

- Keep the original masthead, including the volume and handwritten annotation,
  above the left binding, central sheet, and right-edge tabs. The footer sits
  below the sheet and contains links with known destinations.
- Keep the masthead and footer visible while the central sheet scrolls
  independently. Hide the sheet scrollbar while preserving pointer, touch,
  and keyboard scrolling and its visible focus indicator.
- Keep tab heights equal and stable as the active route changes. Use the
  available rail height to fit tabs in short windows. Compact labels retain
  their full accessible names.
- Keep transitions brief, start the destination sheet at the top on tab
  navigation, and respect `prefers-reduced-motion`.

For changes to the frame, tabs, or motion, check desktop, narrow, and short
viewports. Exercise tab navigation and keyboard scrolling in the browser.
