# Proposal: Add React Navigation

## Why

The app currently renders only the Auth screen with no way to move between screens after login. We need a navigation layer so that users can reach the main app (Channels), profile, and channel-related screens. Using React Navigation with the native stack navigator gives a single, stack-based flow that matches the required Auth → Channels → (Profile | ChannelDetail | ChannelInfo) structure.

## What Changes

- Add **@react-navigation/native**, **@react-navigation/native-stack**, and **react-native-screens** as dependencies.
- Introduce **src/navigation/** with typed root stack (param list, RootStack component, re-exports).
- Add an **auth gate**: unauthenticated users see only Auth; on successful login the app shows Channels as the main screen.
- Add **Channels** as the main screen after auth, with navigation to **Profile**, **ChannelDetail** (with `channelId` param), and **ChannelInfo** (draft screens).
- Create **draft screens**: ChannelsScreen, ProfileScreen, ChannelDetailScreen, ChannelInfoScreen (minimal placeholders).
- Wire **App.tsx** to use NavigationContainer and the root stack; AuthScreen triggers transition to Channels on login success (in-memory auth state for this change).
- Configure **@navigation** module alias in tsconfig if not present.

**Non-goals for this change:** persistent auth (tokens/storage), bottom tabs, drawer, deep linking, nested navigators, real APIs or state for channels/profile.

## Capabilities

### New Capabilities

- **app-navigation**: Root navigation using React Navigation native stack; auth gate (Auth vs Channels as initial flow); routes Auth, Channels, Profile, ChannelDetail, ChannelInfo; typed param list and draft screens for Channels, Profile, ChannelDetail, ChannelInfo; navigation from Channels to the other three screens.

### Modified Capabilities

- (none)

## Impact

- **Dependencies:** New packages: @react-navigation/native, @react-navigation/native-stack, react-native-screens. react-native-safe-area-context already present.
- **Code:** New `src/navigation/` (types, RootStack, index); new screen folders under `src/screens/` (Channels, Profile, ChannelDetail, ChannelInfo); changes to `App.tsx` (NavigationContainer, auth state, root stack); AuthScreen updated to signal login success (e.g. callback or context) so the app switches to Channels.
- **Entry point:** App.tsx becomes the navigation root; no change to build or runtime entry.
