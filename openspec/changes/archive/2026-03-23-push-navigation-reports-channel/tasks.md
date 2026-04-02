## 1. Update push routing for reporting channels

- [x] 1.1 Update the push-open routing helper to route `channelType === 3` to `ReportsChannelDetail` (remove the placeholder log-only path).
- [x] 1.2 Ensure the routing helper is used both for direct notification opens and for pending navigation when the navigator becomes ready.

## 2. Clean up notification opened handler

- [x] 2.1 Remove or downgrade noisy `console.log` from the notification-opened handler so it doesn’t replace routing behavior.

## 3. Verification

- [ ] 3.1 Background: push with review channel id (type 1 or 2) → navigates to `ChannelDetail`
- [ ] 3.2 Background: push with reporting channel id (type 3) → navigates to `ReportsChannelDetail`
- [ ] 3.3 Cold start: push for type 3 → navigates to `ReportsChannelDetail` once navigator is ready
- [ ] 3.4 Missing id after refetch → no navigation

