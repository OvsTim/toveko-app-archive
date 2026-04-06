## Why

While the user reads **unread** reviews, the app should occasionally **re-sync** reviews from the server when they scroll **from oldest toward newest**, without hammering the API. The reviews GET has **no paging**; each call still returns the **full** list for the channel, so this is **throttled refetch**, not load-more pages.

## What Changes

- **Scroll direction:** Refetch is allowed only when the user scrolls **oldest → newest** on the inverted list (same direction as today’s `towardNewest` / decreasing `contentOffset.y` after a user-driven scroll). Refetch SHALL NOT be triggered solely from scrolling the other way.
- **Unread gate:** Refetch (on mount or on scroll) SHALL run only when the channel’s **server unread count** is non-zero (`channel.unreadCount !== 0`). If unread is zero, the app does not add these refetches.
- **Rate limiting:** At most one refetch in flight; minimum time between completed refetches (design picks the interval); ignore scroll spam while cooling down or fetching.
- **Short list:** If **either** (a) loaded review count is below a small cap **or** (b) the list is **not scrollable** (content fits in the viewport), the app SHALL perform **at most one** refetch after mount (subject to the unread gate) and SHALL **not** register scroll-driven refetch for that visit.
- **Spec:** Main `channel-detail-screen` **No pagination** (no extra pages on GET) is **replaced**: still no query params for paging, but **throttled refetch** is allowed for freshness while reading unreads.

**Non-goals:** Extending `GET /reviews/:channelID` with cursor/limit; changing unread seen POST; pull-to-refresh beyond staying compatible.

## Capabilities

### New Capabilities

- `channel-detail-reviews-scroll-fetch`: Throttled full-list refetch rules — scroll direction, unread gate, short-list vs scrollable list, anti-spam. Owned by `useChannelDetailController` (or helper it calls).

### Modified Capabilities

- `channel-detail-screen`: Replace **No pagination** with **single GET, full list per response, optional throttled refetch** per the new capability.

## Impact

- `useChannelDetailController.ts`, `ChannelDetailScreen.tsx` — wiring refetch triggers to scroll + mount paths.
- `useReviewsByChannel` / React Query — use existing `refetch`; ensure cache behavior stays correct after refetch.
- No `docs/API.md` change for paging.
- **Completed (2026-04-06):** Main specs updated — `channel-detail-reviews-network-and-seen` (reviews query + seen + cache rules), `channel-detail-screen` (pagination/seen sections), `screen-focus-network-refetch` (Channel Detail reviews exempt). Original delta specs in this folder are historical; implementation matches main specs.

