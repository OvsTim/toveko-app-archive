## 1. Dependencies and screen scaffolding

- [x] 1.1 Add `@react-navigation/material-top-tabs` and its native peer (e.g. `react-native-pager-view`) per library docs.
- [x] 1.2 Create `ChannelInfoScreen` and `useChannelInfoController` in the screen feature folder following the Screen-Controller pattern.
- [x] 1.3 Register the new Channel Info route in navigation; use Material Top Tabs for the two tabs and wire required params (channel identifier/context for mock selection).

## 2. Typed mock data foundation

- [x] 2.1 Create local mock fixtures typed as `ChannelItem`, `ChannelAccountItem[]`, and `ChannelPlaceItem[]`.
- [x] 2.2 Expose typed mock datasets from the controller as the only data source for this iteration (no accounts/places API requests).

## 3. Header and tab UI

- [x] 3.1 Implement top header section using `ChannelItem` fields and match default Figma layout.
- [x] 3.2 Implement tab bar with Material Top Tabs: exact labels `Участники` and `Локации`, with `Участники` as default tab.
- [x] 3.3 Confirm default animated tab switching (and optional swipe) work via material-top-tabs.

## 4. Tab content lists

- [x] 4.1 Implement `Участники` tab as a scrollable list rendering `ChannelAccountItem`-based rows.
- [x] 4.2 Implement `Локации` tab as a scrollable list rendering `ChannelPlaceItem`-based rows.
- [x] 4.3 Confirm both tab contents are independently scrollable and visually match provided designs.

## 5. Scope enforcement and verification

- [x] 5.1 Verify no loading indicators or error-state UI is present in this iteration.
- [x] 5.2 Verify no pagination logic is implemented for either tab list.
- [x] 5.3 Run lint/tests for touched files and fix issues introduced by the implementation.
