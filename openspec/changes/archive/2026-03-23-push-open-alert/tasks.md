## 1. Core Implementation

- [ ] 1.1 Update `App.tsx` FCM notification-opened handler to extract `message.data`
- [ ] 1.2 Persist the extracted `message.data` payload to `AsyncStorage` (overwrite-on-write)
- [ ] 1.3 Do not show a UI `Alert`; keep the opened payload recorded for local inspection
- [ ] 1.4 Ensure the payload is recorded even when `channel_id` is missing and when the user is unauthenticated
- [ ] 1.5 Ensure push routing (authenticated users only) navigates reliably on cold start by fetching channel list when cache is empty, and falling back to `ChannelDetail` when `channelType` can't be resolved

## 2. Verification

- [ ] 2.1 Manual: background tap flow (authenticated users) records payload and navigates to the correct channel screen
- [ ] 2.2 Manual: cold start flow (authenticated users) records payload and navigates to the correct channel screen (with cold-start cache empty)

