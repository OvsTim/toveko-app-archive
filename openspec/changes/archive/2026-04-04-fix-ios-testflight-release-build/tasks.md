## 1. Bundle phase script

- [x] 1.1 In `ios/Toweco.xcodeproj/project.pbxproj`, update the “Bundle React Native code and images” shell script so `TowecoDEV` → `Debug` is applied **only** when the build is **not** an Xcode Archive (use `ArchiveIntermediates` in `CONFIGURATION_BUILD_DIR` and/or `TARGET_BUILD_DIR` per `design.md`).
- [x] 1.2 Confirm the `Toweco` (Release) path is unchanged.

## 2. Verification (local)

- [x] 2.1 **TowecoDEV:** Xcode → Archive with `TowecoDEV`; in the build log for the bundle phase, confirm the React Native bundle runs the **non-Debug** path (no `--dev true` / `DEV=true` for the bundle invocation).
- [x] 2.2 **Toweco:** Archive with `Toweco`; confirm the same release-style bundle behavior (regression check).
- [x] 2.3 Install TestFlight builds (or install the `.ipa` / run archived build on device) and confirm debugger-oriented warnings tied to debug JS are gone, while `API_URL` still matches `.env.dev` / `.env.prod` as before.

## 3. OpenSpec

- [x] 3.1 Before archiving this change, run the repo’s OpenSpec verify workflow (`openspec-verify-change` skill / CLI) if available.
