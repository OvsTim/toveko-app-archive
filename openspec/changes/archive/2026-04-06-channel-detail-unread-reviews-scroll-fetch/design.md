## Context

Channel Detail uses an **inverted** `SectionList` and already derives **toward newest** from scroll deltas (`dy < 0` after user scroll). Reviews load via `useReviewsByChannel` → `GET /reviews/:channelID` with **no** paging.

**Shipped outcome (differs from earlier draft):** no scroll-driven reviews refetch; `POST .../seen` with batched/throttled sends and `setQueryData` on the channels **list** key only; reviews query disables refetch-on-window-focus/reconnect; focus refetches **accounts** only. See main spec `channel-detail-reviews-network-and-seen`.

## Goals / Non-Goals

**Goals:**

- Refetch reviews when the user scrolls **oldest → newest** (toward-latest / `towardNewest`), only if `channel.unreadCount > 0`.
- Avoid tight refetch loops: one in flight, minimum gap between attempts, ignore opposite scroll direction.
- **Short list:** one refetch after mount (if unread > 0), no scroll-based refetch when the list is “short” by **either** rule: item count ≤ cap **or** list not vertically scrollable.

**Non-goals:**

- Backend pagination, new query params, or combining multiple pages client-side.
- Changing how unread badge / seen cursor works beyond existing refetch-baseline rules.

## Decisions

- **Network action:** call existing TanStack `refetch()` for the channel reviews query (same `queryKey`, same `queryFn`). No new API module.
- **Unread gate:** use **`channel.unreadCount`** from the resolved `ChannelItem` (same source as list badges). If `channel` is null, treat unread gate as false (no extra refetches) to match “missing channel” unread behavior elsewhere.
- **Short list — two triggers (either):**
  - **Count:** `reviews.length <= SHORT_REVIEW_LIST_MAX` (proposed **5**, aligned with existing small-unread threshold constant in controller).
  - **Not scrollable:** after layout, `layoutMeasurement.height >= contentSize.height - epsilon` (reuse same tolerance spirit as `atNewestListEdge` / ~8px).
  If **either** is true → **short-list mode** for this visit: schedule **one** `refetch` after mount when unread > 0; do not arm scroll refetch.
- **Scroll refetch:** arm only in **long-list mode**. Trigger when `hasUserScrolledRef` and `towardNewestRef` are true for the scroll event that passes throttle (or on a trailing edge of a debounced “user scrolled toward newest” window — prefer **min interval since last refetch start or end** + skip if `isFetching`).
- **Throttle:** propose **≥ 30s** between successful refetch **starts** (or ends — pick one in implementation; document in code). Tune if product needs faster sync.

**Alternatives considered:**

- `useInfiniteQuery` — rejected: API has no next-page contract.
- Refetch on any scroll — rejected: product wants oldest→newest only.
- Short list only by count — rejected: user asked count **or** not scrollable.

## Risks / Trade-offs

- Refetch replaces query data; must keep **baseline resync** rules so badge does not flicker incorrectly (existing `effectiveUnreadTotal` / refetch behavior in controller).
- Full-list refetch can be **heavy** on large channels; throttle mitigates; no partial payload without API support.
