## 1. Scroll state and header wiring

- [x] 1.1 Add scroll-derived state (showSearchInHeader) in ChannelsScreen using FlatList onScroll and a small Y threshold
- [x] 1.2 Pass showSearchInHeader to ChannelsHeader and include it in useEffect deps for setOptions so header updates when scroll state changes

## 2. Header conditional search row

- [x] 2.1 Add optional prop showSearchRow to ChannelsHeader; when false render only title row and profile button (collapsed)
- [x] 2.2 When showSearchRow is true render search row as today (expanded); keep existing styles and a11y

## 3. Mock data for scroll testing

- [x] 3.1 Add more entries to MOCK_CHANNELS in channelList.ts so the list is scrollable on typical screens (e.g. 5–8 additional items)
