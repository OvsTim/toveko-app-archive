## Approach

**API:** Extend `channelsListResponseSchema` with `z.preprocess` on `result`: if `Array.isArray(value)` use it, otherwise `[]`. Keep `channelItemSchema` unchanged so valid arrays still validate per item.

**UI:** Implement the empty state as a centered column: 40×40 `iconChannelsEmpty` (`icon-channels-empty.png`, Figma “Union” / unplugged plug) from `@assets/icons`, 8px gap to a text block, 2px gap between heading and body. Typography: heading matches Heading/Section (16 medium, line height ~24), body matches Body/Secondary (13 regular, ~1.54 line height). Color `#A3A3A3` (`neutral[400]`) for both lines per Figma fills.

**Visibility:** No changes to `ChannelsScreen` conditions: empty state only when `searchQuery` is blank and loaded list has zero channels after active filter (existing `showNoChannelsState`).

## Non-goals

- Changing search “Результатов нет” copy or logic.
- Relaxing per-item channel validation inside arrays.
- Changing `ChannelDetailEmptyState` or other unrelated empty UIs.

## References

- Figma: file `JuOMBhxcJzhyzUxIZ2jWOz`, node `12735:4382` (Channels / No).
