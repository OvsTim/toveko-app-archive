## 1. Constants

- [x] 1.1 Add `LOCK_EXPANDED_MIN = 10` and `LOCK_EXPANDED_MAX = 15` to `channelInfoScrollConstants.ts`

## 2. Scroll Context

- [x] 2.1 Add `activeTabItemCount: SharedValue<number>` to `ChannelInfoScrollContext` (initialized to `0`)
- [x] 2.2 Expose `setActiveTabItemCount: (count: number) => void` from context (sets `activeTabItemCount.value`)
- [x] 2.3 Update `ScrollContextValue` type to include the new field and setter

## 3. List Scroll Hook

- [x] 3.1 Add `itemCount: number` parameter to `useChannelInfoListScroll`
- [x] 3.2 In the `isFocused` effect (alongside the existing `setFocusedTabIndex` call), call `setActiveTabItemCount(itemCount)`
- [x] 3.3 Add `itemCount` to the effect's dependency array so the count updates if data loads after focus
- [x] 3.4 In `snapHeader`, read `activeTabItemCount.value` and force `target = 0` when count is in [LOCK_EXPANDED_MIN, LOCK_EXPANDED_MAX]

## 4. Tab Screens

- [x] 4.1 In `ParticipantsTabScreen`, pass `accounts.length` to `useChannelInfoListScroll`
- [x] 4.2 In `PlacesTabScreen`, pass `places.length` to `useChannelInfoListScroll`

## 5. Header Animation

- [x] 5.1 In `ChannelInfoHeader`, read `activeTabItemCount` from `useChannelInfoScroll`
- [x] 5.2 In the `expandedStyle` worklet, check the lock predicate (`count >= LOCK_EXPANDED_MIN && count <= LOCK_EXPANDED_MAX`) and return fully-expanded values (`{ height: h, opacity: 1, overflow: 'hidden' }`) when locked
- [x] 5.3 In the `titleStyle` worklet, return `{ opacity: 0 }` when locked (collapsed title hidden)
- [x] 5.4 In the `idStyle` worklet, return `{ opacity: 1 }` when locked (ID visible)
