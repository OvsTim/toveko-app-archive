# Proposal: Migrate from Context to Persistent MobX Store

## Why

Auth state and related data (e.g. Firebase tokens) currently live in React Context (`AuthContext`), which is in-memory only and does not survive app restarts. We need a single, persistent store for auth state and tokens so that users stay signed in across sessions and the app can use stored tokens for API and Firebase calls. Using the default MobX store pattern with persistence gives one source of truth, predictable updates, and persistence out of the box.

## What Changes

- Add **MobX** and **mobx-react-lite** as dependencies; add a persistence solution (e.g. **mobx-persist-store** with AsyncStorage or **@react-native-async-storage/async-storage** with a small persistence layer) so the store survives restarts.
- Introduce a **default MobX store** (single root store) that holds auth state and token/session data: `isAuthenticated`, Firebase tokens, and room for future auth-related fields (e.g. user id, refresh token).
- **Migrate** all auth usage from `AuthContext` / `useAuth()` to the MobX store (observable state + actions); keep the same auth gate behavior in the app (unauthenticated → Auth screen, authenticated → Channels).
- **Remove** `AuthContext` and `AuthProvider`; wire the app root to the MobX store (e.g. no provider or a thin store provider/hydration only).
- Ensure the store is **rehydrated** before the auth gate decides the initial route so the first paint reflects persisted auth.

**Non-goals for this change:** Adding Firebase SDK or real token refresh logic (only the store shape and persistence for tokens); multiple MobX stores or domain-specific stores; non-auth app state.

## Capabilities

### New Capabilities

- **persistent-auth-store**: A single, default MobX root store that is persisted (e.g. to AsyncStorage). It holds auth state (`isAuthenticated`), Firebase/auth token fields (e.g. `accessToken`, `firebaseToken` or similar), and exposes actions to set auth and tokens. The app uses this store for the auth gate and for any component that needs auth or token data; store rehydration completes before rendering the auth-dependent navigation.

### Modified Capabilities

- (none)

## Impact

- **Dependencies:** New: `mobx`, `mobx-react-lite`, and a persistence mechanism (e.g. `mobx-persist-store` and `@react-native-async-storage/async-storage`, or equivalent).
- **Code:** New `src/stores/` (or similar) with the root store definition, persistence config, and optional store context/hydration helper; `App.tsx` updated to rehydrate the store and use store state instead of `AuthProvider`/`useAuth`; `AuthScreen` and any other consumers of `useAuth()` updated to use the MobX store; remove `src/contexts/AuthContext.tsx`.
- **Entry point:** App.tsx performs store rehydration (or uses a small wrapper) then renders navigation; auth gate reads from the store instead of context.
