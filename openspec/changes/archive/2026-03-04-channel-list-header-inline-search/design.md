# Design: Channel list header inline search

## Context

The app currently has a Channels screen with a header that shows title, profile button, and a tap-only search row; tapping navigates to a separate Channel Search screen. Figma defines three header states (initial, on focus, on search) with animation, and search filtering on the same list. This design describes moving to inline search on Channels and removing the Channel Search screen.

**Constraints:** Screen–Controller pattern (AGENTS.md): Channels screen remains presentational; `useChannelsController` owns all state and side effects. Reuse `filterChannels` from `channelList.ts`; no new API.

## Goals / Non-Goals

**Goals:**

- Header has three distinct layouts matching Figma (initial, on focus, on search) with smooth transitions.
- Search input is focusable in the header; on focus, header animates to “search mode” (no title/profile, search + Отмена).
- When user types, show value + clear button; list filters in place; empty input = full list.
- Scroll: with empty input, search row can collapse/hide (delayed expand/collapse); with non-empty input, search row stays visible.
- Single controller for Channels: searchQuery, setSearchQuery, displayChannels (filtered or full).
- Remove Channel Search screen and route.

**Non-Goals:**

- Server-side search; filter stays client-side.
- Changing ChannelCard or Channel Detail.

## Decisions

### 1. Header state machine

- **Decision:** Model header with three UI states: `initial` (title + profile + search row placeholder), `focused` (search input focused, no value yet: search row + Отмена, no title/profile), `searching` (search has value: same row with value + clear + Отмена). Transitions: initial → focused on input focus; focused → searching when value length > 0; searching → focused when value cleared; focused → initial on blur (or Отмена). Use layout/animated values to transition between states (e.g. opacity, height, or conditional render with animation).
- **Rationale:** Matches Figma’s three frames; keeps logic clear and testable.

### 2. Where search state and filter live

- **Decision:** `useChannelsController` owns `searchQuery` and `setSearchQuery`. It uses existing `useChannelsList()` (or equivalent) for raw `channels` and computes `displayChannels = filterChannels(channels, searchQuery)` (empty query = no filter, i.e. full list). Screen and header receive `searchQuery`, `setSearchQuery`, `displayChannels`, and focus/cancel callbacks.
- **Rationale:** Single source of truth; no separate Channel Search controller; aligns with Screen–Controller (controller holds state, screen is presentational).

### 3. Scroll-to-collapse behavior

- **Decision:** Keep existing scroll-driven expand/collapse for the **search row** only when `searchQuery` is empty: e.g. `useDelayedScrollExpandCollapse` with same thresholds/delay; when user has scrolled enough, collapse the search row (height/opacity to 0). When `searchQuery` is non-empty, **do not** collapse on scroll: search row always visible so user keeps context.
- **Rationale:** Combines “hide search when not needed” with “keep search visible when actively searching.”

### 4. Header layout and Figma alignment

- **Decision:** Implement header from Figma nodes 9782-2488 (initial), 9782-2098 (on focus), 9782-5994 (on search). Use spec for exact spacing, typography, colors, and icon sizes. Initial: column, gap 12px, padding 12px 16px; title row (title + profile) + search row with gap 8px between them; search field Small, placeholder, border #E5E5E5, 8px radius. Focus/search: single row, search (flex 1) + Отмена, gap 10px; search field focused or with value; cancel button Ghost Small. Pixel values in spec.
- **Rationale:** Pixel-perfect alignment with design.

### 5. Removing Channel Search

- **Decision:** Remove `ChannelSearch` from `RootStackParamList` and from the stack navigator. Remove `ChannelSearchScreen`, `ChannelSearchHeader`, and `useChannelSearchController` (or repurpose only the filter logic already in `channelList.ts`). Channels header no longer navigates to Channel Search; it only focuses the inline input and shows Отмена.
- **Rationale:** One screen for channels + search; no dead route.

### 6. Отмена (Cancel) behavior

- **Decision:** "Отмена" blurs the input and resets header to `initial` (title + profile + search row). Optionally clear `searchQuery` on cancel so list returns to full. No navigation.
- **Rationale:** Matches Figma and common pattern: cancel exits search mode without leaving the screen.

## Risks / Trade-offs

- **Animation complexity:** Three states and scroll-driven collapse can create edge cases (e.g. focus while collapsed). Mitigation: define clear transitions; when transitioning to focused/searching, force search row expanded if needed.
- **Keyboard:** When user taps Отмена or blurs, keyboard dismisses; list remains filtered until query is cleared if we don’t clear on cancel. Decision: clear query on Отмена so list and header both return to initial state.

## Migration Plan

1. **Extend useChannelsController:** Add `searchQuery`, `setSearchQuery`, and `displayChannels = filterChannels(channels, searchQuery)`. Expose to Channels screen.
2. **Remake ChannelsHeader:** Three states (initial / focused / searching); real TextInput for search; focus/blur and value change drive state; Отмена blurs and clears query. Animations for layout/opacity. Pass scrollY and searchQuery so scroll collapse applies only when query is empty.
3. **ChannelsScreen:** Pass displayChannels to FlatList; pass search props and callbacks to header; keep scroll listener and pass scrollY; when searchQuery non-empty, do not collapse search row (controller or header knows query length).
4. **Remove Channel Search:** Remove route, screen, header, controller; remove any navigate('ChannelSearch') from Channels.
5. **Manual test:** Initial → focus → type → clear → cancel; scroll with empty vs non-empty query; list filters correctly.

No backend change. Rollback: revert commit set.
