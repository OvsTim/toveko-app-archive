## Why

Channel Detail is the primary place users read reviews; it should behave like familiar chat apps (e.g. Telegram): clear unread state, a scroll-to-latest control, and an initial position that starts on the first unread item. Today the list is inverted and date-grouped but does not surface unread count, banner, or scroll-to-unread/read semantics aligned with channel list `unreadCount`.

## What Changes

- **Unread banner (Figma [12763-5368](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5368))**: Fixed directly under the screen header. Copy exactly: **«‎Непросмотренные отзывы‎»** (no i18n key in this change). Shown when unread count is positive **and** the list is **not** at the same end where the bottom jump-to-latest button is hidden (`!atNewestListEdge`); off at that end (как нижняя кнопка) and when count is zero.
- **Bottom scroll control (Figma [12763-5371](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5371))**: Floating control matching design (pill, chevron down, shadow). **Visible whenever the list is not scrolled to the latest edge** (scroll metrics on the inverted list); count badge only while unread &gt; 0. On press, scrolls the list to the newest end (inverted `SectionList`).
- **Counter**: Displays a number derived from **`min(channel unreadCount, local unread rows)`**; for **larger** unread batches it **decrements when the user scrolls toward the latest edge** (not from the initial mount burst alone). For a **small** unread batch (bounded threshold in implementation, currently five), the counter **may clear automatically** after first-unread alignment settles, from viewability without requiring direction-of-scroll rules, and via a bounded fallback timer so the badge does not linger if `scrollToIndex` struggles. **Baseline resync** resets consumption when channel id, server `unreadCount` / `lastSeenReviewID`, or the derived effective unread **total** changes — not on every reviews-array refetch with the same total (avoids badge jumping back). Badge hidden at zero unread; the **chevron pill** still appears off the latest edge per Telegram-style jump-to-latest.
- **Initial scroll**: When opening with unread reviews, **initial scroll positions so the first unread review sits just below the header** (first unread row is the primary anchor under the nav/header chrome). `SectionList.scrollToLocation` uses internal flat indices that include a per-section header cell even when no header is rendered; implementation compensates so the target is the data row, not an empty header row.
- **Screen layout reference ([12763-5046](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=12763-5046))**: Common Channel Detail view with list + overlays as specified.
- **Reviews “seen” API**: **No `POST /reviews/:channelID/seen` in this change.** Add **`console` logs** at the points where a future implementation would update the cursor, and **`TODO`** comments referencing deferred wire-up. Server sync comes in a follow-up.

**Non-goals**

- Implementing or requiring successful `seen` requests for correct UX in this change.
- Changing API contracts or pagination for reviews.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- **`channel-detail-screen`**: Extend Channel Detail behavior and layout: Telegram-like unread banner under header (fixed copy), bottom scroll-to-end control with counter tied to `unreadCount`, inverted list scroll semantics (decrement while scrolling, hide counter at end), initial scroll to first unread just below header, and logging/TODO-only hooks for future `seen` updates.

## Impact

- **`src/screens/ChannelDetail/`**: `ChannelDetailScreen.tsx` (overlays, list refs, scroll), `useChannelDetailController.ts` (unread derivation from `ChannelItem` / `lastSeenReviewID` / review ordering, scroll helpers, local UI state for counter), possibly small presentational components for banner and floating button.
- **List**: Continues to use **inverted `SectionList`** (not `FlatList`); scroll-to-end and “first unread” behavior must be specified for inverted + section boundaries.
- **Dependencies**: Reuse existing channel fields from `api-client-channel-reviews-cursor` / channels list (`unreadCount`, `lastSeenReviewID`, `lastSeenTimeCreated`) for initial counts and unread boundary; no new endpoint in this change.
