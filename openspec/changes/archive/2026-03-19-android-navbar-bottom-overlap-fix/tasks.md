## 1. Scope and screen audit

- [ ] 1.1 Identify list screens with fixed bottom action areas that can overlap Android three-button navigation.
- [ ] 1.2 Confirm current bottom spacing behavior in each affected screen and note shared style/util usage.

## 2. Implement bottom inset fix

- [ ] 2.1 Add Android-safe bottom inset handling to bottom action containers in affected screen styles/components.
- [ ] 2.2 Apply conditional spacing logic so iOS and Android gesture navigation layouts are not over-padded.

## 3. Verify and harden

- [ ] 3.1 Validate affected screens on Android button navigation that bottom actions are fully visible and tappable.
- [ ] 3.2 Run lint/type checks for changed files and fix any issues introduced by the layout update.
