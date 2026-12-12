# The Systems Notebook

The Next.js frontend for Scalable Systems Playground. Run the web app from the
repository root with `pnpm --filter web dev` and open
[localhost:3000](http://localhost:3000).

Page routes live in `src/app`. The notebook frame and page features live in
`src/components`, and the light and dark palettes live in `src/styles/themes`.
English interface copy, page metadata, and accessibility labels live in
`src/l10n.ts`.

The notebook pages currently render from frontend data. The Django service in
`apps/api` exposes its health endpoint at `/api/health/`.
