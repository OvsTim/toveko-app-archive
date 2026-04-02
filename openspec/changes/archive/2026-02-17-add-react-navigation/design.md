# Design: Add React Navigation

## Context

The app currently renders a single screen (Auth) inside `App.tsx` with no navigation. We need a single root stack, an auth gate so unauthenticated users see only Auth and authenticated users see Channels as the main screen, and draft screens for Channels, Profile, ChannelDetail, and ChannelInfo. React Navigation is already referenced in project context; we use the native stack (JS/TS API) only—no tabs or drawer.

## Goals / Non-Goals

**Goals:**

- One root native stack with five screens: Auth, Channels, Profile, ChannelDetail, ChannelInfo.
- Auth gate: initial route is Auth when unauthenticated, and transition to Channels on login success (in-memory auth state for this change).
- From Channels, navigate to Profile, ChannelDetail (with channelId), and ChannelInfo via stack push; back returns to previous screen.
- Typed param list and typed navigation/route in screens that need params.
- Draft screen components that render and show minimal content (e.g. title, channelId).

**Non-Goals:**

- Persistent auth (tokens, refresh, storage).
- Bottom tabs, drawer, or nested navigators.
- Deep linking, real APIs, or full UI for channels/profile.

## Decisions

1. **Single stack with conditional initial route and remount on auth change**  
   One `createNativeStackNavigator` root. `initialRouteName` is `Auth` when unauthenticated and `Channels` when authenticated. Use a `key` on the navigator (e.g. derived from auth state) so that when the user logs in, the navigator remounts with `initialRouteName="Channels"`, avoiding the need to call reset from AuthScreen.  
   *Alternative:* Call `CommonActions.reset` from AuthScreen when login succeeds; requires passing navigation ref or using a callback that has access to navigation. Remount via key keeps AuthScreen free of navigation imports and centralizes auth→route logic in the parent.

2. **Auth state via React Context**  
   Provide a small auth context (e.g. `isAuthenticated`, `setAuthenticated`) so AuthScreen can call `setAuthenticated(true)` on successful login without depending on navigation. The component that renders the root stack reads `isAuthenticated` to set `initialRouteName` and `key`.  
   *Alternative:* Callback prop from App to AuthScreen; context is easier to extend later (e.g. user object) and keeps App.tsx simpler.

3. **File layout**  
   - `src/navigation/types.ts`: `RootStackParamList` and any param types.  
   - `src/navigation/RootStack.tsx`: create native stack, register all five screens, accept props for `initialRouteName` (and optionally `key`) from parent.  
   - `src/navigation/index.ts`: re-export public API.  
   - Screens under `src/screens/<ScreenName>/` with `<ScreenName>Screen.tsx` and index as per existing Auth pattern.  
   - Use existing aliases (`@screens/*`, `@components/*`); add `@navigation/*` in tsconfig if not present.

4. **Draft screen content**  
   Channels: title "Channels" and buttons/links to Profile, ChannelDetail (e.g. with a sample channelId), ChannelInfo. Profile / ChannelInfo: title only (stack header back is sufficient). ChannelDetail: title and display of `route.params.channelId`. No styles files required for drafts; minimal inline or simple StyleSheet in the same file is acceptable.

5. **Dependencies**  
   Add `@react-navigation/native`, `@react-navigation/native-stack`, and `react-native-screens`. `react-native-safe-area-context` is already present. No other navigation-related packages for this change.

## Risks / Trade-offs

- **Remount on auth change:** The entire stack remounts when switching from unauthenticated to authenticated, so any transient stack state (e.g. multiple pushed screens) would be lost. For this change we only transition Auth → Channels with no stacked screens on the Auth side, so this is acceptable.  
- **In-memory auth:** Logout or app restart resets auth. Acceptable for this change; persistent auth is out of scope.

## Migration Plan

- Add dependencies; no breaking changes to existing Auth screen beyond wiring login success to context.
- App.tsx becomes the navigation root (NavigationContainer + auth provider + RootStack). Existing AuthScreen component is reused as a stack screen; no file move required.
- No rollback beyond reverting the change and removing new deps/screens/navigation.

## Open Questions

- None for this change. Param name (`channelId` vs `id`) can be fixed in types and screens consistently.
