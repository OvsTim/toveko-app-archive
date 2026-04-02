# Profile Screen UI — Proposal

## Why

The Profile screen is currently a placeholder. Product and design (Figma) define a real Profile screen: user data, a logout action, and a confirmation modal before logging out. The screen must also use consistent header styling with the rest of the app (Channels, Channel Search).

## What Changes

- **Profile screen content**
  - Display profile/user data as in Figma (node [9782-6508](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5?node-id=9782-6508)).
  - Logout button that, when tapped, opens a confirmation modal instead of logging out immediately.
- **Logout confirmation modal**
  - Per Figma (node [9783-2300](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5?node-id=9783-2300)): confirm/cancel actions; user must confirm to proceed with logout.
- **Header styling**
  - Profile screen header SHALL match the app’s header style: same background, shadow, and safe-area treatment as Channels and Channel Search (e.g. custom header or stack options so the Profile screen does not use the default native title-only header).

## Capabilities

### New Capabilities

- **profile-screen-ui**: Profile screen with user data, logout button, logout confirmation modal, and header styling aligned with Channels/Channel Search.

### Modified Capabilities

- _(None — Profile screen is currently a stub.)_

## Impact

- **Profile screen**: Replace placeholder with layout and content from Figma; add logout button; integrate confirmation modal.
- **Navigation / RootStack**: Profile screen options updated so header uses the same styling as other main screens (e.g. `headerStyle`, `headerShadowVisible`, custom header component if needed).
- **New or updated**: `src/screens/Profile/` — screen, controller hook (`useProfileController`), optional `ProfileHeader`, styles; optional shared or local modal component for logout confirmation.
- **Design reference**: Figma — [Profile screen](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9782-6508), [Logout confirmation modal](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9783-2300).
