# Tasks: Channel Search Screen

## 1. Shared channel list and filter

- [x] 1.1 Add shared module (e.g. `src/screens/Channels/channelList.ts` or `src/services/channelList.ts`) exporting `ChannelItem` type, channel list data, and `filterChannels(channels, query)`; filter SHALL match query against channelName, locationName, previewText (case-insensitive).
- [x] 1.2 Update `useChannelsController` to use the shared list; remove search state (searchQuery, setSearchQuery, isSearchActive, cancelSearch), filteredChannels, and hasSearchResults; controller SHALL expose only full `channels` and openProfile/openChannel.

## 2. Channels screen: tap-only search bar

- [x] 2.1 Refactor `ChannelsHeader`: replace search-related props (searchQuery, setSearchQuery, isSearchActive, cancelSearch) with `onSearchPress`; make the search row a single tap target (e.g. Pressable wrapping the row or non-focusable TextInput) that calls `onSearchPress`.
- [x] 2.2 In `ChannelsScreen`, pass `onSearchPress={() => navigation.navigate('ChannelSearch')}` to the header; remove any empty-state branch and filtered list — Channels SHALL always render FlatList of full `channels` from controller.

## 3. Navigation: add Channel Search route

- [x] 3.1 Add `ChannelSearch: undefined` to `RootStackParamList` in `src/navigation/types.ts`.
- [x] 3.2 Register `ChannelSearch` screen in `RootStack` with a custom header (or header component) that will host the search input and back/cancel; create and export `ChannelSearchScreen` placeholder so the stack compiles.

## 4. Channel Search controller and screen

- [x] 4.1 Implement `useChannelSearchController`: state searchQuery, setSearchQuery; derive filteredChannels from shared channel list + filterChannels(searchQuery); expose goBack (navigation.goBack), openChannel(id) (navigate to ChannelDetail with channelId). Use shared ChannelItem type and filter.
- [x] 4.2 Implement `ChannelSearchScreen`: presentational only; use controller; render custom header (search input placeholder "Поиск по названию", autoFocus, clear button when query non-empty, back/cancel control calling goBack) and body: when filteredChannels.length > 0 show FlatList of ChannelCard, else show empty state with text "Результатов нет". Wire item tap to openChannel(item.id).
- [x] 4.3 Add `ChannelSearchScreen` styles (e.g. `ChannelSearchScreen.styles.ts`) and ensure header styling matches design (e.g. background #F5F5F5 to align with Channels).

## 5. Wire and verify

- [x] 5.1 Export ChannelSearchScreen from `src/screens/ChannelSearch` (e.g. index.ts) and ensure RootStack imports and renders it; confirm tap on Channels search bar opens Channel Search, search filters list, empty state shows "Результатов нет", back/cancel returns to Channels, tap result opens Channel Detail.
