## 1. Scroll handler fix

- [x] 1.1 In `ChannelsScreen.tsx` `handleScroll`, compute `atTop` from raw `contentOffset.y` instead of clamped `y`, so that when the list is scrolled back to top the header expands (design: use raw for at-top detection only; keep clamped `y` for `scrollYRef` and `handleSearchScrollY`). Add a short comment that at-top uses raw so scroll-to-top always re-expands the header.

## 2. Header height with collapse

- [x] 2.1 In `ChannelsHeader`, animate the search row slot height from `headerProgress`: use `Animated.View` for the slot container with height interpolated from headerProgress (0 → 0, 1 → SEARCH_ROW_SLOT_HEIGHT) and overflow hidden, so the header background shrinks when the search bar collapses (design: animate search row slot height).
