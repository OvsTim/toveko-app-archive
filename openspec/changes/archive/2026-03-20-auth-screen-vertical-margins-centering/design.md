# Design: Auth screen vertical margins and centering

## Context

Auth screen uses `KeyboardAvoidingView` + `ScrollView` with `contentContainerStyle`: `flexGrow: 1`, `justifyContent: 'center'`, and dynamic `paddingTop: insets.top + spacing.xl * 4`. Styles already reference Figma (title–first input 40px, between inputs 8px, password→button 26px, between buttons 2px, horizontal 16px). Goal is to verify and lock these to theme tokens and ensure content is vertically centered in the visible area when the keyboard is closed.

## Goals / Non-Goals

**Goals:**
- Single source of truth for Auth vertical margins (theme tokens only).
- Content block visually centered in safe viewport when keyboard is hidden.
- Safe area respected; no KeyboardAvoidingView (user scrolls when keyboard is open).

**Non-Goals:**
- Changing Register screen layout (optional alignment only per proposal).
- New components or navigation changes.

## Decisions

- **Centering via ScrollView:** Keep `ScrollView` with `contentContainerStyle`: `flexGrow: 1`, `justifyContent: 'center'`. Use `minHeight` on the scroll content so the content area is at least the visible height (e.g. `useWindowDimensions().height - insets.top - insets.bottom`). That way when content is shorter than the viewport, it centers; when longer (or keyboard open), it scrolls. Alternative: wrap content in a fixed-height `View` and center that—rejected to avoid extra wrapper and to keep one scroll container.
- **Top/bottom padding:** Use `paddingTop: insets.top` and `paddingBottom: insets.bottom + spacing.xl`. Centering is driven by `minHeight` (visible height) + `justifyContent: 'center'` on scroll content.
- **Margin tokens in styles:** Map every vertical gap to theme: `header.marginBottom` = `spacing['10x']`, input spacing = `spacing['2x']`, `buttons.marginTop` = `spacing['6x'] + 2` (26px), `buttons.gap` = `spacing['0.5x']`, `scrollContent.paddingBottom` = `spacing.xl` (and add `insets.bottom` if we want bottom safe area). All already present; verify and remove magic numbers.
- **Password error:** Keep password error out-of-flow (e.g. absolute) so the 26px gap to the button group does not change when the error appears (already in place).
- **No KeyboardAvoidingView:** Use a single outer View + ScrollView. Do not wrap in KeyboardAvoidingView; rely on ScrollView scroll when keyboard is open.

## Risks / Trade-offs

- **ScrollView + minHeight:** On some RN versions, `minHeight` on `contentContainerStyle` can behave differently. If centering is off, fallback is to use a wrapper View with fixed height from dimensions and center children.
- **No KeyboardAvoidingView:** When the keyboard is open, it may cover the focused field; the user scrolls. Simpler layout and avoids platform-specific offset tuning.

## Migration Plan

No migration. Update `AuthScreen.tsx` and `AuthScreen.styles.ts` in place; verify on iOS and Android with and without keyboard, and on notched devices.

## Open Questions

- None. Optional: align Register screen top/bottom margins with Auth for consistency (same tokens, not necessarily centering).
