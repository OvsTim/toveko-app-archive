## Context

- **Screen:** Channel Detail (`ChannelDetailScreen`) shows channel reviews in an **`inverted` `SectionList`**, sections ordered **newest date first**, items within a day **newest first** (`sectionsNewestFirst`).
- **Figma:** Common layout [12763:5046](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5046); floating control [12763:5371](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5371); unread banner [12763:5368](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5368).
- **Data:** `ChannelItem` already includes `unreadCount`, `lastSeenReviewID`, `lastSeenTimeCreated` (see main spec `api-client-channel-reviews-cursor`). Controller resolves channel from `use_channels` list like today.

## Goals / Non-Goals

**Goals**

- Telegram-like unread strip (fixed copy) when there are unread reviews **and** the list is **not** at the same scroll end where the floating jump-to-latest button hides (one shared `atNewestListEdge`); floating control (not at latest edge; badge when unread positive), scroll-driven decrement, hide pill only at that edge.
- Initial visit positions the **chronologically first unread** review **just under** the stack header + banner stack (see Decisions).
- **Logs + `TODO`** where `POST /reviews/:channelID/seen` will run later; no network call in this change.

**Non-Goals**

- Persisting read state to the server, invalidating queries from `seen`, or matching server cursor after local scroll.
- i18n for the banner string (exact Russian copy from Figma).
- Replacing `SectionList` with `FlatList` or changing date grouping.

## Decisions

1. **Unread membership**  
   **Decision:** A review is **unread** iff `review.reviewID > lastSeenReviewID` for the current channel, using `lastSeenReviewID` from the matched `ChannelItem`. If the channel is not in the list (`channel == null`), treat **no** rows as unread for scroll/banner logic and use **display counter 0** (cannot align with server boundary).

2. **“First unread” for initial scroll**  
   **Decision:** Among unread reviews, **first unread** = the one with **minimum** `time_created_raw` (then tie-break `reviewID`) — i.e. oldest unread, same as typical “jump to first unread”.  
   **Placement:** After layout, scroll so that row’s **top** sits **immediately below** the combined height of the nav header (already outside this `View`) and the **unread banner** when the banner is shown; when `unreadCount === 0`, keep current default (no special scroll). Use `SectionList` `scrollToLocation` with `viewPosition` / `viewOffset` (or equivalent measured offsets) and verify on device; inverted indices need a one-time sanity pass in implementation. **Reliability:** `InteractionManager.runAfterInteractions`, double `requestAnimationFrame`, **`stickySectionHeadersEnabled={false}`** (default iOS sticky headers skew section `scrollToLocation`), **`initialNumToRender` scaled to flattened cell count (capped)**, and **`onScrollToIndexFailed`** with bounded retries so the target cell mounts before `scrollToIndex` runs.

3. **Displayed counter vs server `unreadCount`**  
   **Decision:** On focus / when reviews + channel data are ready for the channel, set local **display count** = `min(serverUnreadCount, localUnreadRowCount)` where `localUnreadRowCount` = count of list rows matching §1. **Baseline resets** when `channelId`, server `unreadCount`, `lastSeenReviewID`, or the derived **effective unread total** (integer) changes. Do **not** reset display/consumption when only the reviews query returns a **new array reference** but that total is unchanged (otherwise the badge returns after a refetch while scrolling).  
   **Large batch (effective total above `MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL`, currently 5):** **Decrement only when the user has actually scrolled** (ignore the mounting viewability burst) **and** the last scroll delta indicates movement **toward the latest / newest** end of the inverted list (`dy < 0` on current builds).  
   **Small batch (effective total `1…MAX`):** Also allow decrements from **viewability alone** — no prior finger scroll and **no** toward-newest requirement — so a few unreads clear without forcing a “scroll to the end” gesture. After **scroll-to-first-unread**, a layout-settled timeout **batch-consumes** all local unread ids and sets display **0** if still eligible. **`markInitialUnreadScrollFinished` (failure / early-exit) must not cancel** that settle timeout, so the success path can still run after index retries fire. A **~880ms fallback** after list data is ready repeats the batch if the counter is still positive. **Max `scrollToIndex` retries** MAY call the same batch immediately. When display count hits **0**, hide counter and banner.

