# Design: UI Fixes (Auth, Modals, Back, Registration)

## Context

Auth screen: when password error is shown, the error text increases the block height and the gap between the last input and the login button appears to change. The clear icon in inputs was felt too small. Review card confirm modals (К автору / К отзыву) used a different width (90% of screen), different button height (padding-based), and different overlay than the delete-account modal. Back button horizontal position differed between Channel Detail / Channel Info (tighter padding) and Profile / Delete Account / Register (wider padding). Registration body text needed the last sentence on a new line, controlled line breaking, and the email address was breaking between "toweco" and ".ru" on Android.

## Decisions

### 1. Auth: constant margin with error

- Reserve space for one line of error below the password input so the distance from the password block bottom to the login button is always 24px. Use a wrapper with `minHeight = inputHeight + errorSlotHeight + 24` and move the 24px gap to `marginTop` on the buttons container so it does not depend on error visibility.

### 2. Input clear icon

- Increase right icon size (clear/cross) from 20 to 24 in Input.styles; use that size for the right icon area width so the hit area remains consistent.

### 3. Review card and delete-account modals

- Review card modals: set modal card to `maxWidth: 280`, modal buttons to fixed `height: 48` (same as Button component), keep overlay `rgba(0,0,0,0.5)`.
- Delete-account modal: set overlay to `rgba(0,0,0,0.5)` so it matches review card modals.

### 4. Back button placement

- Use `paddingHorizontal: spacing['2x']` (8px) in Profile, Delete Account, and Register header styles so the back button aligns with Channel Detail and Channel Info.

### 5. Registration: copy and email break

- Add `\n` before the last sentence and use `textBreakStrategy="balanced"` on the body Text.
- Put the email on its own line (newline before "support@toweco.ru") so it never breaks in the middle on Android; no reliance on Unicode word joiner which was not effective on Android.
