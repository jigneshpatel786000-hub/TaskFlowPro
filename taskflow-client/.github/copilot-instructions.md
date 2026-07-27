## General Rules

- Always generate production-ready code.
- Reuse existing components before creating new ones.
- Do not duplicate logic.
- Keep components small and reusable.
- Prefer composition over inheritance.
- Avoid unnecessary libraries.
- Follow existing project patterns.

## Components

- Use functional components only.
- Use TypeScript.
- Keep components under 200 lines.
- Extract reusable UI into shared components.
- Keep code clean and readable.
- Prefer controlled components.

## API Calls

- Centralize API calls.
- Never call APIs directly inside JSX.
- Handle loading state.
- Handle error state.
- Handle empty state.
- Use async/await.
- Never ignore API errors.

## Performance

- Lazy load pages.
- Avoid unnecessary re-renders.
- Optimize large lists.

## Code Quality

- Keep functions short.
- Avoid deeply nested logic.
- Remove dead code.
- Prefer early returns.
- Add comments only for complex business logic.

## Before Generating Code

Always:
- Search for similar existing components.
- Reuse utilities.
- Follow project architecture.
- Keep code simple.
- Explain important design decisions if introducing a new pattern.