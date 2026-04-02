## 1. iOS vertical centering implementation

- [x] 1.1 Update `src/screens/Channels/ChannelsHeader.styles.ts` to add `textAlignVertical: 'center'` for the iOS channels search `TextInput`.
- [x] 1.2 Confirm iOS keeps padding/top/bottom overrides that were already applied during the earlier centering work.
- [x] 1.3 Add iOS-only placeholder-empty-state offset so placeholder can be positioned lower without changing entered value alignment.

## 2. Regression checks

- [x] 2.1 Run `npx jest src/screens/Channels/ChannelsHeader.test.tsx --runInBand --watchman=false` to ensure no component rendering regressions.
- [x] 2.2 Manually verify iOS search mode: placeholder and typed text centered relative to the search icon (and matches Android).
- [x] 2.3 Manually verify Android search mode: no visual drift introduced.
