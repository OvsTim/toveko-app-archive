# Channel Search Screen — Proposal

## Why

Search on the Channels screen is currently inline: tapping the search bar expands it in the header and filters the list in place. Product and design (Figma) define a dedicated **Channel Search** screen instead: tapping the search bar navigates to a full-screen search experience with a focused search field, results list, and a dedicated empty state when there are no matches. This improves focus, matches the design system, and gives room for future search UX (e.g. suggestions, history).

## What Changes

- **Channels screen**: Remove inline search expansion. The search bar in the header becomes a tap target that navigates to the new Channel Search screen (no typing/filtering on Channels).
- **New Channel Search screen**: Full-screen search with:
  - Search input in header (or prominent position), auto-focused on open.
  - List of channel results using the **same list item component** as Channels (`ChannelCard`), filtered by query (channel name, location, preview text).
  - **Search with results**: Show list of matching channels; tapping a channel opens Channel Detail (same as from Channels).
  - **Empty state**: When search text is empty or when no matches are found, show the same empty state with copy "Результатов нет".
- **Navigation**: Add `ChannelSearch` route; Channels screen navigates to it when user taps the search bar. Channel Search provides a way to go back (e.g. back button or “Отмена”) and optionally clear search.
- **Non-goals**: No change to ChannelCard API or to Channel Detail behavior. No new search backend or API in this change; re-use existing channel list/filtering (e.g. same data source and filter logic as current Channels controller).

## Capabilities

### New Capabilities

- **channel-search-screen**: Dedicated Channel Search screen: entry from Channels search bar, search input with auto-focus, filtered list using same channel list items as Channels, result and empty states per Figma; navigation back to Channels and to Channel Detail on item tap.

### Modified Capabilities

- _(None — no existing OpenSpec specs for channels yet.)_

## Impact

- **Navigation**: `RootStack` (or equivalent) gains a `ChannelSearch` screen; `RootStackParamList` gains `ChannelSearch` (params optional, e.g. `undefined`).
- **Channels screen**: Header search bar triggers navigation to Channel Search instead of toggling inline search; remove inline search state, filtered list, and empty state from Channels (Channels shows full list only).
- **Channels controller**: Remove or simplify search-related state (e.g. `searchQuery`, `setSearchQuery`, `isSearchActive`, `cancelSearch`, `filteredChannels`, `hasSearchResults`) from Channels; search lives in Channel Search screen and its controller.
- **New**: `src/screens/ChannelSearch/` — screen, controller hook (`useChannelSearchController`), and styles; re-use `ChannelCard` and shared channel types/listing logic where applicable.
- **Design reference**: Figma — [search with results](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9782-5993), [empty search](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9782-6337).
