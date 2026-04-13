## 1. Push Routing Flow Update

- [x] 1.1 Locate push-open handling entry points for background open and cold start pending channel processing.
- [x] 1.2 Refactor routing flow so a channels list request is executed before channel type resolution and navigation.
- [x] 1.3 Preserve payload guards: invalid or empty `channel_id` must short-circuit without fetch-based routing navigation.

## 2. Type-Based Navigation on Fresh Data

- [x] 2.1 Update channel resolution to use refreshed channels response data for `channelType` decisions.
- [x] 2.2 Route review channels (`channelType` 1 or 2) to `ChannelDetail` and reporting channels (`channelType` 3) to `ReportsChannelDetail`.
- [x] 2.3 Keep no-op behavior when channel is still missing after refresh or refresh fails.

## 3. Validation and Regression Checks

- [x] 3.1 Verify background push-open behavior for review and reporting channels on iOS and Android.
- [x] 3.2 Verify cold-start pending-channel behavior applies the same prefetch-and-route sequence after navigator readiness.
- [x] 3.3 Add or update tests for refreshed routing scenarios (valid id, missing id, invalid id).
