# Spec: UI Fixes (Auth, Modals, Back, Registration)

## Scope

UI polish for auth screen, review card confirm modals, header back button placement, and registration screen body text and email display.

## Requirements

### Auth screen

- Margin between the last input (password) and the login button SHALL remain constant whether or not the password error message is visible. Implement by reserving space for the error (e.g. password block `minHeight` and buttons `marginTop: 24`).
- The clear (cross) icon in the Input component SHALL use a larger size (e.g. 24px) for better tap target and visibility.

### Review card modals and delete-account modal

- Review card confirm modals (К автору / К отзыву) SHALL use the same modal card width as the delete-account modal: `maxWidth: 280`, and the same modal button height: `48`.
- Review card and delete-account modals SHALL use the same overlay color: `rgba(0,0,0,0.5)`.

### Back button placement

- Profile, Delete Account, and Register screen headers SHALL use the same horizontal padding as Channel Detail and Channel Info for the back button: `paddingHorizontal: spacing['2x']`.

### Registration screen

- The last sentence of the body copy SHALL start on a new line.
- The body Text SHALL use `textBreakStrategy="balanced"` (or appropriate value) for line breaking.
- The email address (support@toweco.ru) SHALL not break across lines on Android; SHALL be placed on its own line (newline before the email) so it is not split.

## Out of scope

- Changes to auth or registration business logic.
- Changes to modal copy or flows beyond layout and styling.
