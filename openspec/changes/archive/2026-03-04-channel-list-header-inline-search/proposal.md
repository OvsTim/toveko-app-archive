# Proposal: Channel list header inline search

## Summary

Remake the Channels screen header so that search is inline: the header animates between three states (initial, focused, search-with-value) per Figma, and search filtering runs on the Channels list itself. The dedicated Channel Search screen is removed; navigation to Channel Search is removed.

## Motivation

- **Design alignment:** Figma specifies three header states (initial 9782-2488, on focus 9782-2098, on search 9782-5994) with animation on focus and when the user types. The current implementation uses a tap-only search bar that navigates to a separate screen.
- **UX:** Users can search without leaving the channel list; focus animates the header to a search layout; scroll behavior: hide search row when input is empty, keep it visible when there is a search value.
- **Simplification:** One screen instead of two for “channels + search”; one controller owns list + query + filter.

## Scope

**In scope:**

1. **Header states and animation**
   - Initial: title "Каналы", profile button, search row (placeholder "Поиск по названию") — Figma 9782-2488.
   - On focus: title and profile hidden; single row with search input (focused) + "Отмена" — Figma 9782-2098.
   - On search (value present): same as on focus; input shows value + clear (x) icon; "Отмена" — Figma 9782-5994.
   - Animate transitions between these states (e.g. layout/opacity) when focus or value changes.
   - Scroll behavior: when search input is **empty**, collapse/hide the search row on scroll (existing delayed expand/collapse). When search input has a **value**, do not hide the search row on scroll.

2. **Search logic on Channels**
   - Move filtering from Channel Search into the Channels flow: when input is empty, show full list (no filter). When user types, filter channels locally using the same logic as current Channel Search (by channel name, location, preview text; case-insensitive). Single source: `useChannelsController` (or equivalent) owns `searchQuery`, `setSearchQuery`, and derived `displayChannels` (filtered or full list).

3. **Remove Channel Search screen**
   - Remove the Channel Search route and screen. Remove navigation to Channel Search from the Channels header. Delete or archive Channel Search screen, header, and controller (or fold useful pieces into Channels).

**Out of scope:**

- Backend or API search; filter remains client-side only.
- Search history, suggestions, or keyboard shortcuts.
- Changing ChannelCard or Channel Detail behavior.

## Success criteria

- Header matches Figma pixel specs for initial, on-focus, and on-search states and animates between them.
- Scrolling with empty search collapses the search row; with non-empty search the search row stays visible.
- Typing in the header search filters the channel list in place; empty input shows full list.
- No Channel Search screen or route; no "navigate to Channel Search" action.

## References

- Figma: [Товеко Новое (Copy)](https://www.figma.com/design/IcUduAzQJ0Llj2RmPtcyzr/) — Initial 9782-2488, On focus 9782-2098, On search 9782-5994.
- Existing: `ChannelsHeader`, `ChannelsScreen`, `useChannelsController`, `ChannelSearchScreen`, `useChannelSearchController`, `channelList.ts` (filterChannels).
