# Scalable Systems Playground

## Project Purpose

Build an interactive engineering laboratory that demonstrates
distributed systems, algorithms and scalable software architecture.

This is also a learning and portfolio project demonstrating
production-oriented engineering practices.

## Topic Guides

When working in an app, use its instructions to find the guide for the current
task. Open only the guides that apply.

- [Web app instructions](apps/web/AGENTS.md)
- [API app instructions](apps/api/AGENTS.md)

## Technology Stack

Frontend:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- next-themes

Backend:

- Python 3.12
- Django
- Django REST Framework

Tooling:

- pnpm
- uv
- Prettier
- ESLint
- Ruff
- Husky
- Git

## Architecture Principles

- Keep frontend and backend responsibilities separate.
- Django owns backend business logic and persistence.
- Next.js owns frontend rendering, routing and presentation.
- Prefer modular, cohesive components.
- Follow SOLID principles where appropriate.
- Avoid unnecessary abstractions and premature optimization.
- Separate domain logic from UI components.
- Prefer explicit interfaces and types.
- Keep experiment implementations independently maintainable.

## Frontend Conventions

- Use TypeScript.
- Prefer Server Components by default.
- Use Client Components only when interactivity requires them.
- Keep reusable components independent of specific pages.
- Use semantic HTML and accessible interactions.
- Never hardcode theme colors in components.
- Use the existing CSS design tokens.
- Support light and dark themes.
- Preserve the notebook-inspired visual identity.

## Backend Conventions

- Use Python type hints.
- Keep business logic outside API views where appropriate.
- Follow Django application boundaries.
- Validate API inputs.
- Write tests for business logic.
- Avoid unnecessary dependencies.

## Development Workflow

Before implementing a feature:

1. Inspect the existing codebase.
2. Understand relevant architecture and conventions.
3. Explain the proposed approach.
4. Identify affected files.
5. Wait for approval before significant changes.

After implementation:

1. Summarize changes.
2. Explain important architectural decisions.
3. Identify known limitations.

## Important Rules

- Do not rewrite unrelated code.
- Do not introduce dependencies without explaining why.
- Do not silently change architectural decisions.
- Do not remove existing functionality without approval.
- Do not commit or push changes without explicit approval.
- Prefer small, reviewable changes.
- Explain code in a way that helps the developer learn.
