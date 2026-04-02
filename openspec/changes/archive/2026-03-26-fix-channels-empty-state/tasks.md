## 1. UI Implementation

- [x] 1.1 Create `ChannelsEmptyState.tsx` in `src/screens/Channels/` (or related directory) by adapting `ChannelDetailEmptyState.tsx` with the text "У вас отсутствуют связанные каналы".

## 2. Logic Implementation

- [x] 2.1 Update channels list controller (e.g. `useChannelsController.ts` or `ChannelsScreen.tsx`) to handle `undefined` as an empty array `[]`.
- [x] 2.2 Wire up `ChannelsEmptyState` as the `ListEmptyComponent` of the main `FlatList` in the channels screen, ensuring it only shows when not loading.
