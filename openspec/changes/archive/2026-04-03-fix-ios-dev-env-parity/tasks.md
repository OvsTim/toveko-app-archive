## 1. iOS archive and `react-native-config`

- [x] 1.1 Confirm how `react-native-config` picks `ENVFILE` during **Archive** (bundle shell script / build phases) and document the actual hook in `ios/` for this repo.
- [x] 1.2 Implement `ENVFILE=.env.dev` for **TowecoDEV** archive builds (scheme Archive env, user-defined build setting, or bundle-phase `export` keyed off `CONFIGURATION`) so behavior matches Run.
- [x] 1.3 Implement `ENVFILE=.env.prod` for **Toweco** Release archive builds so production TestFlight/App Store binaries match `.env.prod`.
- [x] 1.4 Sanity-check **CLI**: `npm run ios:dev` still sets scheme + `ENVFILE` consistently with 1.2; adjust scripts or docs only if a gap appears.

## 2. Env files and typings

- [x] 2.1 Add optional non-secret `APP_ENV` (or agreed key) to `.env.dev` and `.env.prod` if gating/labels are used as in `design.md`.
- [x] 2.2 Extend `src/types/react-native-config.d.ts` for any new keys shown in the diagnostic (`APP_ENV` or equivalent).

## 3. Runtime env diagnostic (console)

- [x] 3.1 Add a startup path that reads `Config.API_URL` and optional `APP_ENV`, then logs once via `console.log`.
- [x] 3.2 Apply gating (e.g. only when `APP_ENV === 'development'` or when `API_URL` host is the dev host) so PROD stays quiet.
- [x] 3.3 Ensure the message never includes secret `Config` keys.

## 4. Verification

- [x] 4.1 Verify **Xcode Run**: `TowecoDEV` → diagnostic log and dev API; `Toweco` → prod (no log when `APP_ENV=production`).
- [x] 4.2 Verify **Archive + TestFlight**: DEV archive resolves dev `API_URL`; PROD archive resolves prod.
- [x] 4.3 Run unit tests / lint if any mocks for `react-native-config` need updating for new keys.
