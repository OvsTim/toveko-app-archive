# Proposal: Channels search header reappear on scroll to top

## Why

On the Channels screen, the search header correctly collapses when the user scrolls the channel list down, but it does not become visible again when the user scrolls back to the top. The header stays hidden, which blocks access to search and degrades UX. The fix is needed so that scrolling to top reliably restores the search header.

## What Changes

- Fix scroll handling so that when the list is scrolled back to the top (contentOffset.y at or near 0), the header expansion state is set to expanded and the search row is shown again.
- When the search row collapses on scroll, the header background height SHALL shrink with it (no empty space left where the search bar was).
- Preserve existing behavior: header still collapses when scrolling down; no change to collapse thresholds or animation timing unless required for the fix.
- No new UI or features; behavior-only bug fix.

## Capabilities

### New Capabilities

- `channels-search-header-scroll`: The Channels screen header (title + search row) collapses on scroll down and expands again when the list is scrolled back to the top; the search row must be visible when the list is at the top. When collapsed, the header height (background) shrinks so no empty space remains.

### Modified Capabilities

- None.

## Impact

- **Code**: `src/screens/Channels/ChannelsScreen.tsx` (scroll handler and/or refs used for at-top detection). ChannelsHeader must animate its height when the search row collapses so the background shrinks; and possibly `src/hooks/useDelayedScrollExpandCollapse.ts` if the delayed expand/collapse logic is involved. `ChannelsHeader` already receives `headerProgress` and animates the search row from it; the fix is to ensure the value passed reflects “at top” correctly when the user scrolls back up.
- **APIs / dependencies**: None.
- **Systems**: Channels screen only.
