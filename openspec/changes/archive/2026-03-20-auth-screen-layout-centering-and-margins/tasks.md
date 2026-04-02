# Tasks: Auth Screen Layout — Centering and Fixed Input-to-Button Margin

Reference: design.md, specs/auth-screen-layout/spec.md.

- [ ] **Center Auth content** — In `AuthScreen.styles.ts`, set scroll content to stretch horizontally and center the form container: e.g. `alignItems: 'stretch'` on scrollContent, and on container use `width: '100%'`, `maxWidth: 400`, `alignSelf: 'center'` so the block is centered on wide screens and full width on narrow. (~0.25 h)
- [ ] **Input errorPosition prop** — In `Input.tsx` and `Input.styles.ts`, add optional prop `errorPosition?: 'flow' | 'absolute'` (default `'flow'`). When `'absolute'`, render the error in an absolutely positioned wrapper below the input so it does not affect layout. (~0.5 h)
- [ ] **Auth: fixed 26px and out-of-flow password error** — In `AuthScreen.styles.ts`, remove passwordBlock’s minHeight that reserves error space; set buttons `marginTop: spacing['6x'] + 2` (26px). In `AuthScreen.tsx`, pass `errorPosition="absolute"` to the password Input so the error does not push the button. (~0.25 h)
- [ ] **Password eye toggle visibility** — In `Input.tsx`, hide the password eye icon when the field is empty; show it only when `value` is non-empty. (~0.25 h)
- [ ] **Verify** — Manually verify: (1) form is centered on a wide viewport and full width on narrow; (2) with and without password error, the gap from password input bottom to "Войти" button top is 26px and the button does not move when the error appears; (3) the password eye icon is visible only after entering a password. (~0.25 h)
