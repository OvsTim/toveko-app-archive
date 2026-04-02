## Context

The channels screen header needs to match two approved Figma states: initial (`11189:4797`) and search (`9782:2098`). The current behavior causes inconsistent composition when switching into search and may introduce perceived layout jump if header height changes between states.

The app already follows a screen-controller pattern, so state transitions should stay in the controller while the screen remains presentational. The design must keep existing shell styling (background, horizontal padding, spacing, and shadow) and only swap the header content rows.

## Goals / Non-Goals

**Goals:**
- Provide a single channels header component that supports initial and search modes.
- Keep the header container height stable between modes.
- Use the same search icon source as the search input decoration icon.
- Keep search toggle behavior explicit and deterministic (`onSearchPress` enters search mode, cancel exits).
- Preserve existing channels screen business logic outside header-specific interactions.

**Non-Goals:**
- Rework channel list search backend/filter logic.
- Redesign status bar visuals or global top insets behavior.
- Introduce new design system primitives or icon packs.
- Change unrelated channels actions and navigation flows.

## Decisions

1. **Use one persistent header shell, swap only inner content**
   - **Decision:** Keep one outer header container with fixed min-height and constant paddings/shadow; render either `Title+Profile` row or `Search+Cancel` row inside it.
   - **Rationale:** Prevents height jitter and keeps visual shell identical across states, matching Figma where shell metrics are the same.
   - **Alternative considered:** Two separate header components mounted/unmounted per mode. Rejected because independent wrappers can drift in spacing and height over time.

2. **Drive mode from controller state**
   - **Decision:** Add/keep a single boolean (or enum) search mode state in `useChannelsController` and expose handlers for enter/exit search.
   - **Rationale:** Matches project screen-controller rule and keeps UI deterministic, testable, and isolated from presentation details.
   - **Alternative considered:** Local `useState` in screen component. Rejected due to architecture violation and harder behavior reuse/testing.

3. **Reuse search input icon source for header trigger icon**
   - **Decision:** The initial-state left action icon must map to the same design token/component source used by search input (`Icon / search`, `9781:1442`).
   - **Rationale:** Ensures visual consistency and fulfills explicit design requirement from product/design.
   - **Alternative considered:** Keep existing header icon asset if similar. Rejected because it can diverge subtly in weight/size and breaks requested parity.

4. **Reserve stable vertical space for the content row**
   - **Decision:** Constrain row slot height (or min-height) so `Title+Profile` and `Search+Cancel` both occupy the same vertical budget.
   - **Rationale:** Search row introduces field chrome and cancel text that can otherwise alter hugging behavior.
   - **Alternative considered:** Let both rows auto-size naturally. Rejected due to risk of measurable height delta during transition.

## Risks / Trade-offs

- [Search row typography or input chrome may exceed initial row height on some devices] -> Mitigation: set shared row min-height and verify on iOS/Android with different font scales.
- [Controller changes can affect existing search query reset behavior] -> Mitigation: define explicit enter/exit behavior for query value and cover with controller-level tests.
- [Icon source parity may be implemented with different wrapper sizes] -> Mitigation: enforce shared icon sizing token and compare against Figma node metrics before merge.
- [Existing unrelated dirty changes in channels files] -> Mitigation: scope edits to header/mode logic only and avoid touching unrelated code paths.

## Migration Plan

1. Implement header shell + two inner state rows in channels UI layer.
2. Wire state and handlers through `useChannelsController`.
3. Align icon source and sizing with search input icon source.
4. Run lint/tests and manual visual checks for initial/search transitions on iOS and Android.
5. If regressions appear, rollback by restoring previous header rendering while keeping controller API additions behind unused paths.

## Open Questions

- Should leaving search mode clear the search query immediately or preserve previous input for quick re-entry?
- Should profile/right action remain hidden in search mode in all cases, or do we need breakpoint/feature-flag exceptions?
