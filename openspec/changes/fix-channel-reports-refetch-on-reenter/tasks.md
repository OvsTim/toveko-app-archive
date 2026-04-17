## 1. Refetch Trigger Behavior

- [x] 1.1 Identify the Reports channel detail controller/screen entry point where reports fetch is currently triggered for `channelId`.
- [x] 1.2 Add a focus/re-entry trigger so returning to the same reporting channel starts a new reports fetch request.
- [x] 1.3 Guard against overlapping duplicate requests during rapid re-entry while preserving existing loading and error behavior.

## 2. Verification

- [x] 2.1 Verify manual flow: open reporting channel, leave screen, re-enter same channel, confirm reports request is sent again.
- [x] 2.2 Verify behavior on both iOS and Android navigation flows that can re-focus the Reports channel detail screen.
- [x] 2.3 Confirm no regression in navigation target, header rendering, and report upload/download actions.
