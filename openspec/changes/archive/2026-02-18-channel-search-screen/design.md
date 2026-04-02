# Design: Channel Search Screen

## Context

The Channels screen currently uses inline search: the header has a search bar that, when focused or when the user types, expands to show a clear button and "Отмена", and the list below filters in place with an empty state "Ничего не найдено" when there are no results. All state (searchQuery, filteredChannels, isSearchActive, cancelSearch) and filter logic live in `useChannelsController`; `ChannelsHeader` receives search props and toggles between "default" (title + search bar) and "search active" (search bar + cancel) layouts.

Product/design (Figma) requires a **dedicated Channel Search screen**: tapping the search bar on Channels should navigate to a full-screen search experience with auto-focused input, a results list using the same channel list items (`ChannelCard`), and a dedicated empty state when there are no matches. This design document describes how to implement that refactor and the new screen while reusing existing components and data.

**Constraints:** Follow the Screen–Controller pattern (AGENTS.md): every screen has a `use<ScreenName>Controller` hook; screens are presentational only. Re-use `ChannelCard` and existing channel data/filtering; no new backend or API in this change.

## Goals / Non-Goals

**Goals:**

- Tapping the search bar on the Channels screen navigates to a new Channel Search screen (no inline search on Channels).
- Channel Search screen: dedicated UI with search input (auto-focused), list of results using `ChannelCard`, empty state when no matches; back/cancel returns to Channels; tapping a result opens Channel Detail.
- Channels screen shows only the full channel list (no search state or filtered list); its header shows title, search bar (tap → navigate to Channel Search), and profile button.
- Single source of truth for channel list and filter logic so Channels and Channel Search stay in sync without duplication.
- Implementation follows existing patterns: Screen–Controller, `@screens`, `@navigation`, `@components`.

**Non-Goals:**

- Changing `ChannelCard` API or Channel Detail behavior.
- Adding a real search API or backend; continue using the same in-memory list and client-side filter.
- Search suggestions, history, or keyboard shortcuts in this change.
- Changing navigation stack structure beyond adding one new screen.

## Decisions

### 1. Where channel list and filter logic live

- **Decision:** Extract the channel list (e.g. mock data) and the filter-by-query logic into a **shared layer** used by both Channels and Channel Search. Channels screen shows "all channels"; Channel Search screen shows "filtered by query." Neither screen owns the canonical list; both consume the same source.
- **Options considered:** (A) Keep list + filter only in `useChannelsController` and pass data to Channel Search via params or a store — adds coupling and either large params or a global store for a simple list. (B) Duplicate list and filter in `useChannelSearchController` — simple but duplicates logic and data. (C) Shared module or hook (e.g. `useChannelList()` returning `{ channels, filteredChannels(query) }` or a small `channelListService` / `getFilteredChannels(channels, query)`) — single source of truth, both controllers use it.
- **Rationale:** (C) keeps one place to change when we replace mock data with API and one place for filter rules; avoids passing full list through navigation and keeps controllers focused on screen-specific state (Channels: none for search; Channel Search: query + derived results).

**Concrete shape:** Introduce a small shared piece, e.g.:

- Either a **hook** `useChannelList()` that returns `channels` and `getFilteredChannels(query)`, or
- A **util + data module** (e.g. `src/services/channelList.ts` or `src/screens/Channels/channelList.ts`) exporting `CHANNELS` and `filterChannels(channels, query)`.

Channels controller uses it to get `channels` (no query). Channel Search controller uses it to get `channels` and compute `filteredChannels` from `searchQuery`. Spec can say "channel list and filter are shared" without mandating hook vs module; implementation can choose the minimal option (e.g. shared module + filter function if there is no need for reactive channel updates yet).

### 2. Channels header: search bar as tap-only on Channels

- **Decision:** On the Channels screen, the search bar is a **tap target only**: tapping it navigates to Channel Search. The input is not focusable on Channels (or is disabled/read-only) so the keyboard does not open there; all typing happens on the Channel Search screen.
- **Options considered:** (A) Keep the bar focusable and add "navigate on focus" — could work but mixes "focus to type" with "focus to leave"; (B) Make the whole bar a single `Pressable` that navigates; the bar looks like a search field but behaves as a button. (B) is clearer and matches "tap search bar → go to search screen."
- **Rationale:** Aligns with proposal: "The search bar in the header becomes a tap target that navigates to the new Channel Search screen (no typing/filtering on Channels)."

**Implementation:** `ChannelsHeader` receives `onSearchPress` instead of `searchQuery` / `setSearchQuery` / `isSearchActive` / `cancelSearch`. The search row is wrapped in a `Pressable` (or the inner `TextInput` is disabled/editable={false} and the row is pressable) so that tap calls `onSearchPress`; Channels screen passes `onSearchPress={() => navigation.navigate('ChannelSearch')}`. Remove all search-related state and UI (cancel button, clear button, expanded state) from Channels and from `useChannelsController`.

