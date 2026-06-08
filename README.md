# Random Facts

Small Next.js app that shows a random fact, joke, quote, or number trivia after the user picks a category.

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Vitest

## Requirements

- Node.js `20.x`
- npm

## Run Locally

```bash
cd random-facts
npm install
npm run build
npm run dev
```

The app runs on `http://localhost:3000`.

## Available Scripts (inside the project directory)

```bash
npm run dev
npm run build
npm start
npm run lint
npm test
npm run test:watch
```

## What It Does

- Lets the user choose between multiple categories.
- Supports input-driven categories like number trivia.
- Fetches content through a Next.js API route.
- Shows loading, empty, and error states.
- Uses deterministic tests for the service, API route, and a small slice of UI.

## Architecture Notes

- `src/lib/api/*` is transport only and returns raw upstream payloads.
- `src/lib/validators/` contains runtime type guards for upstream DTOs.
- `src/lib/services/factService.ts` owns input validation, response validation, and mapping to the app model.
- `src/app/api/facts/route.ts` maps typed errors to HTTP responses.
- `src/hooks/useFact.ts` manages client state, loading, and request cancellation.
- `src/components/facts/*` keeps presentation separate from data fetching.

## Testing

The project uses mocked dependencies in unit tests, so no live network calls are required. Coverage focuses on the service layer, route behavior, response validators, and a couple of UI render checks.

## Assumptions and Trade-offs

- The feature set is intentionally small to prioritize a working submission.
- The number trivia source is configured over HTTP because the selected upstream endpoint does not provide HTTPS for this path.
- The UI is configuration-driven so new categories can be added without rewriting the layout.

## AI Usage

AI tools were used for:

- scaffolding the initial project structure
- refining CSS and layout direction
- identifying the minimum useful test coverage
- getting feedback on the final project implementation
- designing README content and structure
