## 1. Channel Detail unread alignment

- [x] 1.1 Update row height estimation in `useChannelDetailController` so `getItemLayout` includes action-chrome minimum and avoids underestimating long-list offsets.
- [x] 1.2 Verify first-unread scroll path still uses the same target indices and does not regress iOS behavior.
- [x] 1.3 Make row height estimation account for rendered button-row variants (0/1/2) from review data and card/button layout constants.
- [x] 1.4 Document and keep section structural heights (reserved header slot and date footer) in layout table rules.

## 2. Android newest-edge finalize

- [x] 2.1 Add robust newest-edge helper for inverted list offsets and use it in `onUnreadListScroll` and `onUnreadListMomentumEnd`.
- [x] 2.2 Ensure reaching newest edge on Android triggers unread finalize + seen send path identical to iOS semantics.

## 3. Verification

- [x] 3.1 Run lint check for edited files and resolve introduced diagnostics.
- [x] 3.2 Mark tasks complete after implementation and capture what was verified manually (static verification + lint clean; runtime pass pending device check).