### 3. Channel Search screen structure and controller

- **Decision:** New screen `ChannelSearch` with controller `useChannelSearchController`. Controller owns: `searchQuery`, `setSearchQuery`, `filteredChannels` (derived from shared list + query), `goBack`, `openChannel(id)`. Screen is presentational: header with search input (autoFocus) + back/cancel, then either `FlatList` of `ChannelCard` or empty state.
- **Rationale:** Matches Screen–Controller pattern; keeps navigation and filter logic in the controller; screen only lays out header + list/empty and wires callbacks.

**Controller API (conceptual):** `searchQuery`, `setSearchQuery`, `filteredChannels`, `hasResults` (or derive in screen: `filteredChannels.length === 0` when query length > 0), `goBack`, `openChannel(id)`. Optional: `clearSearch` if we want a clear button in the header that clears query without going back.

### 4. Channel Search header and navigation

- **Decision:** Channel Search screen uses a **custom header** (or stack options with a custom header component) that shows: (1) back/cancel control (e.g. "Отмена" or back chevron) to call `goBack` and pop the screen, (2) search input with placeholder "Поиск по названию", auto-focused, with clear button when `searchQuery.length > 0`. Match styling (e.g. search icon, background) to Figma. No separate "Каналы" title on this screen; the search field is the primary focus.
- **Rationale:** Figma shows a search-centric layout; a custom header keeps the input prominent and avoids stacking a native title + search bar. Reuse the same placeholder and visual style as current Channels search for consistency.

**Navigation:** Add `ChannelSearch: undefined` (or `ChannelSearch: { optionalInitialQuery?: string }` if we ever want to prefill) to `RootStackParamList`. Register `ChannelSearch` in `RootStack` with `headerShown: true` and a custom `header` that renders the search header component. `goBack()` in the controller uses `navigation.goBack()` so the user returns to Channels.

### 5. Empty state and "search with results"

- **Decision:** Use a single empty state for both "search text is empty" and "nothing found": show the placeholder **"Результатов нет"** (no results). When there are results (`filteredChannels.length > 0`), show a `FlatList` of `ChannelCard` items; tapping an item calls `openChannel(item.id)`, which navigates to `ChannelDetail` with `channelId`. When there are no results (query empty or no matches), show the same empty state with copy "Результатов нет".
- **Rationale:** One consistent message keeps the UI simple; "Результатов нет" works for "nothing typed yet" and "typed but no matches." Same list item as Channels (proposal); navigation to Channel Detail identical to Channels.

### 6. Shared types

- **Decision:** The `ChannelItem` type (and any shared channel list) lives in a place both Channels and Channel Search can import — e.g. alongside the shared channel list (same module as `filterChannels` / `useChannelList`) or in `src/types/`. Avoid duplicating the type in both controllers.
- **Rationale:** Single definition for channel shape; `ChannelCard` already receives a subset of fields that map from `ChannelItem`.

## Risks / Trade-offs

- **[Risk] Two places could drift if we add more filters later.**  
  **Mitigation:** Keep filter logic in one shared function (or hook); both screens call it. Document that new filter rules go in the shared layer.

- **[Risk] Making the Channels search bar non-focusable might surprise users who expect to type immediately.**  
  **Mitigation:** This is the requested product behavior (Figma). One tap to open search screen is a common pattern; we can add analytics and revisit if needed.

- **[Trade-off] No pre-filled query when navigating back from Channel Search to Channels and then to Channel Search again.**  
  **Mitigation:** Out of scope for this change; we can add optional param later (e.g. `ChannelSearch: { initialQuery?: string }`) if product asks for it.

## Migration Plan

1. **Introduce shared channel list and filter** (new module or hook) and move `ChannelItem` + mock list + filter logic there. Update `useChannelsController` to use it (channels only, no query).
2. **Refactor Channels header and screen:** Remove search state and filtered list from controller; remove empty state from Channels screen; change header to receive `onSearchPress` and make search bar tap-only; wire `onSearchPress` to `navigation.navigate('ChannelSearch')`.
3. **Add Channel Search:** Add route and param list entry; implement `useChannelSearchController` (query, filteredChannels from shared layer, goBack, openChannel); implement `ChannelSearchScreen` and search header; add empty state view. Register screen in stack.
4. **Manual test:** Tap search on Channels → Channel Search opens, keyboard focuses; type → results update; empty query → empty state; tap result → Channel Detail; back/cancel → Channels. Channels list always shows full list.

No backend or API change; no data migration. Rollback: revert the change set; no feature flags required for this scope.

## Open Questions

- _(None; empty state copy is "Результатов нет" for both empty query and no-results cases.)_
