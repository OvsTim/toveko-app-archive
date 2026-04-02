## 1. Scroll context and wiring

- [x] 1.1 Add ChannelInfoScrollContext (or equivalent) providing scrollOffsetY and scrollDirection; provider in ChannelInfoTabs (or screen) so header and tab content share it (design: context for scroll state)
- [x] 1.2 Expose a setter (e.g. reportScroll(offsetY, direction)) from context; consumers use it to update on scroll
- [x] 1.3 In ParticipantsTabScreen, wire FlatList onScroll (with scrollEventThrottle) to call reportScroll with contentOffset.y and derived direction; ensure only the mounted/active tab’s scroll is used (design: only active tab drives header)
- [x] 1.4 In PlacesTabScreen, if it uses a scrollable list, wire its onScroll to the same reportScroll; otherwise document that only Участники drives header until Локации has a list (spec: scroll reporting from tab lists)

## 2. Threshold logic and expanded/collapsed state

- [x] 2.1 Implement threshold logic: collapse when scroll up past COLLAPSE_THRESHOLD_PX (e.g. 80), expand when offset < EXPAND_THRESHOLD_PX (e.g. 20) or scroll direction down past small threshold; hysteresis to avoid flicker (design: two discrete states with threshold + direction)
- [x] 2.2 Derive isCollapsed (boolean) from scroll state in a single place (e.g. hook or context value) and expose to header; on tab switch use active tab’s scroll (or 0) (spec: only active tab drives header)
- [x] 2.3 Ensure inactive tab’s scroll does not update header state (e.g. only call reportScroll when tab is focused, or store last offset per tab and use focused tab’s value) (spec: inactive tab scroll ignored)

## 3. Collapsed layout and header UI

- [x] 3.1 Add collapsed layout to ChannelInfoHeader: single row with back button, channel name, optional small avatar (32px) per Figma 9860-130552; no large avatar or participant count in collapsed state (spec: collapsed layout content)
- [x] 3.2 Add prop or context consumption in ChannelInfoHeader for isCollapsed; render expanded vs collapsed branch; keep back button behavior unchanged (spec: back and navigation unchanged)
- [x] 3.3 Add styles for collapsed bar in ChannelInfoHeader.styles.ts per figma-parsed.md: row padding 0 16px 0 8px, Heading/Section 16px #1C1B20, Body/Secondary 13px #8E8E93, optional 36×36 avatar

## 4. Animation

- [x] 4.1 When isCollapsed changes, run Animated.timing to transition header (height/maxHeight, opacity of avatar/subtitle, title position); duration ~200–250 ms, ease-out (spec: animated transition between states)
- [x] 4.2 Prefer useNativeDriver: true for opacity/transform where possible; document if height animation requires useNativeDriver: false (design: React Native Animated)
- [ ] 4.3 Verify expand and collapse both animate smoothly on iOS and Android (spec: collapse/expand animated)

## 5. Integration and tuning

- [x] 5.1 Connect header to scroll-derived isCollapsed (from context or props passed from parent that reads context); verify at top = expanded, scroll up past threshold = collapsed, scroll back to top = expanded
- [x] 5.2 Tune COLLAPSE_THRESHOLD_PX and EXPAND_THRESHOLD_PX on device if needed; document final values in spec or code comment
- [ ] 5.3 Verify collapsed bar matches figma-parsed.md (node 9860-130552); expand to 9985-style (320px avatar) in follow-up if needed
