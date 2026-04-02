## Context

The `ChannelDetailEmptyState` is currently rendered inside a plain `View` container in `ChannelDetailScreen` when there are no reviews. The user noticed that this empty state does not respond to the native iOS swipe-back gesture like other screens do. Furthermore, the `container` style in `ChannelDetailScreen.styles.ts` lacks a background color, which can cause touch events in transparent areas to fall through and not be properly captured by the React Navigation Stack's gesture handler. Additionally, an empty `View` without a scrollable surface doesn't provide standard expected behaviors like pull-to-refresh.

## Goals / Non-Goals

**Goals:**
- Enable the native iOS swipe-back gesture on the `ChannelDetailEmptyState` screen.
- Retain the layout and appearance of the empty state.
- Restore the correct logical condition for showing the empty state.

**Non-Goals:**
- Completely redesigning the empty state.
- Changing navigation library configuration.

## Decisions

1. **Add Background Color to Screen Container (Reverted)**: Initially thought to add `backgroundColor` to `ChannelDetailScreen.styles.ts`'s `container` to ensure the screen is opaque. However, this caused the background to be white on iOS in places it shouldn't be. Using a `ScrollView` (Decision 2) handles touch interception correctly without needing to hardcode a background color.
2. **Use ScrollView for Empty State**: Instead of rendering a static `View`, we will wrap the empty state in a `ScrollView` with `contentContainerStyle={{ flex: 1 }}`. This will ensure it behaves like other screens, consistently capturing gestures, and will allow us to easily add a `RefreshControl` so users can pull-to-refresh even when the list is empty.
3. **Fix the Conditional Logic**: Revert the temporary `!noReviews` back to `noReviews` so the empty state is correctly shown when there are no reviews, not when there are reviews.

**Alternatives Considered:**
- **Using ListEmptyComponent in SectionList**: Since the `SectionList` is `inverted={true}`, using `ListEmptyComponent` would render the empty state upside down unless we add a counter-transform (`scaleY: -1`). While possible, rendering a conditional `ScrollView` is cleaner and avoids transform hacks.

## Risks / Trade-offs

- Using a `ScrollView` with `flex: 1` content container might behave differently on very small screens, but since `ChannelDetailEmptyState` is a centered small message, it will safely fit anywhere.
