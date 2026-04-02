## 1. ReviewCard Component Updates

- [x] 1.1 Locate the `ReviewCard` component in the codebase.
- [x] 1.2 Implement conditional logic to check `providerSign`.
- [x] 1.3 Add a UI block for `providerSign === "TO"` to display the "Контакт:" field.
- [x] 1.4 Restore the "К автору" button for when `providerSign !== "TO"`.
- [x] 1.5 Ensure the restored "К автору" button correctly handles the `onPress` event to open `userUrl` (e.g., using `Linking.openURL`).

## 2. Testing and Validation

- [x] 2.1 Test rendering a review with `providerSign === "TO"` to ensure only the "Контакт:" field is visible.
- [x] 2.2 Test rendering a review from a different provider to ensure only the "К автору" button is visible.
- [x] 2.3 Verify that clicking the "К автору" button successfully opens the expected link.