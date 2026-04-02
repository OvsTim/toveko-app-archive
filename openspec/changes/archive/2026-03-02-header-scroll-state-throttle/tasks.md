## 1. Shared hysteresis helper

- [x] 1.1 Add `scrollExpandCollapseState.ts` in `src/utils/`: pure function (scrollY, isExpanded, { expandThreshold, collapseThreshold }) => boolean per design/spec
- [x] 1.2 Wire Channels list: use helper in scroll listener with expand 20 / collapse 40; keep animation range 0–36 unchanged

## 2. Channel info header

- [x] 2.1 Wire ChannelInfoHeader: use same helper in scroll listener with expand 20 / collapse 95; remove redundant ref and set only when computed state differs

## 3. Time delay (1 s) before commit

- [x] 3.1 Add useDelayedScrollExpandCollapse hook (thresholds + commitDelayMs 1000); commit state only after delay, cancel if user scrolls back
- [x] 3.2 Switch Channels and ChannelInfo to use hook with 1 s delay
