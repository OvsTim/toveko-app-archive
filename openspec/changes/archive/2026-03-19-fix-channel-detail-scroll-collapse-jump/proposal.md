## Why

The channel detail flow currently shows a visible jump between expanded and collapsed header states during smooth scrolling, which makes the UI feel unstable. This should be fixed now because the issue is user-facing in a high-traffic navigation path and undermines perceived quality.

## What Changes

- Investigate scroll signal behavior in the channel detail flow (specifically the channel info header collapse transition) to identify why smooth scroll input causes abrupt state flips.
- Add a stable scroll-state handling capability that filters spurious backward deltas before driving the expanded/collapsed transition.
- Align channel info scroll handling with the already stabilized pattern used in the channels list so collapse behavior is consistent across screens.
- Add targeted tests for the scroll stabilization logic to prevent regressions.

## Capabilities

### New Capabilities
- `channel-info-header-scroll-stability`: Define deterministic rules for scroll-driven header collapse/expand behavior in channel detail flow so smooth scrolling does not produce visual jumping.

### Modified Capabilities
- None.

## Impact

- Affected code: `src/screens/ChannelInfo/scroll/useChannelInfoListScroll.ts`, related header behavior in `src/screens/ChannelInfo/header/ChannelInfoHeader.tsx`, and shared/adjacent scroll logic tests.
- APIs: no external API changes.
- Dependencies: no new runtime dependencies expected.
