# Tasks: Screen–Controller Pattern

Reference: design.md (Migration Plan), specs/screen-controller-pattern/spec.md.

- [ ] **Add useAuthController** — Create `src/screens/Auth/useAuthController.ts`; move all state (email, password, emailError, passwordError, emailState, passwordState, loading), validation logic, and login behavior (setTimeout + authStore) into the hook. Expose a single return object with values and functions (e.g. setEmail, setPassword, submit). (~1–2 h)
- [ ] **Refactor AuthScreen** — In `AuthScreen.tsx`, remove all useState and logic; call `useAuthController()` and use only `controller.*` for props and handlers. Keep layout and styles unchanged. (~0.5 h)
- [ ] **Verify behavior** — Manually verify form validation, loading state, and login success flow match previous behavior. (~0.5 h)
- [ ] **Confirm rule in AGENTS.md** — Ensure the Screen–Controller pattern rule is present and accurate in AGENTS.md (already added in this change). (~0 h)
