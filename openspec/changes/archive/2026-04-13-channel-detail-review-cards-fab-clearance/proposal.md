## Why

The scroll-to-latest FAB (chevron + unread badge) is absolutely positioned correctly, but the white review card and grey action strip sit too close to it: the trailing list padding, fixed share column, and FAB geometry leave only a few density-independent pixels between the card edge and the circular control. The design target shows a clearer horizontal corridor between card content and the FAB.

## What Changes

- Narrow the **entire review row** (white card, grey buttons, and share column) by increasing **`SectionList` `contentContainerStyle` right padding** above the left padding, so the block shifts left as one unit toward the FAB corridor. The share control stays flush with the card edge (no `marginRight` on the card column that would visually detach the arrow from the card).
- Leave the FAB placement (`right: 16`, size, badge stack) unchanged.
- Update **`getItemLayout` height estimation** (`estimateChannelDetailReviewRowHeight` and its `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` helpers) so estimated line counts match the narrower text column: more wrapping, taller rows, avoiding systematic underestimation for inverted `SectionList` scroll alignment.

**Non-goals**

- Changing FAB visibility rules, unread math, or scroll-to-first-unread orchestration beyond what follows from layout height accuracy.
- Changing the share column width. Left list padding is smaller than the right (trailing padding reserved for FAB clearance).

## Capabilities

### New Capabilities

- (none)

### Modified Capabilities

- **`channel-detail-screen`**: Review row layout gains explicit horizontal clearance between the review card / action strip and the floating scroll-to-latest control; list row height estimation stays consistent with the narrower text column.

## Impact

- `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` — asymmetric horizontal padding on list content; inline unread banner negative margins match.
- `src/screens/ChannelDetail/useChannelDetailController.ts` — `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE` tuning for `estimateReviewCardContentHeight`.
- `src/screens/ChannelDetail/channelDetailReviewRowLayout.ts` — exported list padding constants; `ReviewRow` unchanged aside from staying flush (no inter-column gap).
