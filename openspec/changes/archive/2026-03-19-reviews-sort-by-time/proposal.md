# Reviews sort by time

## Why

On the channel detail (reviews) screen, reviews are grouped by day correctly but within each day the order by time is wrong. The app does not sort by time within a date section, so order depends on the API response and can show older reviews above newer ones on the same day. Users expect chronological order (newest first within each day).

## What Changes

- Sort reviews by creation time within each date section on the channel detail screen.
- Use a single, well-defined timestamp (e.g. `time_created_raw` with fallback to `createdAt`) so order is newest-first within day and independent of API order.

## Capabilities

### New Capabilities
- `channel-detail-reviews-sort`: Reviews on the channel detail screen are ordered by day (newest day first) and within each day by creation time (newest first).

### Modified Capabilities
- (none)

## Impact

- **Code**: `src/screens/ChannelDetail/ChannelDetailScreen.tsx` (section building useMemo). Optionally a shared sort helper or reuse of timestamp logic from `getReviewDateKey`.
- **API**: No change; we only change client-side ordering of existing data.
