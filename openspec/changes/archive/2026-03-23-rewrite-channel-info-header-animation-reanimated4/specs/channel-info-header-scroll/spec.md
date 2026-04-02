## ADDED Requirements

### Requirement: Reanimated 4 UI-thread scroll value only

The Channel Info header SHALL use a Reanimated 4 `SharedValue<number>` as the single source of truth for scroll progress, updated exclusively by `useAnimatedScrollHandler` from the currently focused tab’s list.

#### Scenario: No JS listeners

- **WHEN** the user scrolls the active Participants or Places list
- **THEN** the header’s progress SHALL update without using React Native `Animated.Value` listeners (no `addListener`) and without per-frame JS updates.

### Requirement: Android jump/snap elimination (remove stabilization path)

The header scroll pipeline SHALL NOT use `stabilizeChannelInfoScrollOffset` (including the Android backward delta ignore behavior) for this animation rewrite.

#### Scenario: Slow reverse scroll near collapse range

- **WHEN** the user performs a slow reverse scroll on Android near the collapse range
- **THEN** the expanded/collapsed transition SHALL remain continuous with no visible jump or snap between two distinct states.

### Requirement: Back button remains pressable throughout the transition

The header SHALL provide a back button that is pressable at any scroll position in the collapse range, without a delayed boolean/timer gating mechanism (i.e. without `useDelayedScrollExpandCollapse`).

#### Scenario: Back tap at mid-range

- **WHEN** the user taps back while the header is between expanded and collapsed
- **THEN** the tap SHALL trigger navigation immediately and reliably.

### Requirement: Feature flag rollout (synchronous non-layout prop updates)

This change SHALL add Reanimated static feature flags in `package.json`:

- `ANDROID_SYNCHRONOUSLY_UPDATE_UI_PROPS`
- `IOS_SYNCHRONOUSLY_UPDATE_UI_PROPS`

and keep the animation logic correct under these flags.

#### Scenario: Transform safety with interactive elements

- **WHEN** synchronous non-layout UI prop updates are enabled
- **THEN** the implementation SHALL avoid applying `transform` animations to the view that contains the interactive back `Pressable` (to reduce touch gesture desync risk described by Reanimated docs).

