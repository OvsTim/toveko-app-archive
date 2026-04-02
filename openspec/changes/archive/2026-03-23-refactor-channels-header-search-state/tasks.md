## 1. Header State Model and Wiring

- [x] 1.1 Add or normalize channels header mode state in `useChannelsController` with explicit enter-search and exit-search handlers.
- [x] 1.2 Define and expose controller props needed by header UI for initial/search mode rendering and search query binding.
- [x] 1.3 Verify controller behavior for mode transitions (initial -> search -> initial) and query reset/preserve behavior per final product decision.

## 2. Header UI Refactor

- [x] 2.1 Refactor channels header to use one persistent shell container while swapping only inner content between initial and search modes.
- [x] 2.2 Implement initial mode row with title/actions and wire search press to controller enter-search handler.
- [x] 2.3 Implement search mode row with search input and cancel action, wired to controller state and exit-search handler.

## 3. Visual Parity and Height Stability

- [x] 3.1 Apply shared shell metrics (padding, spacing, shadow, background) from Figma nodes `11189:4797` and `9782:2098`.
- [x] 3.2 Enforce equal effective header height for initial and search modes using a shared row height strategy.
- [x] 3.3 Use the same search icon source as the search input icon (`Icon / search`, `9781:1442`) for the initial search trigger.

## 4. Validation and Regression Checks

- [x] 4.1 Add or update tests for header mode transitions and visibility of initial/search controls.
- [x] 4.2 Run lint and fix any issues introduced by header/controller changes.
- [ ] 4.3 Perform manual visual verification on iOS and Android to confirm no header height jump and correct icon parity.
