## ADDED Requirements

### Requirement: Dev mock scenarios for ChannelDetailHeader
A `__DEV__`-only fixture module SHALL provide three typed `ChannelDetailController` mock objects — `large-participants`, `simple`, and `reports` — selectable via a single `DEV_SCENARIO` constant. When `DEV_SCENARIO` is non-null, `useChannelDetailController` SHALL return the matching fixture instead of making any API calls.

#### Scenario: Large participants mock renders subtitle correctly
- **WHEN** `DEV_SCENARIO = 'large-participants'` and the screen mounts
- **THEN** `ChannelDetailHeader` displays "100 участников" in the subtitle line without truncation or overflow

#### Scenario: Simple channel mock renders circular avatar
- **WHEN** `DEV_SCENARIO = 'simple'` and the screen mounts
- **THEN** `ChannelDetailHeader` renders `avatarVariant='simple'` with `avatarBorderRadius=undefined` (fully circular)

#### Scenario: Reports channel mock renders circular avatar with multi variant
- **WHEN** `DEV_SCENARIO = 'reports'` and the screen mounts
- **THEN** `ChannelDetailHeader` renders `avatarVariant='multi'` with `avatarBorderRadius=undefined` (fully circular)

#### Scenario: Null scenario restores real controller
- **WHEN** `DEV_SCENARIO = null`
- **THEN** `useChannelDetailController` executes its normal API-driven logic with no mock interference

---

### Requirement: Dev mock scenarios for ChannelInfoHeader scroll animation
A `__DEV__`-only fixture module SHALL provide two typed `ChannelInfoController` mock objects — `two-tabs` and `participants-only` — selectable via a `DEV_SCENARIO` constant. When `DEV_SCENARIO` is non-null, `useChannelInfoController` SHALL return the matching fixture.

#### Scenario: Two-tab mock provides enough data to fully collapse header
- **WHEN** `DEV_SCENARIO = 'two-tabs'` and the screen mounts
- **THEN** the Participants list contains ≥ 20 items and the Places list contains ≥ 10 items, ensuring enough scroll content to drive `scrollY` past `expandedHeaderHeight`

#### Scenario: Participants-only mock uses single-tab layout
- **WHEN** `DEV_SCENARIO = 'participants-only'` and `channelType` in the fixture is `1`
- **THEN** `ChannelInfoScreen` renders `ParticipantsTabScreen` inside `singleTabContainer` (no `Tab.Navigator`)

---

### Requirement: ChannelInfoHeader collapses when scrolling in Participants tab (two-tab layout)
When the `ChannelInfoScreen` renders with two tabs, the `ChannelInfoHeader` SHALL collapse as the user scrolls down the Participants tab list.

#### Scenario: Header collapses on Participants tab scroll
- **WHEN** the user scrolls the Participants `AnimatedFlatList` downward past `expandedHeaderHeight`
- **THEN** `scrollY.value` reaches `expandedHeaderHeight`, the expanded content height interpolates to `0`, and the collapsed title becomes fully opaque

#### Scenario: Header re-expands when switching to Places tab
- **WHEN** the user switches from the Participants tab to the Places tab after the header is collapsed
- **THEN** `setFocusedTabIndex` fires, `scrollY.value` resets to `0`, and the expanded content returns to full height

---

### Requirement: ChannelInfoHeader collapses when scrolling in Places tab (two-tab layout)
When the `ChannelInfoScreen` renders with two tabs, the `ChannelInfoHeader` SHALL collapse independently when the user scrolls the Places tab, regardless of the scroll state of the Participants tab.

#### Scenario: Header collapses on Places tab scroll
- **WHEN** the user is on the Places tab and scrolls the Places `AnimatedFlatList` downward past `expandedHeaderHeight`
- **THEN** `scrollY.value` reaches `expandedHeaderHeight` and the header collapses

#### Scenario: Header re-expands when switching back to Participants tab
- **WHEN** the user switches from the Places tab (header collapsed) to the Participants tab
- **THEN** `scrollY.value` resets to `0` and the header re-expands to full height

---

### Requirement: ChannelInfoHeader collapses when scrolling in participants-only layout
When `channelType` is not `2`, `ChannelInfoScreen` renders `ParticipantsTabScreen` in a plain `View` with no `Tab.Navigator`. The `ChannelInfoHeader` SHALL still collapse as the user scrolls.

#### Scenario: Header collapses in single-tab layout
- **WHEN** `channelType ≠ 2` and the user scrolls the Participants `AnimatedFlatList` downward past `expandedHeaderHeight`
- **THEN** `scrollY.value` reaches `expandedHeaderHeight` and the header collapses identically to the two-tab path

#### Scenario: Scroll events are not dropped in single-tab layout
- **WHEN** `channelType ≠ 2` and the screen is focused
- **THEN** `useChannelInfoListScroll` processes every scroll event (the `!isFocusedSV.value` early-return guard MUST NOT block updates, because screen-level `useIsFocused` returns `true` while the screen is mounted)

---

### Requirement: Header snap-to-edge behaviour
After the user releases a drag mid-animation, the header SHALL snap to either fully expanded or fully collapsed — no partial state persists.

#### Scenario: Snap to expanded when released in upper half
- **WHEN** the user releases a drag with `scrollOffset < expandedHeaderHeight / 2`
- **THEN** the list programmatically scrolls to offset `0` and the header returns to fully expanded

#### Scenario: Snap to collapsed when released in lower half
- **WHEN** the user releases a drag with `scrollOffset ≥ expandedHeaderHeight / 2`
- **THEN** the list programmatically scrolls to offset `expandedHeaderHeight` and the header reaches fully collapsed
