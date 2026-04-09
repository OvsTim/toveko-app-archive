## Why

Channel Detail has two regressions: with large review lists, initial scroll-to-first-unread can miss due to row height underestimation; on Android, reaching the newest edge does not always trigger unread finalize and counter reset.

## What Changes

- Refine `getItemLayout` row height estimation so action-button chrome is reflected and offsets are not systematically underestimated on long lists.
- Make newest-edge detection robust across platforms for an inverted `SectionList`, so Android consistently runs finalize-as-read at list end.
- Capture the expected behavior in a delta spec and implementation tasks.

## Capabilities

### New Capabilities
- `channel-detail-unread-scroll-android`: Stable unread scroll and consume behavior on Android in Channel Detail.

### Modified Capabilities
- `channel-detail-screen`: Clarify row height estimation requirements for `getItemLayout` and newest-edge detection for unread reset.

## Impact

- `src/screens/ChannelDetail/useChannelDetailController.ts`
- `openspec/changes/fix-channel-detail-unread-scroll-android/*`
