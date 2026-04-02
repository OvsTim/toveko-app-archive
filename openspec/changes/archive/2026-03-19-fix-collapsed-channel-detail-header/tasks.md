## 1. Header Style Updates

- [x] 1.1 Locate Channel Detail collapsed header title rendering/configuration in `tovecoApp/src/` and confirm where compact-state typography is applied.
- [x] 1.2 Update collapsed header title font-size mapping to `Semantic/Heading/Section/font-size`.
- [x] 1.3 Apply explicit collapsed title height of `24` in the same rendering path (header text or title container) to prevent clipping.

## 2. Platform Validation

- [ ] 2.1 Verify collapsed header visual behavior on iOS (font size token applied and no clipping at height `24`).
- [ ] 2.2 Verify collapsed header visual behavior on Android (font size token applied and no clipping at height `24`).

## 3. Quality Checks

- [x] 3.1 Run lint/type checks for touched files and resolve any issues introduced by the header style change.
- [x] 3.2 Add or update screen-level tests/snapshots only if the project already has coverage for Channel Detail header rendering.
