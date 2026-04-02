## 1. Auth form layout consistency

- [x] 1.1 Locate auth input components/styles and set error text top spacing to match bottom spacing.
- [x] 1.2 Remove extra left offset so auth input captions and entered values share the same horizontal start.
- [ ] 1.3 Verify these spacing/alignment updates do not regress other consumers of shared input styles.

## 2. Auth password field behavior

- [x] 2.1 Increase the auth password eye icon visual size by 4px while keeping existing toggle behavior intact.
- [x] 2.2 Keep auth password masking on default secure input behavior (no custom per-character reveal timeout) and remove cross-field state updates that cause typing flicker.
- [ ] 2.3 Manually validate typing behavior on iOS and Android to confirm default secure masking is stable while toggle show/hide still works (including Android secure-font fallback path).

## 3. Register inline text cleanup

- [x] 3.1 Update Register text/layout so `Укажите название` has no forced newline and the content area is wide enough to avoid splitting these words.
- [ ] 3.2 Verify the Register helper text renders as one phrase on supported screen sizes without truncation regressions.

## 4. Verification

- [ ] 4.1 Add or update focused tests for auth input spacing/alignment and password masking behavior where test coverage exists.
- [ ] 4.2 Run lint/tests for touched files and complete manual UI checks for Auth and Register screens before merge.
