## Why

The current text input selection color is black across the app. This provides poor contrast against dark backgrounds and generally feels unappealing or harsh depending on the UI theme. Changing it to light gray will improve visibility and the overall user experience across all text inputs in the application, making text selection feel more native and polished.

## What Changes

- Modify the default selection color (the highlight color and cursor handle color) for all `TextInput` components across the app to a light gray.
- Ensure the change applies consistently on both iOS and Android platforms, updating any global configurations or reusable wrapper components.

## Capabilities

### New Capabilities
- `text-input-selection-color`: Defines the default selection and cursor color for text inputs globally across the application.

### Modified Capabilities
<!-- No requirement changes to existing capabilities. -->

## Impact

- All screens and components utilizing `TextInput` directly or through custom wrappers (like a shared `Input` or `Search` component) will be affected visually.
- No breaking API changes or logic changes, purely a visual styling update.
