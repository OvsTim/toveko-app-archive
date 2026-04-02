# UI Fixes: Auth, Modals, Back Button, Registration — Proposal

## Why

Several UI polish items were identified: auth screen layout shift on error and small clear icon; inconsistent review-card confirm modals vs delete-account modal (width, button height, overlay); back button horizontal placement differing between screens; registration screen body text formatting and email line-break on Android.

## What Changes

1. **Auth screen**
   - Keep margin between last input and login button constant when error message is shown: reserve space for error so layout does not shift.
   - Increase the clear (cross) icon size in the Input component.

2. **Review card modals** (go to author / go to review)
   - Match delete-account modal: same modal width (280px), same button height (48px), same overlay color (rgba(0,0,0,0.5)).

3. **Back button placement**
   - Use same left padding as Channel Detail and Channel Info on Profile, Delete Account, and Register headers (paddingHorizontal spacing['2x']).

4. **Registration screen**
   - Last sentence on a new line; use textBreakStrategy for line breaking.
   - Avoid email (support@toweco.ru) breaking across lines on Android: place email on its own line.

## Capabilities

### Modified

- **Auth screen**: Input clear icon size; password block with reserved error space and fixed margin to buttons.
- **Review card modals**: Width, button height, overlay aligned with delete-account modal; delete-account modal overlay updated to match.
- **Headers (Profile, Delete Account, Register)**: Back button left placement aligned with Channel Detail / Channel Info.
- **Registration screen**: Body copy with newline before last sentence, textBreakStrategy, and email on its own line to prevent mid-email break on Android.

## Impact

- `src/screens/Auth/`: AuthScreen.styles (passwordBlock, buttons marginTop), AuthScreen (passwordBlock wrapper).
- `src/components/Input/Input.styles.ts`: iconSizeRight 24, rightIconAreaWidth from iconSizeRight.
- `src/components/ReviewCardButtons/`: modal card width/maxWidth 280, modal button height 48, remove dynamic width.
- `src/screens/DeleteAccount/DeleteAccountScreen.styles.ts`: modalBackdrop rgba(0,0,0,0.5).
- `src/screens/Profile/ProfileHeader.styles.ts`, DeleteAccountHeader.styles.ts, RegisterHeader.styles.ts: paddingHorizontal spacing['2x'].
- `src/screens/Register/RegisterScreen.tsx`: BODY_TEXT with newlines, textBreakStrategy="balanced", email on own line.
