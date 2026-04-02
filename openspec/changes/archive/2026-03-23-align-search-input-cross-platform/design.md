## Context

Channels search mode currently looks different on iOS and Android due to platform-specific defaults in text input rendering (line height, font padding, vertical alignment, and container sizing behavior). The mismatch is visible in the header and creates a quality gap in a high-frequency flow. This change is limited to presentation alignment for the existing search input in `src/screens/Channels/`, with no intended behavior changes.

## Goals / Non-Goals

**Goals:**
- Define and apply a single visual contract for the channels search input across iOS and Android.
- Align input container, icon, text baseline, and cancel control positioning so both platforms look equivalent.
- Keep existing search state transitions and interaction behavior unchanged.
- Make alignment robust against small platform rendering differences by using explicit style values instead of defaults.

**Non-Goals:**
- Redesigning channels header behavior or search interaction logic.
- Introducing new platform-specific components or third-party UI dependencies.
- Refactoring unrelated header/controller responsibilities.

## Decisions

1. **Use one shared style baseline for both platforms**
   - Create explicit sizing and alignment rules (height, padding, border radius, icon spacing, text vertical positioning) in the existing channels header styles.
   - Rationale: a shared baseline removes accidental drift and keeps future changes predictable.
   - Alternative considered: separate iOS/Android style branches. Rejected because it increases maintenance and can reintroduce divergence.

2. **Normalize text input vertical rendering explicitly**
   - Apply input-specific style normalization for each platform only where React Native defaults differ (for example, Android font padding behavior).
   - Rationale: platform defaults are the root cause of text/icon misalignment; explicit normalization gives consistent output.
   - Alternative considered: rely on container centering only. Rejected because baseline and text box metrics still differ by platform.

3. **Keep behavior and controller flow unchanged**
   - Limit changes to visual/layout definitions in the channels header and related presentational wiring.
   - Rationale: scope control minimizes regression risk and keeps the change focused on parity.
   - Alternative considered: broader search-state refactor. Rejected as unrelated to this requirement and would increase QA surface.

4. **Validate with platform comparison checks**
   - Confirm parity via iOS and Android screenshots/simulator runs in the same UI state.
   - Rationale: the requirement is visual equivalence, so cross-platform verification is required to complete the change.

## Risks / Trade-offs

- **[Risk] Tight explicit dimensions may not adapt well to future typography updates** -> **Mitigation:** keep dimensions tied to existing design tokens/scale constants where available and isolate values in one style module.
- **[Risk] Fixing vertical alignment on one platform can shift spacing on the other** -> **Mitigation:** verify both platforms together for each style adjustment and avoid one-sided tweaks.
- **[Risk] Small device or font-scale differences could still expose edge cases** -> **Mitigation:** run checks on at least one small Android profile and one iOS profile with default font scale.

## Migration Plan

1. Update channels header/search input styles and any related presentational wiring.
2. Validate UI parity on Android and iOS in search mode.
3. If regressions appear, roll back to prior style values for the changed search input block only (no data/state migration required).

## Open Questions

- Should parity target exact pixel match with current iOS behavior, or design-token equivalence with acceptable +/-1 px variance?
- Do we need a snapshot/UI regression test for this header state now, or is manual platform verification sufficient for this change?
