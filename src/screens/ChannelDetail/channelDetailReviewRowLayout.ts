/**
 * Channel Detail list horizontal insets: small toward the chat column, larger
 * toward the scroll-to-latest FAB. Card + share stay one block (no gap between them).
 *
 * When these change, tune `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` in
 * `useChannelDetailController.ts` so `getItemLayout` stays aligned with wrapping.
 *
 * Android inverted `SectionList`: cells use `transform: [{ scale: -1 }]` (see VirtualizedList).
 * Row wrappers swap `paddingLeft`/`paddingRight` on Android so the chat column + FAB margin match iOS.
 */
export const CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING = 16;
export const CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING = 36;

/**
 * Subtracted from the **trailing (FAB) inset** on review rows only.
 * Inverted list + Android cell `scale: -1` map that inset to `paddingLeft` in Yoga; iOS uses `paddingRight`.
 * Do not shrink the 16px chat-side inset — that was the wrong edge under inversion.
 */
export const CHANNEL_DETAIL_REVIEW_ROW_TRAILING_INSET_SHIFT_PX = 4;

/** Added to leading inset on review rows only (chat / screen-left). */
export const CHANNEL_DETAIL_REVIEW_ROW_LEADING_EXTRA_PX = 4;
