## Context

The iOS “Bundle React Native code and images” phase in `Toweco.xcodeproj` always re-exports `CONFIGURATION=Debug` when Xcode’s real configuration is `TowecoDEV`, so `react-native-xcode.sh` takes its `*Debug*` branch. That branch sets `DEV=true`, which drives `react-native bundle --dev true`, Hermes `-Og`, and other development-oriented behavior. The same phase runs for **Archive**, so TestFlight IPAs built with `TowecoDEV` shipped a **debug** JS pipeline even when `.env.dev` was correct—matching debugger-related warnings in production-like installs.

The production `Toweco` scheme already uses **Release** for **Archive**, so `CONFIGURATION` is `Release` and the RN script already uses `DEV=false` there. This change still documents both schemes in spec so TestFlight expectations stay explicit and we avoid regressions.

Constraints: do **not** change which `.env` files are selected (`ENVFILE` / archive env parity stays as implemented). Builds are **local** Xcode Archive → upload to TestFlight.

## Goals / Non-Goals

**Goals:**

- For **Archive** builds (Organizer / local `xcodebuild archive`) with **TowecoDEV** or **Toweco**, the bundle step SHALL produce **release** JS (same semantics as `DEV=false` in `react-native-xcode.sh`: `--dev false`, Hermes `-O` when Hermes is on).
- For **non-archive** **TowecoDEV** runs (Xcode Run, `npm run ios:dev`, device + Metro), keep remapping so the RN script sees a `*Debug*` configuration and Metro / dev bundling behavior stays as today.

**Non-goals:**

- Changing `.env.dev` / `.env.prod` wiring or `ENVFILE` for Run vs Archive.
- CI/CD pipelines (out of scope for this design; local archive only).
- Android variants.

## Decisions

**1. Detect Archive inside the bundle phase shell wrapper**

- **Choice:** Only remap `TowecoDEV` → `Debug` when the build is **not** an Xcode archive. Treat presence of `ArchiveIntermediates` in `CONFIGURATION_BUILD_DIR` (or `TARGET_BUILD_DIR` as a fallback) as the archive signal—this is stable for Organizer archives and for `xcodebuild archive` from a terminal on the same machine.
- **Rationale:** `react-native-xcode.sh` keys off `CONFIGURATION` matching `*Debug*` for the dev path. We must stop lying about configuration during archives while preserving the lie for iterative development.
- **Alternatives considered:**
  - **User-defined build setting toggled per scheme action:** Xcode does not expose a clean per-action env for the same configuration; easy to drift.
  - **`ACTION=install` only:** Historically inconsistent across Xcode versions for script phases; path-based detection matches archive output layout directly.

**2. No change to the `Toweco` (prod) bundle wrapper for this fix**

- **Choice:** Prod archives already pass `CONFIGURATION=Release`; leave the wrapper logic as-is aside from the conditional `TowecoDEV` block.
- **Rationale:** Avoid scope creep; spec still states prod archives must remain release bundles.

**3. Verification**

- **Choice:** After implementation, archive both schemes locally and confirm in the Xcode build log for “Bundle React Native code and images” that the RN bundle runs without the Debug-only branch for `TowecoDEV` archive (e.g. no `DEV=true` / `--dev true` in the logged `bundle` invocation). Sanity-check on device: no dev-menu / debugger-warning behavior tied to dev bundles.

## Risks / Trade-offs

- **[Risk] False negative:** Archive path might not always contain `ArchiveIntermediates` in edge tooling. → **Mitigation:** If a future workflow breaks, add a second guard (e.g. `ACTION`) documented in `tasks.md`; validate with one local Organizer archive per scheme.
- **[Risk] Profile / other actions:** Non-archive `TowecoDEV` builds keep Debug mapping; if someone distributes a **Profile** build expecting release JS, behavior is unchanged from today. → **Mitigation:** Accept; TestFlight flow here is Archive-only per product intent.

## Migration Plan

1. Land the `project.pbxproj` shell change and verify two local archives (DEV + prod schemes).
2. Upload to TestFlight as today; no server or store migration.

Rollback: revert the conditional in the bundle phase script.

## Open Questions

None for the stated scope (local archive, both schemes, env unchanged).
