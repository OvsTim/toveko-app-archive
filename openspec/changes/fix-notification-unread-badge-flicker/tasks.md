## 1. Implementation

- [x] 1.1 Add a dedicated lifecycle predicate for notification-entry unread guard release based on stabilized unread state.
- [x] 1.2 Update channel detail controller to keep notification unread guard active until the new release predicate passes.

## 2. Validation

- [x] 2.1 Add unit tests for notification guard release predicate (release only after baseline initialization and first unread emission).
- [x] 2.2 Run targeted ChannelDetail unread lifecycle tests.
