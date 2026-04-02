## Context

The channels header search control has a fixed-height container (36) and centers its icon and `TextInput` in the wrapper layout.

On iOS, the `TextInput` internally applies platform text metrics that can introduce extra perceived top/bottom padding for the rendered glyph box, which makes the text baseline appear slightly above/below the visual center line.

Android already compensates via `textAlignVertical` and `includeFontPadding` settings in `src/screens/Channels/ChannelsHeader.styles.ts`.

## Goals

Make iOS typed text and placeholder vertically centered relative to the search icon and the container border, matching the established Android presentation.
Keep the entered value alignment stable while allowing a separate placeholder-only visual offset when search query is empty.

## Decisions

1. Apply iOS-only normalization at the `TextInput` style level, not by changing header layout composition.
   - Rationale: the wrapper layout is already aligned; the remaining mismatch is inside the `TextInput` text box rendering.

2. Use explicit `textAlignVertical: 'center'` for iOS `TextInput`.
   - Rationale: it directly targets the iOS text box vertical alignment behavior.

3. Keep all sizing and typography values unchanged in this iteration.
   - Rationale: avoid typography regressions; first fix the vertical centering mechanism.

4. Apply placeholder-only offset via conditional input style when query is empty on iOS.
   - Rationale: iOS placeholder rendering can sit differently from entered glyph metrics, so a small empty-state-only adjustment avoids regressing entered text alignment.

## Risks / Trade-offs

- iOS font rendering can still vary slightly between devices and font scaling settings.
  - Mitigation: if the text is still offset after this change, we can fine-tune with minimal iOS-only `paddingTop`/`paddingBottom` adjustments.

## Migration Plan

1. Update `ChannelsHeader.styles.ts` for the iOS `TextInput` centering style.
2. Validate visually in iOS search mode.
3. Regression-check Android search mode to confirm no drift.
