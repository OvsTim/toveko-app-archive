## Why

The `/reviews/:channelID` endpoint may return a response where the `reviews` field is absent or undefined (e.g. a channel with no reviews yet). The current Zod schema treats `reviews` as a required array, so a missing field causes a parse error and shows the error state instead of the intended empty placeholder. The existing `ChannelDetailEmptyState` component (Figma `9877-39558`) is already built but never reached in this case.

## What Changes

- `reviewsResponseSchema` — make `reviews` optional (`.optional()`) so the schema accepts a response without the field
- `reviewsByChannel` API function — return `[]` when `parsed.reviews` is `undefined`
- `ChannelDetailEmptyState` — align visual with Figma `9877-39558`: icon container should have a white (`#FFFFFF`) background matching the Figma node `Icon / message-square-text`

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `channel-detail-empty-reviews`: `ChannelDetail` screen shows `ChannelDetailEmptyState` when the API returns an absent or empty `reviews` field, instead of an error state

## Impact

- `src/api/types/review.ts` — `reviewsResponseSchema`
- `src/api/reviews.ts` — `reviewsByChannel` return value
- `src/screens/ChannelDetail/ChannelDetailEmptyState.tsx` and `ChannelDetailEmptyState.styles.ts` — icon background fix
