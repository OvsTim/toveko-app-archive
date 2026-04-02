## Why

`ReviewRow`'s wrapper has no bottom spacing of its own, so gap between reviews is managed ad-hoc in `ChannelDetailScreen` (and omitted for first/last items). Adding `paddingBottom: 8` directly to the `ReviewRow` wrapper makes the spacing self-contained and consistent everywhere the component is used.

## What Changes

- Add `paddingBottom: 8` to `ReviewRow` `wrapper` style in `ReviewRow.styles.ts`.
- Remove the `marginBottom: 8` / `marginBottom: 0` override logic from `ChannelDetailScreen`'s `renderItem` since spacing will be owned by the component.

## Capabilities

### New Capabilities

- `review-row-bottom-spacing`: `ReviewRow` carries its own 8px bottom padding so spacing is consistent across all usages without list-level overrides.

### Modified Capabilities

## Impact

- `src/components/ReviewRow/ReviewRow.styles.ts` — add `paddingBottom: 8` to `wrapper`.
- `src/screens/ChannelDetail/ChannelDetailScreen.tsx` — remove `marginBottom: 8` / `{ marginBottom: 0 }` override from `listItemWrap` usage.
- `src/screens/ChannelDetail/ChannelDetailScreen.styles.ts` — remove or simplify `listItemWrap.marginBottom`.
