# Search Channel Logic — Design

## Context

Channel Search is already implemented: the user taps the search bar on Channels, navigates to Channel Search, and types a query. The screen uses `useChannelsList()` for data and a shared `filterChannels()` (in `src/screens/Channels/channelList.ts`) to filter by query. The list is rendered with the same `ChannelCard` component as Channels; tapping a card opens Channel Detail, and the header has a cancel/back control. This change does not add a new feature but formalizes the search logic so it stays local, case-insensitive, and aligned with the channel list UI and navigation.

## Goals / Non-Goals

**Goals:**

- Keep search fully client-side: filter the same in-memory channel list that Channels uses; no search API or extra network requests.
- Enforce case-insensitive matching so "хинкали" and "Хинкали" (and any case mix) match the same channels.
- Keep Channel Search using the same list UI (ChannelCard), interactions (tap → Channel Detail, avatar → Channel Info), and navigation (back/cancel → Channels).

**Non-Goals:**

- No new search API or server-side search.
- No change to ChannelCard API, navigation stack, or route definitions.
- No debouncing/throttling of the filter (current synchronous filter on each keystroke is acceptable for typical list sizes).

## Decisions

**1. Single shared filter function**

- **Choice:** Keep one `filterChannels(channels, query)` (or equivalent) used by both Channels (indirectly via “full list”) and Channel Search. Channel Search passes the same channel list and the user’s search query.
- **Rationale:** One implementation for match rules and case handling; no drift between screens. Already in place in `channelList.ts`.
- **Alternative:** Duplicate filter logic in the controller — rejected to avoid inconsistency.

**2. Case-insensitive match via lowercasing**

- **Choice:** Normalize query and each searchable field with `.toLowerCase()` (or locale-aware equivalent if we add it later) before `includes()`.
- **Rationale:** Simple, predictable, and works for Cyrillic/Latin. No regex or full Unicode normalization in scope.
- **Alternative:** Case-sensitive search — rejected per product requirement.

**3. Searchable fields**

- **Choice:** Match query against `channelName`, `locationName`, and `previewText` (when present). Empty query returns the full list.
- **Rationale:** Matches current behavior and spec; no new fields in this change.

**4. No network on query change**

- **Choice:** Channel Search must not trigger any API call when the user types. It only filters the list already provided by `useChannelsList()` (or the same source Channels uses).
- **Rationale:** Ensures “local only” is enforceable and testable; any future server search would be a separate change.

**5. Controller owns query and derived list**

- **Choice:** `useChannelSearchController` holds `searchQuery` and derives `filteredChannels` via the shared filter and the same channel list source. The screen is presentational.
- **Rationale:** Aligns with existing Screen–Controller pattern and keeps filter logic in one place.

## Risks / Trade-offs

- **Large channel list:** Filtering on every keystroke is synchronous. For very large lists (e.g. thousands), we could add debouncing or move filter to a worker later; out of scope for this change.
- **Locale:** `.toLowerCase()` is locale-default. If we later need Turkish or other locale-specific rules, we can switch to `toLocaleLowerCase()` or a small helper without changing the “case-insensitive” contract.
- **Unicode:** No Unicode normalization (e.g. NFD vs NFC) in scope. If we see issues with visually similar characters, we can add normalization in a follow-up.

## Migration Plan

No migration. This is a documentation and verification change: ensure `filterChannels` and `useChannelSearchController` satisfy the spec (local-only, case-insensitive, same UI/navigation). No deploy steps or rollback.

## Open Questions

None. Match rules and data flow are defined by the proposal and the existing implementation.
