## 1. Boundary Trigger + Animation

- [ ] 1.1 Add constants for the `scrollTop == 0` boundary trigger and the short boundary sequence duration/easing (keep consistent with existing expand/collapse animation expectations).
- [x] 1.1 Add constants for the `scrollTop == 0` boundary trigger and the short boundary sequence duration/easing (keep consistent with existing expand/collapse animation expectations).
- [x] 1.2 Implement top-boundary transition detection (e.g. `scrollY transitions from > 0 to == 0`) as a small pure helper with unit tests.
- [x] 1.3 Update `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts` to detect the boundary transition and run a short `Animated.timing` sequence on `scrollY`: collapse-region value -> `0`, so visuals perform collapse -> expand.
- [x] 1.4 Add guards so the boundary animation:
  - [x] 1.4.1 triggers only once per boundary hit (no replay while already at top)
  - [x] 1.4.2 cancels cleanly if the user scrolls away during the sequence

## 2. Pointer Routing / Discrete State Alignment

- [x] 2.1 Extend `src/hooks/useDelayedScrollExpandCollapse.ts` with an optional “immediate” mode used when `scrollY` is at/below the top boundary, so `expandedActive` flips without waiting the full `commitDelayMs`.
- [x] 2.2 Update `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx` to pass the new immediate-mode condition for the top boundary (so `pointerEvents` match the expanded end state).
- [x] 2.3 Add/adjust unit tests for the immediate-mode behavior (or, if hook tests are too heavy, test the pure immediate-decision helper).
- [x] 2.4 Manual verification checklist on Android + iOS: initial open expanded, smooth collapse on scroll down, and collapse->expand smooth animation with expanded end state when reaching `scrollTop == 0`.

