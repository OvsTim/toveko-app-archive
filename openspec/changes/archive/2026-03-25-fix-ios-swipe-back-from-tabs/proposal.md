## Why

On iOS, standard app navigation relies heavily on the swipe-to-go-back gesture. Currently, when users navigate to the tabs screen and attempt to swipe back to the previous screen (e.g., the reviews screen), the gesture does not work. Something is blocking the gesture, which breaks the standard iOS user experience. We need to investigate and fix this to restore standard navigation patterns.

## What Changes

- Investigate the root cause of the swipe-back gesture being blocked on the iOS tabs screen.
- Implement a fix to allow standard swipe-to-go-back behavior from the tabs screen to the previous screen in the stack (e.g., the reviews screen).

## Capabilities

### New Capabilities
- `ios-tabs-swipe-back`: Ensure standard iOS swipe-to-go-back navigation works correctly when navigating away from the tabs screen.

### Modified Capabilities


## Impact

- React Navigation stack/tab configuration.
- Screen options for the Tabs screen (and potentially parent stack).
- iOS specific gesture handling configurations.