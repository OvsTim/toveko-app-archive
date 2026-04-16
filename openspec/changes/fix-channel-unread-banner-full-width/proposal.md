# Fix: Channel Detail unread reviews strip full width

The **«Непросмотренные отзывы»** strip above the first-unread row must span the full screen width. Previously the list used horizontal padding on `SectionList` `contentContainerStyle`, so the strip sat inside the padded column and looked inset; negative margins were unreliable and could be clipped by `ScrollView` on Android.

**Implementation:** remove horizontal padding from the list content container (vertical padding and `alignItems: 'stretch'` only). Apply the previous horizontal insets on wrappers around each review row and on section footers (date pills), with platform-specific `paddingLeft`/`paddingRight` where the inverted list uses `scale: -1` on Android. The unread strip uses `alignSelf: 'stretch'` in the unpadded scroll so its black background is edge-to-edge without `useWindowDimensions` or negative horizontal offsets on the strip.

**Review row tuning:** horizontal insets live in `channelDetailReviewRowLayout.ts`: base list insets match the rest of the screen; review-only adjustments use `CHANNEL_DETAIL_REVIEW_ROW_TRAILING_INSET_SHIFT_PX` and `CHANNEL_DETAIL_REVIEW_ROW_LEADING_EXTRA_PX` so card + share stay aligned with design under inversion.
