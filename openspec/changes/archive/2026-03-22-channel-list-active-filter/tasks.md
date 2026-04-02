## 1. Filter active channels in Channels controller

- [x] 1.1 In `src/screens/Channels/useChannelsController.ts`, after `data` is available, restrict to items with `active === true` before mapping to `DisplayChannelItem` (keep existing `filterChannels` search behavior on that subset).

## 2. Verification

- [x] 2.1 Typecheck / lint touched files.
- [x] 2.2 Manual check: list shows only active channels; search does not surface inactive-only names; all-inactive response shows the same empty state as an empty active set.
