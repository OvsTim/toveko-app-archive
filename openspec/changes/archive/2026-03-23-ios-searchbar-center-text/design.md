## Context

The Channels screen has a search control with two visual states:
- Collapsed/placeholder-only state (tapable row showing icon + “Поиск по названию”)
- Expanded/focused state (icon + editable `TextInput` + optional clear button, with cancel button shown to the right)

On iOS, the text (placeholder/entered value) appears vertically misaligned because the search control’s inner layout keeps extra vertical space at the top. As a result, the baseline position does not match the search icon visually.

This change is limited to iOS-only layout/styling for that control.

## Goals / Non-Goals

**Goals:**
- On iOS, remove the extra inner top padding effect so the placeholder and entered text appear visually centered relative to the search icon.
- Keep the overall control height and border/radius unchanged.
- Ensure both the placeholder-only state and the focused `TextInput` state use the same vertical centering approach.

**Non-Goals:**
- No changes to search behavior: typing, focus/blur, cancel action, or query handling.
- No change to typography (font family/size/lineHeight) or icon sizing.
- No cross-platform (Android) behavior change beyond what is required for iOS parity.

## Decisions

1. **Implement iOS-specific style overrides in `ChannelsHeader.styles.ts`**
   - Rationale: the issue is purely visual and scoped to the Channels header search control; it avoids touching controller logic and keeps the fix localized.

2. **Remove extra vertical padding from the search input container(s) on iOS**
   - Specifically, reduce/remove `paddingVertical` on the focused input wrapper and on the placeholder-only wrapper while keeping the outer height constant.
   - Alternative considered: adjusting only `TextInput` style paddings. This is less reliable on iOS because the container padding affects the available content area.

3. **Force vertical centering for `TextInput` content on iOS**
   - Add `textAlignVertical: 'center'` and keep `paddingTop/paddingBottom` at zero in the `TextInput` style for iOS.
   - Alternative considered: changing `lineHeight`. Kept as-is to avoid typography regressions; centering is achieved by layout instead.

4. **Apply the same visual centering to the placeholder-only row**
   - Remove/override container `paddingVertical` on iOS and rely on `alignItems: 'center'` and fixed height to keep icon and placeholder text centered.

## Risks / Trade-offs

- [Risk] iOS TextInput internal layout differences may still slightly shift baseline depending on font rendering.
  - [Mitigation] Centering uses both container padding removal and `textAlignVertical: 'center'`; verify on physical device and simulator with different font scaling settings.
- [Risk] Changing `paddingVertical` could affect tap target spacing around the clear button and icon.
  - [Mitigation] Keep wrapper `height` unchanged (36) and avoid touching horizontal paddings/border/radius; only adjust vertical padding on iOS.

## Migration Plan

- This is a code-only UI fix.
- Deploy by merging the iOS style overrides.
- Rollback by reverting the iOS-specific style overrides in `ChannelsHeader.styles.ts`.

## Open Questions

- None expected. If after implementation the entered text is still slightly offset, we can fine-tune with a minimal iOS-only `paddingTop`/`paddingBottom` adjustment on the `TextInput` style.

