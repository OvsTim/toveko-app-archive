## 1. Locate and update modal layout styles

- [x] 1.1 Identify the delete account confirmation modal component/style source in the account/settings flow.
- [x] 1.2 Increase modal container width using responsive constraints (e.g., wider base width plus safe horizontal margins/max-width).

## 2. Preserve behavior while applying layout changes

- [x] 2.1 Verify confirm/cancel handlers and existing modal content remain unchanged after the style update.
- [x] 2.2 Validate that the updated width does not introduce overflow or clipping for current modal text.

## 3. Validate across target device sizes

- [x] 3.1 Test the modal on at least one standard-width phone screen to confirm improved readability.
- [x] 3.2 Test the modal on a smaller-width screen/emulator to confirm side margins are preserved and edges are not touched.

## 4. Final quality checks

- [x] 4.1 Run lint/type checks for edited files and resolve any issues introduced by the change.
- [x] 4.2 Capture a brief verification note in the PR/commit description describing width change and device checks performed.
