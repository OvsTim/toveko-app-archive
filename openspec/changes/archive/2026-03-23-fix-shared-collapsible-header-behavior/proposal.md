## Why

The `channel info` screen currently freezes header collapse behavior when the list is around 10-15 users, which breaks expected interaction and creates inconsistent UX. We need to remove that freeze now so header behavior is consistent across list sizes and tab navigation on both iOS and Android.

## What Changes

- Remove the 10-15 users freeze condition so header collapse logic always runs.
- Update `channel info` tab behavior so header collapse state is shared between the two tabs while each tab keeps its own independent scroll position.
- Update collapse interaction so the header can collapse even when a tab has only a small number of items (content shorter than viewport), including drag-based scroll gestures.
- Keep existing header visual styles, dimensions, and animation styling unchanged.
- Align behavior across iOS and Android.

## Capabilities

### New Capabilities
- `channel-info-shared-collapsible-header`: Defines shared collapsible header behavior across two tabs in `channel info`, including independent per-tab content scroll state and collapse support for short-content lists.

### Modified Capabilities
- None.

## Impact

- Affected code is expected in the `channel info` screen, tab container wiring, and collapsible header interaction/scroll coordination logic.
- No public API changes are expected.
- No new third-party dependencies are expected.
- Behavior changes apply to both iOS and Android.
