# UI improvements batch

## Why

Several UI consistency and UX issues need addressing: participants should show login instead of email; auth errors should not duplicate under both fields; avatar letter alignment and medium font rendering are inconsistent; collapsed channel headers have excessive spacing; modals feel too narrow. Tackling these together keeps the UI polish pass in one change.

## What Changes

- **Participants tab**: Show `login` (not `email`) as the main identifier for channel accounts. `ChannelAccountItem` already has `login`; `AccountItem` will use it for the row title.
- **Auth screen**: On login API error, show the error message only under the password field (remove error state and message from the email/login field).
- **Avatar text alignment**: Center avatar letter text both horizontally and vertically in all usages (Avatar component and any wrappers).
- **Collapsed header spacing**: Reduce padding/gap between channel name and participants count in the collapsed header on Channel Info and Channel Detail screens.
- **Medium font display**: Fix rendering so that `fontWeight: '500'` / `typography.fontWeight.medium` displays visibly as medium (investigate font loading or fallback so medium is not rendered as regular).
- **Modal width**: Increase width of all app modals by 5% (e.g. from 85% to 90%). Affects Profile logout modal and ReviewCardButtons confirm modals.

## Capabilities

### New Capabilities

- `participants-login-display`: Participants list shows account login as primary label instead of email.
- `auth-error-password-only`: Auth screen shows API/validation error only under the password field.
- `avatar-text-alignment`: Avatar letter text is centered horizontally and vertically everywhere.
- `collapsed-header-spacing`: Smaller spacing between channel name and participants count in collapsed headers (Channel Info, Channel Detail).
- `medium-font-rendering`: Medium font weight (500) renders correctly across the app.
- `modal-width`: All modals use a consistent width 5% wider than current (e.g. 90% instead of 85%).

### Modified Capabilities

- `channel-info-screen`: Participants tab displays login; collapsed header spacing reduced (via delta spec).
- `channel-detail-screen`: Collapsed header spacing reduced (via delta spec).

## Impact

- **Code**: `src/screens/ChannelInfo/participants/AccountItem.tsx`, `src/screens/Auth/useAuthController.ts`, `src/components/Avatar/Avatar.tsx`, `ChannelInfoHeader.styles.ts`, `ChannelDetailHeader.styles.ts`, `src/types/theme.ts` (or font config), `ReviewCardButtons.styles.ts`, `ProfileScreen.styles.ts`. Possibly `Text` or global font setup if medium weight requires asset or family change.
- **APIs**: None.
- **Dependencies**: None unless we add or switch a font asset for medium weight.
- **Systems**: Visual/UX only; no backend or auth contract changes.
