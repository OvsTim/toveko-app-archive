# Design: Channels Search Cancel Button Placement

## Context

`ChannelsHeader` has a search row that switches between: (1) collapsed placeholder row, (2) expanded search mode with a `TextInput` and a cancel ("Отмена") button. The cancel is currently implemented with `position: 'absolute', right: 0` on its container (`cancelButtonAbsolute`). The search input has an animated width that shrinks when entering search mode to leave room for gap + cancel. The problem is that the cancel appears on top of the text input instead of to the right of it—likely because the row does not take full width or the absolute positioning reference is wrong.

## Goals / Non-Goals

**Goals:**

- Cancel button appears to the right of the search input with a consistent gap (e.g. 10px).
- Existing animations are preserved (search width, cancel opacity/translateX, title row).
- No changes to state, effects, or event handlers.

**Non-Goals:**

- Changing animation logic or constants.
- Refactoring controller or screen logic.

## Approach

- **Investigate:** The row `searchCancelRow` contains: `Animated.View` (search input wrap with animated width), `searchCancelSpacer` (10px), and `Animated.View` (cancel with absolute positioning). For the cancel to sit to the right of the input, either:
  1. Give the row explicit full width so `right: 0` is the right edge of the content area and the animated input width leaves space to the right, or
  2. Remove absolute positioning and place the cancel in the flex flow so it naturally sits after the spacer (and ensure the animated input width still reserves the correct space so layout and animation remain correct).
- **Styles only:** Adjust `ChannelsHeader.styles.ts` (and minimal layout in the component if needed, e.g. `width: '100%'` on the row) so the cancel is visually to the right of the input with the intended gap. Adopt the existing animation (no new animations).

## Files

- `src/screens/Channels/ChannelsHeader.styles.ts` — primary changes.
- `src/screens/Channels/ChannelsHeader.tsx` — only if a single layout prop (e.g. row width) is required; no logic changes.
