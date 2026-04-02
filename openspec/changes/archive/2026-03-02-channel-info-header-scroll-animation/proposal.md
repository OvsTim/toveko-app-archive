# Channel Info header scroll animation

## Why

Users expect a familiar, space-efficient header on the Channel Info screen: when scrolling down the tab list, the header stays expanded so context is visible; when scrolling up, it collapses to a compact bar (back + channel name) to maximize list space—similar to Telegram’s profile/group header. Doing this as a dedicated change keeps the behavior well-defined and testable without overloading the existing Channel Info work.

## What Changes

- **Scroll-driven header states on Channel Info:** Header appearance is driven by the scroll position of the active tab’s list (Участники or Локации).
  - **Default / at top:** Full header (Figma node 9812-3681): back, large avatar, channel name, participant count.
  - **Scrolled down (user scrolls list down):** Header remains expanded (Figma 9985-3698).
  - **Scrolled up (user scrolls list up):** Header collapses to a compact bar (Figma 9860-130552): back button + channel name (and optional small avatar), no large avatar or subtitle.
- **Single source of scroll:** Only the currently visible tab’s list drives the header; tab switches use the same rules from the active list’s scroll offset.
- **Animated transitions:** Collapse/expand use smooth animation (e.g. React Native `Animated` or equivalent); duration and easing to be defined in design/spec.
- **Non-goals for this change:** Changing tab bar behavior, adding new tabs, or applying this pattern to other screens (Channels, Profile, etc.).

## Capabilities

### New Capabilities

- `channel-info-header-scroll-animation`: Scroll-dependent header on Channel Info (expand/collapse states, driven by active tab list scroll, with animated transitions). Spec will define thresholds, collapsed layout, and animation parameters.

### Modified Capabilities

- `channel-info-screen`: Header section behavior is extended to support scroll-driven collapse/expand and collapsed layout; existing header content and tab structure remain, with new requirements for scroll input and two visual states.

## Impact

- **Affected code:** `src/screens/ChannelInfo/` (ChannelInfoScreen, ChannelInfoHeader, tab screens that host scrollable lists). Possible shared hook or context for “scroll offset + direction” so header and tabs stay in sync.
- **Dependencies:** No new packages required; use existing React Native `Animated` and scroll events. If we later need native-driven animations, we can consider `react-native-reanimated` in a follow-up.
- **Figma reference:** [Товеко Новое – Copy](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/) — default 9812-3681, expanded (scroll up) 9985-3698, collapsed 9860-130552. Parsed layout and tokens are in `figma-parsed.md` (from Figma MCP).
- **Sync from Figma:** To refresh design tokens, fetch nodes 9812-3681, 9985-3698, 9860-130552 via Framelink MCP (`get_figma_data`, file key `NP6obvW40bwva3WG9baYE9`), then update `figma-parsed.md` and any spec/design references that depend on layout or tokens.
