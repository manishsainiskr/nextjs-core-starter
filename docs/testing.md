# Testing

- **Unit & Integration Tests**: Vitest + React Testing Library + MSW (`npm run test`, `npm run test:coverage`).
- **End-to-End Tests**: Playwright (`npm run test:e2e`, configured in `playwright.config.ts` and `tests/e2e/`).
- **Mocking**: `tests/mocks/handlers.ts` and `src/lib/auth/mock-adapter.ts` ensure tests run without a live backend.
