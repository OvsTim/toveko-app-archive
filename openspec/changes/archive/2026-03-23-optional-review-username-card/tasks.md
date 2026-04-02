# Tasks: Optional Review `userName` and hide empty author row

## 1. Core Implementation

- [x] 1.1 Update `reviewItemSchema.userName` to be optional+nullable (`z.string().nullable().optional()`).
- [x] 1.2 Ensure `ReviewCard` author row rendering is driven by a trimmed author name so it is not rendered for `undefined`, `null`, empty, or whitespace-only values.
- [x] 1.3 Add Jest tests for `ReviewCard` to verify the “Автор:” row is absent for missing/empty/whitespace `userName` and present for a non-empty name.

## 2. Verification

- [x] 2.1 Run `npm test` (via isolated Jest run) and confirm the new tests pass.
- [x] 2.2 Run `npm run lint` and ensure there are no lint/lint-type errors in the files affected by this change.
- [ ] 2.3 Manually smoke test a reviews list containing items with missing/empty `userName` and confirm the author row behavior matches the specs.

