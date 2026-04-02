# Tasks: UI Fixes (Auth, Modals, Back, Registration)

## 1. Auth screen

- [x] 1.1 Reserve space for password error so margin to login button stays 24px: add passwordBlock wrapper with minHeight (input + error slot + 24), move margin to buttons as marginTop 24.
- [x] 1.2 Increase Input clear icon size to 24 and use it for right icon area width in Input.styles.ts.

## 2. Review card and delete-account modals

- [x] 2.1 Review card modals: set modal card width/maxWidth 280, modal button height 48; remove dynamic width from useWindowDimensions.
- [x] 2.2 Delete-account modal: set modalBackdrop backgroundColor to rgba(0,0,0,0.5).

## 3. Back button placement

- [x] 3.1 Set paddingHorizontal to spacing['2x'] in ProfileHeader, DeleteAccountHeader, and RegisterHeader styles.

## 4. Registration screen

- [x] 4.1 Add newline before last sentence in BODY_TEXT; set textBreakStrategy="balanced" on body Text.
- [x] 4.2 Put email on its own line (newline before support@toweco.ru) to prevent mid-email break on Android.
