# Design: Modal buttons on small screens (width)

## Context

Two modals use a centered card with action buttons:

1. **ReviewCardButtons** (confirm “Перейти к автору?” / “Перейти к отзыву?”): card at 90% width, fixed padding, title + two buttons (Нет/Да).
2. **ProfileScreen** (logout): card at 90% width, padding 5x, title + body + two buttons (Cancel/Confirm). Buttons use `minWidth: 120`.

Reference device: iPhone SE 2nd gen, 375 pt wide. The issue is **horizontal** cropping: the modal card or the button row can extend past the viewport width so buttons are cut off. Fix: constrain card width from window dimensions and ensure the button row fits inside the card (no overflow).

## Goals / Non-Goals

**Goals:**

- Modal card and its action buttons stay fully visible and tappable on small **widths** (e.g. iPhone SE 2nd gen).
- Same approach for both modals; no change to copy, actions, or visual design beyond width/sizing.

**Non-Goals:**

- Introducing a shared modal component library or changing modal height/scroll behavior.
- Changing behavior on large screens beyond what’s needed for a single, robust layout.

## Decisions

### 1. Constrain card width from window dimensions

- **Choice:** Use `useWindowDimensions()` and set the modal card’s width from window width (e.g. `width * 0.9` or `maxWidth: width * 0.9`) so the card never extends past the viewport. Apply in both ReviewCardButtons and ProfileScreen.
- **Alternatives:** Keeping `width: '90%'` only — percentage can be unreliable in some RN layouts; a numeric value from dimensions is predictable and ensures the card fits on narrow screens.

### 2. Button row fits within card width

- **Choice:** Ensure the button row does not overflow the card. For ProfileScreen, remove or relax `minWidth: 120` so the two buttons share space with `flex: 1` and never force horizontal overflow. For ReviewCardButtons, buttons already use `flex: 1`; ensure the card has no internal width that would clip them.
- **Alternatives:** Stack buttons vertically on very narrow screens — more invasive; prefer keeping a single row and letting buttons shrink with flex.

### 3. Backdrop and padding

- **Choice:** Keep existing backdrop styling. Backdrop padding (e.g. `spacing['4x']`) plus card width from dimensions keeps the card and buttons on-screen horizontally.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-------------|
| Very long button labels in future | Buttons use flex; labels can wrap or truncate per existing text styles. Relax minWidth so row always fits. |
| Different behavior on Android | Use same `useWindowDimensions()` and styles; test on a narrow Android device. |

## Migration Plan

- Style and layout only; no data or API changes.
- Manual verification on iPhone SE 2nd gen (or equivalent narrow viewport) and one Android small device.

## Open Questions

- None.
