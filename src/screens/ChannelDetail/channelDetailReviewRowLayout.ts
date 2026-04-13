/**
 * Channel Detail list horizontal insets: small toward the chat column, larger
 * toward the scroll-to-latest FAB. Card + share stay one block (no gap between them).
 *
 * When these change, tune `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` in
 * `useChannelDetailController.ts` so `getItemLayout` stays aligned with wrapping.
 *
 * Android + inverted `SectionList`: VirtualizedList uses `transform: [{ scale: -1 }]`
 * (see `VirtualizedList` styles), which mirrors the horizontal axis. Apply
 * `paddingLeft`/`paddingRight` with the values **swapped** on Android so the
 * visual result matches iOS (leading inset small, trailing large).
 */
export const CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING = 16;
export const CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING = 36;
