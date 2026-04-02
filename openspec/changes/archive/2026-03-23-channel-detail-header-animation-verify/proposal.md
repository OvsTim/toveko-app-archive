## Why

Two header components need validation against realistic data: `ChannelDetailHeader` (static, per-channel-type rendering) and `ChannelInfoHeader` (Reanimated scroll-collapse animation with tabs). Neither can be exercised offline — all data comes from live API hooks — so edge cases in avatar shape, subtitle overflow, or scroll-driven collapse are only caught in production. Rich mock fixtures for each scenario let us surface and fix issues before they reach users.

## What Changes

- Add mock data fixtures for `ChannelDetailHeader` covering three channel-type scenarios:
  - **Large participants** — 100+ accounts, stress-tests `formatParticipants` and subtitle layout
  - **Simple channel** — `channelType 1`, `avatarVariant: 'simple'`, circular avatar
  - **Reports channel** — `channelType 3`, `avatarVariant: 'multi'`, circular avatar
- Add mock data fixtures for `ChannelInfoHeader` covering the header scroll-collapse animation:
  - **Two-tab layout** (`channelType 2`) — Participants tab + Places tab; verify header collapses when scrolling in either tab, and that switching tabs re-expands the header
  - **Participants-only layout** (`channelType 1 / 3`) — `ParticipantsTabScreen` rendered in a plain `View` (no `Tab.Navigator`); verify the header still collapses on scroll (potential issue: `useIsFocused` behaviour differs from the tab-navigator path)
- Wire all mocks into their respective controllers via a `__DEV__`-only constant so each scenario is instantly navigable without a live backend
- Investigate and document any layout or visual regressions found across all scenarios
- Fix any identified issues

## Capabilities

### New Capabilities

- `channel-detail-header-mock-scenarios`: Mock data fixtures and dev-mode override for exercising `ChannelDetailHeader` and `ChannelInfoHeader` variants

### Modified Capabilities

- None

## Impact

- `src/screens/ChannelDetail/useChannelDetailController.ts` — mock injection point
- `src/screens/ChannelDetail/ChannelDetailHeader.tsx` — potential fixes
- `src/screens/ChannelInfo/useChannelInfoController.ts` — mock injection point
- `src/screens/ChannelInfo/ChannelInfoScreen.tsx` — potential fixes (single-tab scroll path)
- `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts` — potential fixes
- No API changes; no navigation schema changes
