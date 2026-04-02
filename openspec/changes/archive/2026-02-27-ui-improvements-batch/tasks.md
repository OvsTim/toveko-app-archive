# Tasks: UI improvements batch

## 1. Participants login display

- [x] 1.1 In `AccountItem.tsx`, use `item.login` as the row title passed to `ChannelInfoRow`, with fallback to `item.email` when login is empty (spec: participants-login-display).

## 2. Auth error under password only

- [x] 2.1 In `useAuthController.ts`, change login mutation `onError` to set only `setPasswordError(msg)` and `setPasswordInputState('error')`; remove `setEmailError` and `setEmailInputState('error')` from the error handler (spec: auth-error-password-only).

## 3. Avatar text alignment

- [x] 3.1 In `Avatar.tsx`, add `textAlign: 'center'` to the Text style for letter text (spec: avatar-text-alignment).
- [x] 3.2 If vertical centering is off on any platform, set Text `lineHeight` to container height (size) or keep `lineHeight === fontSize` and confirm root View centering; verify on iOS and Android.

## 4. Collapsed header spacing

- [x] 4.1 In `ChannelInfoHeader.styles.ts`, set `collapsedSubtitle.marginTop` to 2 (or 0) instead of `spacing.x` (spec: collapsed-header-spacing).
- [x] 4.2 In `ChannelDetailHeader.styles.ts`, set `subtitle.marginTop` to 2 (or 0) instead of `spacing.x`.

## 5. Medium font rendering

- [x] 5.1 In `src/types/theme.ts`, add `typography.fontFamily.medium: 'Inter-Medium'` (or the correct family name for both platforms) to the typography object (spec: medium-font-rendering).
- [x] 5.2 Update `Text` component variant styles (e.g. label, title, heading) to use the medium font family where `fontWeight.medium` is used, so medium weight renders via Inter-Medium.
- [x] 5.3 Update key header and button styles that use `fontWeight.medium` to use `fontFamily: typography.fontFamily.medium` (or equivalent); verify Channel Info header, Channel Detail header, and other critical UI.

## 6. Modal width

- [x] 6.1 In `ProfileScreen.styles.ts`, change `modalCard.width` from `'85%'` to `'90%'` (spec: modal-width).
- [x] 6.2 In `ReviewCardButtons.styles.ts`, change `modalCard.width` from `'85%'` to `'90%'`.
