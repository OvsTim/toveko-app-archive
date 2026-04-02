## 1. Dependencies and setup

- [x] 1.1 Add mobx, mobx-react-lite, mobx-persist-store, and @react-native-async-storage/async-storage to package.json and install
- [x] 1.2 Add @stores (or equivalent) path alias in tsconfig.json if not present; ensure babel-plugin-module-resolver includes it for Metro

## 2. Store implementation

- [x] 2.1 Create src/stores/ with auth store class: observable fields isAuthenticated, accessToken, firebaseToken; makeAutoObservable in constructor
- [x] 2.2 Add store actions: setAuthenticated(value), setTokens({ accessToken?, firebaseToken? }), logout() (clear auth and tokens)
- [x] 2.3 Configure makePersistable for the store with AsyncStorage, persisting isAuthenticated and token fields; export singleton store instance and create src/stores/index.ts

## 3. Rehydration at app root

- [x] 3.1 Add rehydration-ready state (e.g. in store or App component); trigger hydrateStore (or equivalent) on app load and set ready when resolved
- [x] 3.2 In App.tsx, render a minimal loading UI until rehydration is ready, then render NavigationContainer and navigation tree so auth gate uses hydrated store

## 4. Migrate from AuthContext to store

- [x] 4.1 Update App.tsx: remove AuthProvider; ensure AppNavigator (or auth gate) reads isAuthenticated from the MobX store (observer or store reference)
- [x] 4.2 Update AuthScreen: replace useAuth() with store; call store.setAuthenticated(true) (and setTokens if needed) on login success
- [x] 4.3 Search for any other useAuth() or AuthContext usage and switch to the store

## 5. Cleanup and verification

- [x] 5.1 Remove src/contexts/AuthContext.tsx and delete the file
- [ ] 5.2 Verify: cold start unauthenticated shows Auth; login shows Channels; kill app and reopen while authenticated shows Channels; logout clears store and shows Auth
