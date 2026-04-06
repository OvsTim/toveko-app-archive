## 1. Controller and data

- [x] 1.1 Extend `useChannelDetailController` to resolve `unreadCount`, `lastSeenReviewID` from the matched `ChannelItem`, compute unread row set and `localUnreadRowCount`, and expose “first unread” `(sectionIndex, itemIndex)` for `sectionsNewestFirst` (or equivalent locator).
- [x] 1.2 Add unread display count state: initialize per spec (cap by local unread rows); expose decrements driven from list callbacks; reset appropriately on `channelId` / refetch boundaries.

## 2. List scroll and viewability

- [x] 2.1 Add `SectionList` ref and implement scroll-to-latest for the inverted list; verify newest edge detection for hiding the floating control on iOS and Android.
- [x] 2.2 Implement initial `scrollToLocation` (or measured alternative) so the first unread row sits just under header + banner; guard until list content size is ready; **+1 `itemIndex` offset** per VirtualizedSectionList section header slot (`design.md` §10).
- [x] 2.3 Wire `onViewableItemsChanged` (and/or related handlers) to decrement display count monotonically when scrolling toward newest; tune visibility threshold per `design.md`.

## 3. UI

- [x] 3.1 Implement unread strip (exact copy and tokens) between stack header and list; **`unreadDisplayCount > 0 && !atNewestListEdge`** (same end as FAB).
- [x] 3.2 Implement floating control + badge per Figma `12763:5371`; position above list safe area / bottom padding; press calls controller scroll-to-latest.
## 4. Deferred seen

- [x] 4.1 Add `console.log` + `TODO` at deferred `seen` call sites (per spec); confirm no `apiClient` `seen` usage is introduced.

## 5. Verification

- [x] 5.1 Manual pass: unread &gt; 0 opens with first unread below chrome; counter matches server then decreases (including small-batch auto-clear without “scroll to end”); FAB and unread strip hide together at list end (`atNewestListEdge`); strip off at zero unread; missing channel row shows no unread UI; badge does not return after refetch-with-same-total when locally cleared.
- [x] 5.2 ESLint on `ChannelDetail` changes (no dedicated unit tests for this screen in repo).
