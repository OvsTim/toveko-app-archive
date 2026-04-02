## Technical Approach

The issue is caused by `react-native-pager-view` (used internally by `@react-navigation/material-top-tabs`) intercepting the touch events on iOS, which prevents the parent Stack Navigator's pan gesture handler from recognizing the swipe-to-go-back gesture.

To fix this without disabling the ability to swipe between tabs, we will introduce a transparent edge view over the tab view on iOS. This view will act as a touch interceptor for the left edge of the screen, preventing `PagerView` from capturing the touch, and allowing the event to correctly trigger the Stack Navigator's back gesture.

## Implementation Details

- In `src/screens/ChannelInfo/ChannelInfoScreen.tsx`, inside `ChannelInfoTabsContent`, we will adjust the view structure containing the `Tab.Navigator`.
- We will place an absolute-positioned `<View>` as a sibling to `Tab.Navigator`, rendered only on iOS (`Platform.OS === 'ios'`).
- The styles for this edge view will be: `position: 'absolute'`, `left: 0`, `top: 0`, `bottom: 0`, `width: 40`, `backgroundColor: 'transparent'`, `zIndex: 999`.
- A width of 40 points covers the standard iOS edge swipe hit slop. Being transparent and absolutely positioned with a high z-index, it blocks the inner `PagerView` from swallowing edge touches but allows the parent navigator to handle them. The `backgroundColor: 'transparent'` is necessary for iOS to register the view as hit-testable.

## Alternatives Considered

- **Disabling Tab Swiping on iOS (`swipeEnabled: false`)**: We could disable tab swiping entirely on iOS. This solves the swipe-back bug but removes a standard interaction (swiping between tabs), making the user experience worse.
- **Patching `react-native-pager-view` or `react-native-tab-view`**: Writing a custom pager using `react-native-gesture-handler` is too complex and requires maintaining a large patch or custom component. The absolute view hack is simple, localized, and effective.

## Impact

- Modification to `src/screens/ChannelInfo/ChannelInfoScreen.tsx`.
- Improved iOS navigation UX without sacrificing tab swiping.