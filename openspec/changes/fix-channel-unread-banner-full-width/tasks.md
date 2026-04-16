## 1. Implementation
- [x] 1.1 Remove horizontal padding from Channel Detail `SectionList` `contentContainerStyle`; keep vertical padding and stretch alignment.
- [x] 1.2 Move horizontal insets to row/header wrappers (`listRowInsetWrap`, section footers) with Android inversion handling for review rows.
- [x] 1.3 Render the unread strip with `alignSelf: 'stretch'` so it is full width without negative margins or window-width hacks.
- [x] 1.4 Centralize review-only horizontal tweaks in `channelDetailReviewRowLayout.ts` (`TRAILING_INSET_SHIFT_PX`, `LEADING_EXTRA_PX`).

## 2. Validation
- [x] 2.1 Manually verify strip edge-to-edge on Android and iOS; no clipping when scrolling.
- [x] 2.2 Confirm review cards and date pills keep correct horizontal alignment with FAB and chat column.
