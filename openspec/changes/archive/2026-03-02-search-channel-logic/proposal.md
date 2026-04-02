# Search Channel Logic — Proposal

## Why

Channel Search lets users find channels by name (and related text). The behavior of that search—local-only filtering, case-insensitive matching, and reusing the same list UI and navigation as Channels—must be explicit and stable so we don’t introduce network-based search or case-sensitive behavior by accident. This change documents and locks in that search logic as a single, testable capability.

## What Changes

- **Search behavior**: Formalize that Channel Search filters the already-loaded channel list only. No search API or network requests; filtering happens in the client over the same data source as the Channels list.
- **Matching rules**: Search SHALL be case-insensitive (e.g. "хинкали" and "Хинкали" match the same channels). Match against channel name, and optionally location name and preview text, as in the current implementation.
- **UI and navigation**: Channel Search continues to use the same list UI (ChannelCard), same interactions (tap to open channel, avatar for channel info), and same navigation patterns (open Channel Detail, back/cancel to Channels). No change to screens or routes; this change only specifies the search logic.
- **Non-goals**: No new search API, no server-side search, no change to ChannelCard or navigation stack.

## Capabilities

### New Capabilities

- **search-channel-logic**: Local, case-insensitive channel search. Defines that filtering is applied client-side to the existing channel list; matching is not case-sensitive; and the search UI reuses the channel list UI and navigation (ChannelCard, open channel, channel info, back to Channels). Spec will define filter inputs, match rules, and the constraint that no network requests are made for search.

### Modified Capabilities

- _(None. `openspec/specs/channel-search-screen/spec.md` already requires case-insensitive filtering and shared list; this change adds a dedicated spec for the search logic itself.)_

## Impact

- **Code**: Shared filter utility (e.g. `filterChannels` in `src/screens/Channels/channelList.ts` or equivalent) and `useChannelSearchController`; verification that Channel Search uses only that local filter and does not call any search API.
- **APIs / dependencies**: No new APIs or dependencies.
- **Systems**: Client-only; no backend or network contract changes.
