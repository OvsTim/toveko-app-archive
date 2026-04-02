## Context

Two header components require offline validation:

**`ChannelDetailHeader`** — static header in `ChannelDetailScreen`. Three variants driven by `channelType`:

| channelType | avatarVariant | avatarBorderRadius | layout |
|---|---|---|---|
| 1 | `simple` | `undefined` (circle) | simple channel |
| 2 | `multi` | `18` (rounded square) | multi |
| 3 | `multi` | `undefined` (circle) | reports |

**`ChannelInfoHeader`** — animated collapse header in `ChannelInfoScreen`. Uses a Reanimated `scrollY` SharedValue driven by `useChannelInfoListScroll` in each tab's `AnimatedFlatList`. Two layouts:

| channelType | layout | tabs |
|---|---|---|
| 2 | Two-tab (`Tab.Navigator`) | Participants + Places |
| 1 / 3 | Single-tab (plain `View`) | Participants only (no navigator) |

The single-tab path is a risk: `useChannelInfoListScroll` uses `useIsFocused()` to gate scroll updates and reset `scrollY` on tab switch. In the two-tab case, React Navigation's tab-level focus fires correctly. In the plain-`View` case, `useIsFocused()` returns the **screen**-level focus — which is always `true` while the screen is mounted — so the initial reset (`scrollY.value = 0`) still fires on mount, but the "unfocused tab = ignore scroll" guard never triggers. This should be fine, but needs confirmation.

Neither controller can be used offline: `useChannelDetailController` calls `useChannelsList` + `useChannelAccounts` + `useReviewsByChannel`; `useChannelInfoController` calls equivalents for accounts and places.

## Goals / Non-Goals

**Goals:**
- Mock fixtures for all three `ChannelDetailHeader` channel-type variants
- Mock fixtures for both `ChannelInfoHeader` tab layouts (two-tab and participants-only)
- Confirm header collapse works in both tab layouts, including the `useIsFocused` edge case
- Fix any layout, animation, or snap defects found

**Non-Goals:**
- Jest/component test suite
- Storybook
- Mocking `ReviewRow` list content in `ChannelDetailScreen`
- Any production data-flow changes

## Decisions

### 1. Mock injection via a separate `__dev__` fixture module

One file per screen under `src/screens/<Screen>/__dev__/mockScenarios.ts`, exporting typed fixture objects matching the controller's return interface. The real controller delegates early when a `DEV_SCENARIO` constant is set:

```ts
// top of useChannelDetailController.ts
if (__DEV__ && DEV_SCENARIO != null) {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useMockChannelDetailController(DEV_SCENARIO);
}
```

**Alternative:** Inline conditionals scattered throughout the controller.  
**Rejected:** Pollutes production read-path; harder to delete.

### 2. Scenario selection via a single constant per file

`DEV_SCENARIO: ScenarioName | null` exported from each `mockScenarios.ts`. Set manually during investigation; `null` restores real behaviour. No UI picker needed.

### 3. Fixtures typed against the full controller interface

Ensures TypeScript catches fixture drift when the interface evolves.

### 4. Two separate mock entry points (`ChannelDetail` and `ChannelInfo`)

Each screen has its own mock module. The `ChannelInfo` fixture provides `accounts` (for Participants tab) and `places` (for Places tab) at both low and high counts to exercise the "not enough content to collapse" and "enough content to fully collapse" paths.

## Risks / Trade-offs

- **Risk:** Mock code ships to production → `__DEV__` guard + `DEV_SCENARIO = null` default; tree-shaking removes the module in release.
- **Risk:** Fixtures go stale → both are typed against their controller interface; TypeScript catches drift at compile time.
- **Risk:** Single-tab `useIsFocused` path behaves differently than expected → covered explicitly by the participants-only scenario; fix in `useChannelInfoListScroll` if scroll events are dropped.
- **Trade-off:** Manual constant switch is less ergonomic than a UI picker, but keeps the investigation scope small with no permanent complexity added.

## Open Questions

- If the header does **not** collapse on the participants-only path, should the fix live in `useChannelInfoListScroll` (remove the `isFocused` guard for the single-tab case) or in `ChannelInfoScreen` (always wrap in `Tab.Navigator` with one tab)?
- Should the reports channel (`channelType 3`) eventually get its own `avatarVariant` distinct from `multi`? (Flag for a follow-up change.)
