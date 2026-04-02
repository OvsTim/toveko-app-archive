# Rewrite Channel Info header animation with Reanimated 4

## Why

The Channel Info header animation is currently driven by React Native `Animated.Value` on the JavaScript side plus an Android-only offset stabilization shim. On Android this can produce visible jump/snap behavior during slow reverse scroll near the collapse range, so we need a UI-thread Reanimated 4 implementation with predictable interpolation and controlled feature-flag rollout.

## What Changes

- Replace Channel Info header animation pipeline from React Native `Animated` to Reanimated 4 (`useSharedValue`, `useAnimatedScrollHandler`, `useAnimatedStyle`, `interpolate`) for scroll-synced animation on the UI thread.
- Remove discrete expand/collapse state switching for header visibility and pointer routing; drive both expanded and collapsed layers continuously from scroll progress.
- Remove Android scroll offset stabilization logic that ignores small backward deltas and can cause snapping (`stabilizeChannelInfoScrollOffset` path).
- Update tab list scroll wiring to use Reanimated animated list components and UI-thread scroll handlers for Participants and Places tabs.
- Keep visual behavior and tokens aligned with current Channel Info design (expanded content, collapsed row typography/layout, back action behavior), while eliminating jumping during reverse/slow scroll.
- Add Reanimated static feature-flag configuration in app `package.json` for synchronous non-layout prop updates:
  - `ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS`
  - `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS`
- Explicitly do not enable `DISABLE_COMMIT_PAUSING_MECHANISM` in this change because it depends on additional React Native source-level flags and build-from-source flow that is out of scope for this task.
- Add tests for interpolation mapping and Android regression guardrails (no jump on small reverse scroll deltas).

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `channel-info-header-scroll`: Reimplement header collapse/expand animation and scroll coupling on Reanimated 4 UI thread; remove JS-side jump-prone stabilization path and add feature-flag rollout requirements.

## Impact

- `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`: migrate styles/animation from `Animated` to Reanimated 4.
- `src/screens/ChannelInfo/scroll/ChannelInfoScrollContext.tsx`: change shared scroll state primitive to Reanimated shared value.
- `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts`: replace JS callback + `setValue` path with `useAnimatedScrollHandler`.
- `src/screens/ChannelInfo/tabs/ParticipantsTabScreen.tsx`, `src/screens/ChannelInfo/tabs/PlacesTabScreen.tsx`: wire animated list components and handlers.
- `src/screens/ChannelInfo/scroll/stabilizeChannelInfoScrollOffset.ts` (+ test): remove or deprecate old stabilization path no longer needed with UI-thread animation.
- `package.json`: add Reanimated static feature flags configuration.
- OpenSpec capability delta for `channel-info-header-scroll`.
