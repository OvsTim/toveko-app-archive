## 1. Contact interaction in review card

- [x] 1.1 Add simple contact classifier in `ReviewCard` for email and phone values.
- [x] 1.2 Build `mailto:` and `tel:` links from validated values (with phone normalization).
- [x] 1.3 Render `Контакт` value as `Pressable` only when a valid contact link exists.
- [x] 1.4 Wire `onPress` to open the resolved contact link via React Native `Linking`.

## 2. Verification

- [ ] 2.1 Verify behavior manually for valid email, valid phone, and invalid contact values.
- [x] 2.2 Run lint checks for touched files and fix introduced issues.
