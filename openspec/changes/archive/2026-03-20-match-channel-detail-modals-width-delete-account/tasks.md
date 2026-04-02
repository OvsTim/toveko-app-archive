## 1. Identify Current Modal Widths

- [x] 1.1 Find where the “Delete account” modal defines its effective width (style token, constant, or wrapper component).
- [x] 1.2 Locate every modal/dialog rendered inside `ChannelDetail` (including variants) and identify the current width-defining styles/wrappers in `ReportsChannelDetailScreen.styles.ts` (and any shared modal component it uses).

## 2. Implement Width Matching

- [x] 2.1 Update `ChannelDetail` modal containers/content wrappers to use the same width source-of-truth as the “Delete account” modal.
- [x] 2.2 Ensure all `ChannelDetail` modal variants apply the same width (no single modal left behind).

## 3. Validate

- [x] 3.1 Run TypeScript/ESLint checks for the touched files and confirm no style/type regressions.
- [x] 3.2 Manually verify on both iOS and Android that `ChannelDetail` modals visually match the delete-account modal width (titles/body/buttons alignment).

