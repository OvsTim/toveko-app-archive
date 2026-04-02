## Context

The channels list (`ChannelsScreen`) renders each row with `ChannelCard`. All primary taps on the row—avatar, title, badge—must open `ChannelDetail` / `ReportsChannelDetail`, not `ChannelInfo`.

## Goals / Non-Goals

**Goals:**

- Avatar, channel name, and the rest of the message row open the same destination: `ChannelDetail`, or `ReportsChannelDetail` when `item.variant === 'reporting'`.
- The list never pushes `ChannelInfo`; users reach info from channel detail when needed.

**Non-Goals:**

- Changing body content of `ChannelInfo` / detail screens, or stack param types (header tap routing only).
- Deep-link or analytics changes.
- Other surfaces that reuse `ChannelCard` beyond `ChannelsScreen` (there are none today).

## Decisions

1. **Hit targets in `ChannelCard`**  
   - Avatar: `Pressable` → `handleOpenChannel`.
   - Message block: one outer `Pressable` covering title + badge → `handleOpenChannel`.

   Optional `onChannelNamePress` stays on the component for reuse; `ChannelsScreen` omits it so the title is part of the message `Pressable`.

2. **Touch order and hit testing**  
   Avatar wrapper uses a higher `zIndex` than the message column. Label `Text` and `Avatar` initials use `pointerEvents="none"` so parent `Pressable` / `TouchableOpacity` receive taps (React Native quirk on Android and in stack headers).

3. **Analytics**  
   `handleOpenChannel` (and thus `openChannel`) is the only list navigation path for row taps.

4. **`ChannelDetailHeader` center target**  
   `onCenterPress` uses `TouchableOpacity` with `hitSlop`, `pointerEvents="none"` on title lines, and `pointerEvents="box-none"` on the header container/row so touches reach the control inside the native stack header. Root style uses `width: '100%'`. `ChannelDetailScreen` applies header options in `useLayoutEffect` so the custom header is registered before paint.

5. **Reports header**  
   Same `ChannelDetailHeader` component; embedded in the screen (not `setOptions`) but still benefits from the same touch fixes.

## Risks / Trade-offs

- **Users who opened info from the list** → That entry point is removed; info remains in channel detail.

## Migration Plan

Ship in a single app release. No backend or data migration. Rollback: revert `ChannelCard` + `ChannelsScreen` wiring.

## Open Questions

- None for this scope; route names and variants are already defined on the list item.
