# Design: Channel Info header scroll animation

## Context

Channel Info screen today: custom `ChannelInfoHeader` (back, 100px avatar, channel name, "N участников") sits above `Tab.Navigator`. Each tab (`ParticipantsTabScreen`, `PlacesTabScreen`) renders a `FlatList`. The header is static; list scroll does not affect it. Figma defines three states (parsed in `figma-parsed.md`): **default** (9812-3681) — back, 100px avatar, Heading/Page 20px, Body/Primary 14px; **expanded** (9985-3698) — 320px-tall header, large 320×320 avatar background, compact overlay row (back + Heading/Section 16px + subtitle); **collapsed** (9860-130552) — compact bar: back 32px, row padding 0 16px 0 8px, channel name Heading/Section 16px, subtitle Body/Secondary 13px, 36×36 avatar opacity 0. We need scroll of the **active** tab’s list to drive header expand/collapse with smooth animation (Telegram-style).

## Goals / Non-Goals

**Goals:**

- Header has two visual states: **expanded** (current layout) and **collapsed** (compact bar: back + channel name, optional small avatar).
- Scroll of the **active** tab’s list is the single source of truth for header state.
- Scrolling **up** (content moving up / user pulling list down) → collapse; scrolling **down** (user scrolling list down) or at top → expand (or stay expanded).
- Animated transition between states (duration/easing TBD in spec).
- No change to tab bar or tab content data; only header and scroll wiring.

**Non-Goals:**

- Applying this pattern to Channels or Profile screens.
- Changing tab bar UI or adding/removing tabs.
- Parallax or continuous “rubber-band” header height (we use two discrete states with animation).
- **V1:** Figma 9985 (320px header with 320×320 avatar background); implement in follow-up if needed.

## Investigation: Telegram-style scroll-driven header

**Behavior summary:** In Telegram, the profile/group header is large when at top; when you scroll the content list **up** (reading down the page), the header shrinks to a compact title bar. Scrolling back to top expands it again. So:

- **Scroll direction** matters: “scroll up” (content going up, `contentOffset.y` increasing) → collapse; “scroll down” or at top → expand.
- **Thresholds** avoid flicker: e.g. collapse only after scrolling up past N px, expand when within N px of top or when scrolling down past a threshold. Often a small hysteresis (different thresholds for expand vs collapse).
- **Velocity** (optional): some implementations collapse as soon as the user flicks upward, even before a large offset; we can start with offset-only and add velocity later.

**Scroll source in our stack:** Header lives above the tab navigator; list is inside the **active** tab’s component. So we need one of:

1. **Context:** A small React context that holds `scrollOffsetY` (and optionally `scrollDirection`). Each tab’s `FlatList` reports `onScroll` (and optionally `onScrollEndDrag` / `onMomentumScrollEnd`) and updates context. Header subscribes and derives expanded/collapsed.
2. **Ref + callback:** Parent (e.g. `ChannelInfoTabs`) holds a ref or callback; tab screens get a prop like `onScrollReport(offsetY, direction)` and call it from `FlatList.onScroll`. Parent passes derived state to header.
3. **Shared Animated.Value:** Use a single `Animated.Value` for scroll offset; pass it into tab content and drive header height/opacity from it. Requires `FlatList`’s `onScroll` to update the value (e.g. via `Animated.event`) and header to use `interpolate`. Keeps animation on UI thread if we use `useNativeDriver: true` for transforms/opacity (actual height might need `useNativeDriver: false` or Reanimated).

**Current codebase:** `ChannelsScreen` already uses scroll (offset) to show/hide the search row via `onScroll` and `setShowSearchInHeader`; no shared scroll value with children. So we have precedent for “parent listens to scroll and changes header” but the scrollable is direct child there. Here the scrollable is inside a tab, so we need an explicit way to bubble scroll (context or callback).

## Decisions

### 1) Scroll reporting: context for “scroll state” consumed by header

- **Decision:** Introduce a small context (e.g. `ChannelInfoScrollContext`) that holds: current `scrollOffsetY` and optionally `scrollDirection` (`'up' | 'down' | null`). Tab screens (or a wrapper around their list) call a setter on each scroll event. Header (or a wrapper that renders the header) reads this and derives expanded/collapsed.
- **Rationale:** Keeps tab screens and header decoupled from each other’s types; easy to add more consumers (e.g. future parallax) later. Fits existing Screen-Controller pattern if the controller or a dedicated hook owns the context value and threshold logic.
- **Alternatives:** Ref + callback from parent: works but couples parent to “report scroll” API. Shared Animated.Value: good for fully fluid animation; we can switch to it if we want continuous interpolation instead of two states.

### 2) Two discrete states with threshold + direction

