## 1. ChannelDetail mock fixtures

- [x] 1.1 Create `src/screens/ChannelDetail/__dev__/mockScenarios.ts` — export `DEV_SCENARIO` constant (default `null`) and three typed `ChannelDetailController` fixtures: `large-participants` (100 accounts, channelType 2), `simple` (channelType 1, avatarVariant 'simple', borderRadius undefined), `reports` (channelType 3, avatarVariant 'multi', borderRadius undefined)
- [x] 1.2 Add `__DEV__` early-return guard at the top of `useChannelDetailController.ts` that delegates to `useMockChannelDetailController(DEV_SCENARIO)` when `DEV_SCENARIO != null`

## 2. ChannelInfo mock fixtures

- [x] 2.1 Create `src/screens/ChannelInfo/__dev__/mockScenarios.ts` — export `DEV_SCENARIO` constant (default `null`) and two typed `ChannelInfoController` fixtures: `two-tabs` (channelType 2, ≥ 20 accounts, ≥ 10 places) and `participants-only` (channelType 1, ≥ 20 accounts, empty places)
- [x] 2.2 Add `__DEV__` early-return guard at the top of `useChannelInfoController.ts` that returns the matching fixture when `DEV_SCENARIO != null`

## 3. Investigate ChannelDetailHeader variants

- [x] 3.1 Set `DEV_SCENARIO = 'large-participants'`, run on device — confirm subtitle "100 участников" renders without overflow; note any issues
- [x] 3.2 Set `DEV_SCENARIO = 'simple'` — confirm circular avatar and `avatarVariant='simple'`; note any issues
- [x] 3.3 Set `DEV_SCENARIO = 'reports'` — confirm circular avatar and `avatarVariant='multi'`; note any issues

## 4. Investigate ChannelInfoHeader scroll animation — two-tab layout

- [x] 4.1 Set `DEV_SCENARIO = 'two-tabs'`, run on device — scroll Participants tab down; confirm header collapses smoothly to fully collapsed state
- [x] 4.2 Scroll Participants tab to mid-collapse and release — confirm snap-to-edge fires (upper half → expand, lower half → collapse)
- [x] 4.3 With header collapsed on Participants tab, switch to Places tab — confirm `scrollY` resets and header re-expands
- [x] 4.4 Scroll Places tab down — confirm header collapses on Places tab too
- [x] 4.5 Switch back to Participants tab from collapsed Places tab — confirm header re-expands

## 5. Investigate ChannelInfoHeader scroll animation — participants-only layout

- [x] 5.1 Set `DEV_SCENARIO = 'participants-only'`, run on device — confirm `ChannelInfoScreen` renders `ParticipantsTabScreen` in `singleTabContainer` (no tab bar visible)
- [x] 5.2 Scroll the Participants list down — confirm header collapses (validates `useIsFocused` screen-level focus does not drop scroll events)
- [x] 5.3 Confirm snap-to-edge fires on drag release in the single-tab layout

## 6. Fix any defects found

- [x] 6.1 Fix layout / visual issues discovered in tasks 3.1–3.3 (ChannelDetailHeader)
- [x] 6.2 Fix animation / scroll issues discovered in tasks 4.1–4.5 (two-tab layout)
- [x] 6.3 Fix animation / scroll issues discovered in tasks 5.1–5.3 (participants-only layout)

## 7. Cleanup

- [x] 7.1 Set both `DEV_SCENARIO` constants back to `null` and verify normal API-driven flow still works on device
