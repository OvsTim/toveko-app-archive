## Why

Unread reviews behavior in Channel Detail is still inconsistent with expected UX: when opening a channel with unread reviews, the screen does not always land on the first unread review, and unread counter updates can jump by several items during scroll.

## What Changes

- Define deterministic entry positioning so the screen opens at the earliest unread review when unread reviews exist.
- Keep `Непросмотренные отзывы` as an inline list separator between read and unread blocks.
- Show unread marker only when unread reviews exist; when channel has no unread on entry, marker is not rendered.
- Change unread counter consumption semantics so it decreases one review at a time as unread reviews are consumed during scrolling.
- Keep current network/refetch model and API contract unchanged.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `channel-detail-reviews-sort`: clarify unread entry behavior so opening Channel Detail lands on the first unread review and marker acts as inline read/unread separator.
- `channel-detail-reviews-network-and-seen`: refine unread consumption behavior so local unread counter decrements per review instead of batched jumps.

## Impact

- Affected areas: Channel Detail review ordering and unread-progress tracking logic in screen/controller and related hooks.
- No new endpoints, no payload changes for `POST /reviews/:channelID/seen`.
- Potentially more frequent local counter updates; network throttling constraints remain in place.
