## Context

In the current implementation of the channels list (such as in `ChannelsScreen`), if the user has no channels linked to their account, the response might be an empty array or `undefined`. Currently, we don't handle this edge case gracefully with an empty state component, leading to a suboptimal user experience. We need to implement a placeholder exactly like `ChannelDetailEmptyState.tsx` but tailored for the channels list, showing the message "У вас отсутствуют связанные каналы".

## Goals / Non-Goals

**Goals:**
- Provide a clear, visually consistent empty state when there are no channels.
- Ensure the network response handling correctly interprets `undefined` as an empty list and shows the empty state.
- Create a reusable empty state component or duplicate the existing pattern specifically for the channels list.

**Non-Goals:**
- Completely redesigning the Channels list screen.
- Changing the backend API for how channel lists are fetched.
- Changing `ChannelDetailEmptyState.tsx` (it should remain intact).

## Decisions

- **Create a New Component:** We will create `ChannelsEmptyState.tsx` inside the `src/screens/Channels/` directory (or wherever the channels list resides). It will copy the structure and styling of `ChannelDetailEmptyState.tsx`, ensuring visual consistency.
- **Handling Data Loading:** We need to handle the `undefined` case in the controller (`useChannelsController.ts` or similar). If `channels` is `undefined`, we treat it as an empty array `[]` after loading is complete, so that the `FlatList`'s `ListEmptyComponent` is triggered, or we can explicitly render the empty state.
- **FlatList integration:** We'll supply `<ChannelsEmptyState />` as the `ListEmptyComponent` of the main `FlatList` in the channels screen, ensuring that it only renders when data loading is finished and the list is empty.

## Risks / Trade-offs

- **Risk:** Showing the empty state prematurely before data loading is finished.
  **Mitigation:** Ensure that `isLoading` is explicitly checked. The empty state should only appear when `!isLoading && (!channels || channels.length === 0)`.
- **Risk:** Code duplication. We are copying `ChannelDetailEmptyState.tsx`.
  **Mitigation:** The components are simple enough that duplication is acceptable. If we find more empty states using the exact same icon and structure, we could extract a generic `EmptyState` component in the future, but for now, maintaining decoupled components for different screens adheres to our current pattern.