# React, Next.js, and localization

Read this guide for changes to components, routes, experiment UI, visible copy,
or page metadata.

## Components and routes

- Keep routes and metadata in `apps/web/src/app/`. Default to Server Components
  and add a Client Component at the smallest boundary that needs state, browser
  APIs, or event handlers.
- Keep shared frame components in `src/components/layout/` and reusable UI in
  `src/components/ui/`. Group feature components and their styles together.
  Give each experiment its own folder as its implementation grows.
- Keep Overview, Experiments, and Architecture as independent routes under the
  shared notebook frame. The page template remounts the sheet when switching
  tabs so it opens at the top. Derive the active tab from the pathname and
  retain accessible route links.
- Keep experiment catalog data in `src/data/experiments.ts` and render previews
  in components. Keep interactive state and presentation separate from
  algorithm logic. Use Django when an experiment needs backend execution or
  persistence.

## Localization

- Put user-facing copy in `apps/web/src/l10n.ts`, grouped by feature. Include
  headings, controls, status and empty-state text, page metadata, accessible
  names, and diagram labels.
- Keep complete messages in the catalog. Use a catalog formatter when a message
  takes a value. If part of a heading needs emphasis, let the catalog define
  the text around it and let the component apply markup.
- Keep routes, IDs, status values, and other machine-readable values stable.
  Use localized labels for display. Take the document language from the
  catalog. English is the current locale.

Run web lint and type checking for component changes. In the browser, verify
changed pages, accessible labels, and route behavior when navigation is involved.
