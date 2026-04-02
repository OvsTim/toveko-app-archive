# Design: Migrate from Context to Persistent MobX Store

## Context

The app currently uses React Context (`AuthContext`) in `src/contexts/AuthContext.tsx` to hold `isAuthenticated` and `setAuthenticated`. This state is in-memory only: it is lost on app restart. `App.tsx` wraps the app in `AuthProvider` and uses `useAuth()` in a child to drive the auth gate (initial route: Auth vs Channels). `AuthScreen` calls `setAuthenticated(true)` on login success. We need a single, persistent store for auth and token data so sessions and tokens survive restarts and can be used for API/Firebase calls. The project uses React Native 0.83, TypeScript, and a feature-based layout under `src/` with absolute imports.

## Goals / Non-Goals

**Goals:**

- One default MobX root store holding auth state and token-related fields, persisted to device storage.
- Rehydration of the store before the auth gate runs so the first screen reflects persisted auth.
- Replace all `AuthContext` / `useAuth()` usage with the MobX store; remove Context.
- Keep existing auth gate behavior (unauthenticated → Auth, authenticated → Channels).

**Non-Goals:**

- Adding Firebase SDK or implementing token refresh; only the store shape and persistence for tokens.
- Multiple domain stores or non-auth state in this store.
- Secure enclave / keychain for tokens (can be a later improvement).

## Decisions

### 1. Store shape and API (class + makeAutoObservable)

Use a single class-based store with `makeAutoObservable(this)` so all intended fields and methods are observable/actions. Expose: `isAuthenticated: boolean`, token fields (e.g. `accessToken: string | null`, `firebaseToken: string | null`), and actions: `setAuthenticated(value: boolean)`, `setTokens(accessToken?, firebaseToken?)`, `logout()` (clear auth + tokens). This keeps the store easy to read and matches the current `useAuth()` surface.

**Alternatives:** Plain observable object — class is clearer for actions and future methods. Multiple stores — rejected; one root store for this change.

### 2. Persistence: mobx-persist-store + AsyncStorage

Use **mobx-persist-store** with **@react-native-async-storage/async-storage**. `makePersistable(store, { name, properties, storage })` marks which properties to persist; the library handles serialize/deserialize and rehydration. AsyncStorage is the standard React Native persistence API. Choose a single store key (e.g. `RootStore` or `AuthStore`) and persist `isAuthenticated` and token fields; do not persist volatile or derived state.

**Alternatives:** Custom persistence (manual get/set in store methods) — more code and no built-in rehydration. mobx-state-tree + mst-async-storage — heavier; we only need a simple store for this change.

### 3. Store instance: singleton + optional React context for injection

Create one store instance at module load (singleton) and export it. Components and the auth gate read from this instance (e.g. `rootStore.authStore` or a single `rootStore` if the root store is the auth store). Optionally provide it via React context only for testing/injection; for the main app, importing the singleton is enough and avoids a provider. If we add a `StoreContext` later, it can default to the singleton.

**Alternatives:** Only context — requires a provider and more boilerplate. Only singleton — chosen for simplicity; context can be added later if needed for tests or multiple instances.

### 4. Rehydration before auth gate

Rehydration is async. Use a small wrapper or state in the app entry: hold a “rehydration ready” flag (e.g. in the store or in component state) that is set when `hydrateStore()` (or the persist library’s equivalent) resolves. Render the navigation/auth gate only after this flag is true; until then show a minimal loading UI (e.g. splash or blank) to avoid flashing the wrong initial route. Call the persist library’s rehydration API once at app startup (e.g. in `App.tsx` or a root component).

**Alternatives:** Render immediately and let the store update after rehydration — causes a visible route flip. Synchronous storage — not available on RN with AsyncStorage.

### 5. Directory and module layout

Add `src/stores/` with: a file for the root (auth) store class and persistence setup (e.g. `authStore.ts` or `rootStore.ts`), and an `index.ts` that exports the store instance and any public types. Optionally a `StoreProvider.tsx` that only does rehydration and sets “ready” state; or keep rehydration in `App.tsx` if it stays simple. Configure `@stores` (or reuse an existing alias) in tsconfig if desired.

### 6. Token field names

Use `accessToken` and `firebaseToken` (both `string | null`) so the store is ready for a backend access token and a Firebase token. Leave refresh logic and Firebase SDK integration for a later change.

## Risks / Trade-offs

- **Async rehydration** → Mitigation: Explicit “rehydration ready” state and a short loading phase so the auth gate never runs on stale empty state.
- **Sensitive data in AsyncStorage** → Mitigation: Tokens in AsyncStorage are process-accessible; for higher security later, move tokens to keychain/secure store and keep only non-sensitive flags in the persisted store if needed.
- **Single store might grow** → Mitigation: Keep this store focused on auth/tokens; split out other domains in future changes if needed.

## Migration Plan

1. Add dependencies: `mobx`, `mobx-react-lite`, `mobx-persist-store`, `@react-native-async-storage/async-storage`.
2. Implement the store in `src/stores/` (class, makeAutoObservable, makePersistable, export singleton).
3. Add rehydration at app root: set “rehydration ready” when hydrate completes; show loading until then, then render existing navigation tree.
4. Replace `AuthProvider` and `useAuth()`: in `App.tsx`, remove `AuthProvider`; in `AppNavigator` (or equivalent), read `isAuthenticated` from the store; in `AuthScreen`, call store actions instead of `setAuthenticated`.
5. Remove `src/contexts/AuthContext.tsx` and any unused `@contexts/AuthContext` imports.
6. Smoke-test: fresh install → log in → kill app → reopen and confirm user remains on Channels; logout and confirm persistence is cleared and route goes to Auth.

No server or backend rollout; rollback is reverting the commit and restoring `AuthContext` if needed.

## Open Questions

- None for this change. Keychain/secure storage for tokens can be decided when adding real auth/refresh.
