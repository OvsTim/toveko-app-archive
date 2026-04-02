# Design: Register Screen Bottom Button Side Margins

## Context

`RegisterScreen` uses a `ScrollView` with `contentContainerStyle` that applies horizontal padding to all content. The bottom "Запросить доступ" button should use 16px left/right insets.

## Goals / Non-Goals

**Goals:**

- Bottom button horizontal insets are 16px from the screen edges.

**Non-Goals:**

- Changing header styling or bottom offset (safe-area bottom + 16px).

## Implementation Notes

- Set `scrollContent.paddingHorizontal` to `spacing['4x']` (16px).
- Keep the button `fullWidth` so it stretches inside the padded container.

## Verification

- On iOS and Android, measure the left/right distance from the screen edge to the button's rendered area (not the touch hit slop).
