# Proposal: Register Screen Bottom Button Side Margins (16px)

## Why

The Register screen's bottom "Запросить доступ" button is currently rendered with smaller horizontal insets than the design. We want the button to sit 16px from the left and right screen edges so it aligns with the rest of the auth UI.

## What Changes

- **Horizontal insets:** The Register screen content container SHALL use 16px horizontal padding (`spacing['4x']`) so the bottom button has 16px left/right distance from the screen edges.

## Impact

- **Code:** Update `RegisterScreen.styles.ts` to set `scrollContent.paddingHorizontal` to `spacing['4x']`.
- **UX:** The bottom request button will visually align with the intended layout grid.
