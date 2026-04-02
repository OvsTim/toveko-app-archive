# Proposal: Channels Search Cancel Button Placement

## Why

In Channels header search mode, the cancel button is currently placed on top of (overlapping) the search text input. It should sit to the right of the input with a clear gap. This is a layout/styles issue only; behavior and animation must stay as-is.

## What Changes

- Fix layout of the search row in search mode so the cancel button is positioned to the right of the search input, not overlapping it.
- Keep existing animation (search input width, cancel opacity/translateX, title row collapse) and all logic unchanged.
- Limit changes to styles and layout for the row that contains the search input, gap, and cancel button (`ChannelsHeader.styles.ts` and possibly layout structure in `ChannelsHeader.tsx` only where needed for correct flex/positioning).

**Note:** Final layout fix was applied manually after initial styles-only implementation.

## Non-goals

- Changing focus, blur, or cancel logic.
- Changing animation timings or values.
- Changing any logic in the controller or screen.
