## Context

The Channel Info screen introduces a new channel-detail presentation with two tabs and separate list datasets. The UI must match the provided Figma layouts for default view and second-tab view. For this iteration, implementation uses local mock data that is typed with existing API model types, without performing real network requests.

This screen sits in the channel detail flow and uses:
- `ChannelItem` for the top header block.
- `ChannelAccountItem[]` for tab `Участники`.
- `ChannelPlaceItem[]` for tab `Локации`.

The workspace requires the Screen-Controller pattern for screens, so tab state and data wiring must be isolated in a dedicated controller hook.

## Goals / Non-Goals

**Goals:**
- Deliver a Channel Info screen with exact tab labels `Участники` and `Локации`.
- Support animated default tab transitions and tab switching.
- Render each tab as a scrollable list.
- Keep data contracts aligned to existing API item types to avoid future refactors at integration time.
- Keep screen component presentational and move logic to `useChannelInfoController`.

**Non-Goals:**
- Pagination or infinite loading for either tab.
- Editing/mutation flows for accounts or places.
- Additional tabs, filtering, or search inside tabs.
- Real API requests for accounts/places in this iteration.
- Loading indicators and error-state UI in this iteration.

## Decisions

### 1) Screen structure follows Screen-Controller pattern
- **Decision:** Implement `ChannelInfoScreen` as presentational UI and create `useChannelInfoController` in the same screen folder.
- **Rationale:** Keeps navigation/data state and side effects separate from layout; matches workspace rule for screens.
- **Alternatives considered:**
  - Keep state in screen component: rejected due to rule violation and lower maintainability.
  - Split each tab into separate screen routes: rejected because design expects one screen with fast in-place switching.

### 2) Single controller owns tab state and tab datasets
- **Decision:** Controller exposes active tab state (`participants` | `locations`), switching handler, and list data for both tabs.
- **Rationale:** Centralized state avoids divergent tab behavior and makes animation and integration deterministic.
- **Alternatives considered:**
  - Independent hooks per tab: rejected because shared header context and cross-tab UX become harder to coordinate.

### 3) Keep type-safe API alignment with local mocks
- **Decision:** Use local mock datasets typed as `ChannelItem`, `ChannelAccountItem[]`, and `ChannelPlaceItem[]` as the single data source for this phase.
- **Rationale:** Preserves data-shape alignment for future integration while allowing fast UI implementation before backend wiring.
- **Alternatives considered:**
  - Call real APIs now: rejected to keep this iteration focused on visual matching and tab behavior.
  - Introduce separate UI-only models now: rejected because it adds mapping overhead without current functional need.

### 4) Tab UI implemented with Material Top Tabs
- **Decision:** Use `@react-navigation/material-top-tabs` (and its native tab view peer) for the Channel Info tab bar and animated tab content. Each tab screen renders its own scrollable list.
- **Rationale:** Provides built-in animated transitions, swipe gestures, and consistent integration with the existing React Navigation stack.
- **Alternatives considered:**
  - Custom tab component: rejected to avoid reimplementing animation and gesture behavior.
  - Static non-animated toggle: rejected because animation is explicitly required.
  - Shared single list with conditional rows: rejected because item shapes differ across tabs.

### 5) Omit loading and error states in this iteration
- **Decision:** The first implementation renders static typed mock content only and does not include dedicated loading or error-state views.
- **Rationale:** Keeps delivery focused on structure, tab interactions, and design fidelity.
- **Alternatives considered:**
  - Add loading/error states now: deferred to follow-up changes together with real API integration.

## Risks / Trade-offs

- **[Risk]** Mock data may diverge from real backend responses later.  
  **Mitigation:** Keep mocks strictly typed with API item types and centralize mock fixtures for quick replacement with real sources.

- **[Risk]** Animated switching with large lists can feel janky on lower-end devices.  
  **Mitigation:** Use efficient list primitives and memoized row components where needed during implementation.

- **[Risk]** Ambiguity around per-tab scroll state preservation when switching tabs.  
  **Mitigation:** Default to preserving list state in mounted tab content; confirm expected behavior during QA.

- **[Trade-off]** No pagination simplifies first release but can increase scroll cost for large mock lists.  
  **Mitigation:** Track pagination/virtualization follow-up once real data volume is known.

## Migration Plan

1. Add dependency: `@react-navigation/material-top-tabs` and its native peer (e.g. `react-native-pager-view` per library docs).
2. Add new screen and controller files under `src/screens/` with route registration in navigation.
3. Add typed local mock fixtures for `ChannelItem`, `ChannelAccountItem[]`, and `ChannelPlaceItem[]`.
4. Wire controller to consume typed mocks, expose tab state/actions, and feed presentational UI.
5. Implement Channel Info with Material Top Tabs: header section from `ChannelItem` and two tab screens with scrollable lists.
6. Verify tab labels, default tab behavior, and animation against Figma.
7. Rollback strategy: remove new route and screen registration if regressions are found; existing channel flows remain unchanged.

## Open Questions

- Should each tab preserve its previous scroll position after switching back, or reset to top?
- Which mock dataset size should be used to validate scrolling and visual density in each tab?
