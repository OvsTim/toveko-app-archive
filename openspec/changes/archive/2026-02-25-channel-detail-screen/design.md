# Channel Detail Screen — Design

## Context

Channel Detail is a placeholder screen opened from Channels or Channel Search with `channelId` in route params. The app already has: `reviewsByChannel(channelID)` and `useReviewsByChannel(channelId)` (TanStack Query), typed `ReviewItem` from `src/api/types/review.ts`, and a channels list via `useChannelsList()` that includes `channelType` per channel. Channel Info screen resolves the current channel from that list by id and uses `channelType` for layout (e.g. avatar variant, tab visibility). This change replaces the placeholder with a reviews list and a single review row variant (3 buttons) per Figma; `channelType` 3 remains handled elsewhere.

## Goals / Non-Goals

**Goals:**

- Implement Channel Detail screen that fetches and displays reviews for the channel in reversed order (newest first), without pagination.
- Render each review with info and 3 action buttons (single variant for now; channelType-specific 2 vs 3 can be added later).
- Show empty state per Figma when the reviews list is empty.
- Follow the Screen–Controller pattern: `useChannelDetailController` owns data (reviews, channel), loading/error, and derived state; the screen is presentational.
- Use existing API and types: `reviewsByChannel`, `ReviewItem`; resolve channel from the existing channels list (no new endpoint).

**Non-Goals:**

- Pagination or cursor-based loading of reviews.
- Pull-to-refresh (can be added later).
- Implementing real actions for the review buttons (e.g. reply API); buttons are UI-only in this change.
- Supporting `channelType` 3 on this screen; the app SHALL NOT navigate to Channel Detail for type 3 (navigate to the other screen instead).
- Changing navigation params or adding a dedicated “channel by id” API.

## Decisions

**0. No Channel Detail for channelType 3**

- **Choice:** At navigation call sites (Channels screen, Channel Search screen), when the user taps a channel, check `channelType`: if 3, navigate to the screen used for type 3; if 1 or 2, navigate to Channel Detail with that channel’s id. Channel Detail is never opened for type 3.
- **Rationale:** Channel Detail is for reviews (types 1 and 2); type 3 uses another flow. Enforcing this at tap time keeps the stack and UX consistent.

**1. Resolving channel**

- **Choice:** Use `useChannelsList()` in the controller and find the channel whose `id` matches `channelId` (coerce route param to number for comparison with API `ChannelItem.id`). Use that channel for metadata (e.g. name) if needed. `channelType` is not used for review row layout in this change (single 3-button variant).
- **Rationale:** Same pattern as Channel Info; no new API; channels are already loaded when user comes from Channels or Channel Search.
- **Alternative:** Add `channelType` (and optionally name) to `ChannelDetail` route params and pass them when navigating. Rejected for now to avoid touching all call sites and to keep a single source of truth (channels list). Can revisit if we need to open Channel Detail from deep links or without the list in memory.

**2. Reversed list order**

- **Choice:** Reverse the `reviews` array from the API before rendering (e.g. `[...reviews].reverse()`) so newest reviews appear first. No change to the API contract.
- **Rationale:** Matches “chat-like” newest-first expectation; API order is not specified in the proposal as guaranteed.
- **Alternative:** Assume API returns newest-first and do nothing — rejected because reversing is cheap and makes order explicit in one place.

**3. Review row component**

- **Choice:** Single presentational component for the review row: one layout with 3 action buttons for all channels. Use Figma node 9855-46970 (3-button variant) as reference. No branching on `channelType` for button count in this change; can add 2 vs 3 buttons per channelType when improving the screen later.
- **Rationale:** Simplifies first implementation; one component, one layout. Button count can be made channelType-dependent in a follow-up.
- **Alternative:** Branch on channelType (1 vs 2) for 2 vs 3 buttons — deferred to a later improvement.

**4. Data flow and controller responsibilities**

- **Choice:** `useChannelDetailController(channelId: string)` uses `useChannelsList()` to resolve channel, uses `useReviewsByChannel(Number(channelId))` for reviews, and exposes: `channel`, `reviews` (reversed), `reviewsLoading`, `reviewsError`, and optionally `refetch`. Screen renders list (FlatList), empty state, or loading/error; each item receives one review. No `channelType` prop needed for the row in this change (single 3-button layout).
- **Rationale:** Aligns with existing Screen–Controller pattern and with how Channel Info and Channels use hooks and presentational screens.

**5. When channel is not found**

- **Choice:** If `channelId` is not in the channels list (e.g. stale or direct navigation), treat as “channel unknown”: still fetch reviews if `channelId` is numeric so the list still renders. Optionally show a subtle warning or fallback header; do not block the whole screen.
- **Rationale:** Avoids white screen when list is missing one channel; reviews endpoint is keyed by channel id, so we can still show data.
- **Alternative:** Show error and no list — rejected to favor resilience when list might be slightly stale.

**6. Empty state**

- **Choice:** When `!reviewsLoading && reviews.length === 0`, render the empty state from Figma (node 9877-39528) instead of the list.
- **Rationale:** Proposal and Figma define this state explicitly.

**7. Button actions**

- **Choice:** Review row has 3 buttons, rendered and wired to controller callbacks (e.g. `onAnswer`, `onCopy`). Callbacks are no-ops or minimal (e.g. log) in this change; real behavior is follow-up.
- **Rationale:** Keeps UI complete and testable without depending on reply/answer APIs.

## Risks / Trade-offs

- **Stale channel list:** If user opens Channel Detail and the channels list hasn’t loaded or doesn’t contain this channel, we fall back to default layout and still show reviews; channel name/avatar might be wrong or generic. Mitigation: document behavior; consider passing channel from list at navigation time in a later change if needed.
- **Large review list:** Rendering all reviews without pagination can be heavy for channels with hundreds of items. Mitigation: use FlatList for virtualization; pagination is explicitly out of scope and can be added later.
- **channelType 3:** If we ever navigate to Channel Detail with a type-3 channel (e.g. from a future deep link), we use the same fallback layout as “unknown”; product may route type-3 to another screen before opening Detail. Mitigation: spec and code only promise correct behavior for types 1 and 2.

## Migration Plan

No migration. This is a replacement of the existing placeholder screen and additive use of existing API and query hooks. Deploy as usual; no rollback beyond reverting the change.

## Open Questions

- None. Channel resolution, list order, and layout branching are decided above; exact button labels and layout details come from Figma during implementation.
