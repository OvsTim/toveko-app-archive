## 1. Channel row UI

- [x] 1.1 Refactor `ChannelCard` layout and press targets per `design.md` (list → detail).

## 2. Channels screen wiring

- [x] 2.1 In `ChannelsScreen`, wire `onAvatarPress` and `onPress` to `handleOpenChannel`; do not open `ChannelInfo` from the list.

## 3. Verification

- [x] 3.1 Smoke-test on iOS and Android: list row → channel detail (`specs/channel-list/spec.md`).

## 4. Channel detail header

- [x] 4.1 Add `onCenterPress` to `ChannelDetailHeader`; wire `ChannelDetailScreen` and `ReportsChannelDetailScreen` to open `ChannelInfo`.
- [x] 4.2 Smoke-test: header center (title + participant line) → `ChannelInfo` on both detail variants (`specs/channel-detail-header/spec.md`).