- **Decision:** Use two states, **expanded** and **collapsed**. Transition to collapsed when user has scrolled **up** (offset increased) past a threshold (e.g. 60–80 px from top). Transition to expanded when offset is near top (e.g. &lt; 20 px) or when user scrolls **down** past a small threshold. Use hysteresis (e.g. collapse at 80 px up, expand at 20 px from top) to avoid rapid toggling at the boundary.
- **Rationale:** Matches Figma (default / scrolled down / collapsed) and Telegram-style behavior. Discrete states simplify layout and a11y. Exact px values to be set in spec and tuned in QA.
- **Alternatives:** Continuous height interpolation: more complex and not required by current Figma. Velocity-only collapse: can be added later for snappier feel.

### 3) Animation: React Native `Animated` for expand/collapse

- **Decision:** Use React Native’s `Animated` API for the header transition (height or maxHeight, opacity of avatar/subtitle, position of title). Drive animation from a boolean `isCollapsed` derived from scroll context; run `Animated.timing` when `isCollapsed` changes. Prefer `useNativeDriver: true` where possible (opacity, transform); height may require `useNativeDriver: false` unless we simulate with transform/scale.
- **Rationale:** No new dependency; consistent with existing `ChannelsHeader` animation. If we hit performance or layout limits, we can introduce `react-native-reanimated` in a follow-up.
- **Alternatives:** Reanimated from the start: better for 60fps and native-driven layout; deferred to avoid scope creep. CSS-like transitions: not available in RN.

### 4) Collapsed layout: back + channel name + optional 36px avatar (parsed from Figma)

- **Decision:** Collapsed state (Figma 9860-130552, see `figma-parsed.md`): single row, padding 0 16px 0 8px; back 32×32; center block with channel name (Heading/Section 16px, Inter 500, #1C1B20) and subtitle (Body/Secondary 13px, #8E8E93), gap -3px; optional 36×36 avatar on the right (Figma uses opacity 0 for balance). No large avatar, no 320px background. Reuse existing header styles where possible; add collapsed-specific styles.
- **Rationale:** Parsed from Figma MCP; layout and tokens are documented in `figma-parsed.md`. Minimal new structure keeps implementation and regression surface small.
- **Alternatives:** Back + title only: acceptable; Figma keeps a 36px invisible placeholder. Full redesign of header: out of scope.

### 5) Only the active tab’s list drives header state

- **Decision:** When user switches tabs, the header state is determined by the **currently visible** tab’s list scroll position. On tab switch, we use the new tab’s last known scroll offset (or 0 if not yet scrolled); we do not “remember” per-tab header state across switches (optional enhancement later).
- **Rationale:** Simple mental model: “header follows the list you’re looking at.” Avoids conflicting scroll sources. Per-tab memory can be added later if we store last offset per tab in context.
- **Alternatives:** Remember expanded/collapsed per tab: nicer UX but more state; we can add in a follow-up.

## Risks / Trade-offs

- **Risk:** Scroll events from `FlatList` can be high frequency; updating context on every event may cause extra re-renders.  
  **Mitigation:** Throttle scroll updates (e.g. 16ms or use `scrollEventThrottle={16}`) and derive expanded/collapsed in a single place; consider storing only `scrollOffsetY` and computing direction in the consumer with a ref to previous value to avoid unnecessary state updates.

- **Risk:** Material Top Tabs may not expose “which tab is active” or “scroll position of tab N” out of the box.  
  **Mitigation:** Each tab screen is a component we control; we pass scroll callback or context setter into it. We know active tab from the navigator’s state (or from the fact that only the visible tab’s content is mounted, so only one list reports scroll). If both tabs stay mounted, we only use scroll from the focused tab (navigator state / `useIsFocused` or similar).

- **Trade-off:** Using `Animated` with height and `useNativeDriver: false` can sometimes drop frames on low-end devices.  
  **Mitigation:** Prefer animating opacity and transform (e.g. translateY) for the “hidden” part of the header so we can use native driver; keep height change minimal or use maxHeight + overflow hidden. Tune in QA; consider Reanimated if needed.

## Migration Plan

1. Add scroll context (or equivalent) and threshold/direction logic in Channel Info screen folder; no changes to navigation or other screens.
2. Implement collapsed layout in `ChannelInfoHeader` (new layout branch + styles), driven by a prop or context value `isCollapsed`.
3. Wire tab lists to report scroll (offset + direction) into the context; ensure only the active tab’s scroll is used.
4. Add `Animated.timing` (or equivalent) when `isCollapsed` changes; verify on iOS and Android.
5. Align with Figma 9860-130552 for collapsed bar (back, title, optional small avatar); adjust thresholds in spec after QA.

## Open Questions

- **Expanded (9985):** Figma uses 320px header with 320×320 avatar; decide if we implement that or only default + collapsed first.
- **Thresholds:** Final px values for “collapse after scrolling up N px” and “expand when within M px of top” to be fixed in spec and tuned on device.
- **PlacesTabScreen:** Confirm it uses a scrollable list (e.g. FlatList); if not, scroll reporting applies only to Участники until Локации has a list.
