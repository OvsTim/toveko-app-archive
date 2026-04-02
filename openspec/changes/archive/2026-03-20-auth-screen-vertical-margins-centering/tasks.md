# Tasks: Auth screen vertical margins and centering

## 1. Verify and lock vertical spacing (AuthScreen.styles.ts)

- [ ] 1.1 Ensure all vertical gaps use theme tokens (with password→button gap using `spacing['6x'] + 2px`): header marginBottom = `spacing['10x']`, input block gap = `spacing['2x']`, buttons marginTop = `spacing['6x'] + 2`, buttons gap = `spacing['0.5x']`, scrollContent paddingBottom = `spacing.xl` (per spec auth-screen-layout).
- [x] 1.2 Ensure horizontal padding is `spacing['4x']` and remove any magic numbers from Auth screen styles.

## 2. Center content in viewport (AuthScreen)

- [x] 2.1 Set ScrollView contentContainerStyle minHeight to visible height (window height minus top and bottom safe area insets) so flexGrow + justifyContent center work (per design).
- [x] 2.2 Set scroll content top padding to insets.top; set paddingBottom to insets.bottom + spacing.xl so content is centered and safe area respected.
- [x] 2.3 Do not use KeyboardAvoidingView; use View + ScrollView only (per spec).

## 3. Verification

- [ ] 3.1 Manually verify on iOS: content centered with keyboard closed, safe area respected; when keyboard open user can scroll to see fields.
- [ ] 3.2 Manually verify on Android: same checks; confirm no regressions on notched/small screens.
