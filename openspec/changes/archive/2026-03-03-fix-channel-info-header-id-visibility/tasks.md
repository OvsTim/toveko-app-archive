## 1. Header ID visibility synchronization

- [x] 1.1 Update `ChannelInfoHeader` so channel ID visibility is driven by scroll interpolation instead of delayed expanded/collapsed state.
- [x] 1.2 Keep channel ID mounted when `channel.id` exists and animate opacity with the expanded header progress.

## 2. Validation

- [x] 2.1 Verify collapsing from top starts hiding channel ID immediately without delayed lingering.
- [x] 2.2 Verify expanding from collapsed state starts showing channel ID immediately without delayed appearance.