4. **“List end” (floating control visibility)**  
   **Decision:** Show the bottom pill whenever the list is **not** at the newest/latest scroll edge; hide it only when scrolled to that edge (same target as “scroll to latest”). **Unread count badge** on the pill only when display count &gt; 0. Do **not** use “newest row in `viewableItems`” for edge detection on an inverted list (it mis-fires). For this inverted `SectionList`, the “all caught up / latest” viewport aligns with **small** `contentOffset.y` (near the default after open), not `contentHeight - layoutHeight`; use a small pixel threshold there. **`stickySectionHeadersEnabled={false}`** on this `SectionList` so `scrollToLocation` indices match the virtualized footer layout and initial scroll-to-first-unread can measure cells.

5. **Floating control appearance**  
   **Decision:** Match Figma node `12763:5371`: circular pill `#F5F5F5`, padding `7`, icon area `16×16`, chevron `#0A0A0A`, shadow `0 1 2 rgba(23,23,23,0.05)`. Show **badge** with current display count when > 0 (clamp display > 99 to `99+` if product matches channel list; else use exact number — align with `ChannelCard` unread label rules for consistency).

6. **Unread banner**  
   **Decision:** Full-width bar under header: background `#000000`, text `#FFFFFF`, Inter 11 / 400, padding vertical `4` horizontal `8`, title exactly `Непросмотренные отзывы`. Shown iff `unreadDisplayCount > 0 && !atNewestListEdge` (same “not at list end” as floating control); never when display count is 0.

7. **Controller vs screen**  
   **Decision:** Extend `useChannelDetailController` with unread helpers (unread ids set, first unread location, display count state setters), list ref callbacks, `onPressScrollToLatest`, and `TODO`+`console.log` stubs for future `seen`. Screen stays presentational except list ref wiring if unavoidable.

8. **Deferred `seen`**  
   **Decision:** At points where a future implementation would mark reviews read (e.g. after decrement milestones or when hitting list end), **`console.log` with a single clear prefix** (e.g. `[reviews-seen TODO]`) including `channelId`, `reviewID`, `time_created_raw`, and a **`TODO` comment** referencing `POST /reviews/:channelID/seen`. No `apiClient` call.

9. **«Непросмотренные отзывы» strip vs scroll position**  
   **Decision:** Show when `unreadDisplayCount > 0 && !atNewestListEdge` (same list end as the FAB). After the user reaches that end once while unread is still positive, keep the strip off for the rest of the visit (scrolling back up does not bring it back); reset on screen focus, `channelId` change, or unread count zero. First-unread `scrollToLocation` must not clear the “pending scroll” ref after a failed `scrollToIndex` (failure runs synchronously and re-queues retry); list `initialNumToRender` must cover the target flat index so the cell can mount.

10. **`SectionList` `scrollToLocation` vs flat indices**  
   **Decision:** React Native `VirtualizedSectionList.scrollToLocation` maps `(sectionIndex, itemIndex)` to an internal flat index as `itemIndex + Σᵢ (countᵢ + 2)` over prior sections — it does **not** add the current section’s leading **header** slot. Flat index `0` in each section’s block is still that section’s `renderSectionHeader` row (or an empty header cell when no renderer is provided). Therefore **data row *i*** must be passed as `itemIndex: i + 1` in `scrollToLocation` (and scroll-to-latest for the first item in section `0` uses `itemIndex: 1`). Without this offset, `scrollToLocation` targets the wrong cell and “first unread” / “latest” jumps appear to do nothing.

11. **Small-unread batch guard**  
   **Decision:** Auto batch-consume only when **both** `effectiveUnreadTotal ≤ MAX` **and** `localUnreadIdSet.size ≤ MAX` so a skewed server count cannot clear a long tail of local-only unreads in one shot.

**Alternatives considered**

- **Derive unread only from `unreadCount` (ignore `lastSeenReviewID`)** — Rejected: cannot place “first unread” without row identity.
- **Initial scroll to newest unread** — Rejected: user confirmed anchor **just under header** for **first** unread (oldest unread row).

## Risks / Trade-offs

- **[Risk]** `SectionList` + `inverted` + `scrollToLocation` quirks (wrong index, footer headers). → **Mitigation:** `stickySectionHeadersEnabled={false}`, higher `initialNumToRender`, `onScrollToIndexFailed` retry; tune threshold pixels if a platform build differs.
- **[Risk]** Local counter and server `unreadCount` diverge if list is stale. → **Mitigation:** cap counter by local unread rows; refetch on focus already exists.
- **[Risk]** Heavy `onViewableItemsChanged` churn. → **Mitigation:** throttle or reuse existing viewability patterns; avoid re-sort in callback.

## Migration Plan

None (client-only UI). Ship behind usual release; no API or storage migration.

## Open Questions

None for this change; `seen` wire-up is explicitly a follow-up task after product confirms payload timing.
