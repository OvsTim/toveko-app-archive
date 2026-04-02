# Tasks: Channel list header inline search

## 1. Controller: search state and display list

- [ ] In `useChannelsController`, add state: `searchQuery`, `setSearchQuery`.
- [ ] Compute `displayChannels`: when `searchQuery` is empty, use full `channels`; when non-empty, use `filterChannels(channels, searchQuery)` from `channelList.ts`.
- [ ] Expose `searchQuery`, `setSearchQuery`, `displayChannels` (and existing `channels`, `refetchChannels`, `openChannel`, `openProfile`).
- [ ] Add `clearSearch` or equivalent (e.g. set searchQuery to '') for Отмена.

## 2. Header: three states and Figma layout

- [ ] Implement ChannelsHeader with three UI states: initial, focused, searching (value present). Use Figma pixel values from spec (padding 12/16, gap 12/8/10, font sizes 20/13/14, colors #F5F5F5, #E5E5E5, #D4D4D4, #0A0A0A, #A3A3A3, etc.).
- [ ] Initial: title "Каналы" (Heading/Page 20px), profile icon button, search row with placeholder only (Small, 36px height, 8px radius, 1px #E5E5E5, placeholder Body/Secondary 13px).
- [ ] Focused/searching: single row — search input (flex 1) + "Отмена" (Ghost Small, 13px). Focused border #D4D4D4; with value show clear (x) icon and value text (14px). Gap 10px between search and button.
- [ ] Use real TextInput for search; wire value and onChangeText to controller; on focus switch to focused layout; on blur or Отмена switch back to initial and clear query.

## 3. Header: animation

- [ ] Animate transition initial ↔ focused/searching (opacity and/or height of title row; show/hide of search+btn row). Duration ~200–300ms.
- [ ] Keep search row expand/collapse animation when query is empty: drive from scrollY (e.g. interpolate height/opacity) and delayed expand/collapse thresholds; when query non-empty, do not apply scroll collapse (search row always visible).

## 4. Screen: wire controller and scroll

- [ ] ChannelsScreen: use `displayChannels` for FlatList data (not `c.channels`).
- [ ] Pass to header: `searchQuery`, `setSearchQuery`, `onSearchFocus`, `onSearchBlur` or `onCancel`, `scrollY`, `collapseRangePx`, and a flag or query length so header knows when to allow scroll collapse (only when searchQuery is empty).
- [ ] Scroll listener: when searchQuery is empty, call existing delayed expand/collapse; when searchQuery non-empty, keep search row expanded (e.g. pass `searchRowExpanded = searchRowExpanded || searchQuery.length > 0` or equivalent).

## 5. Empty state when filtered

- [ ] When `displayChannels.length === 0` and `searchQuery.length > 0`, show empty state view ("Результатов нет" or "Ничего не найдено") in the list area. When query empty or has results, show FlatList.

## 6. Remove Channel Search

- [ ] Remove `ChannelSearch` from `RootStackParamList` in `src/navigation/types.ts`.
- [ ] Remove Channel Search screen from stack in `RootStack.tsx` (remove Screen component and import).
- [ ] Remove `handleSearchPress` that navigates to ChannelSearch; header no longer receives `onSearchPress` for navigation — only focus/cancel for inline search.
- [ ] Delete or archive `ChannelSearchScreen`, `ChannelSearchHeader`, `useChannelSearchController`, and related styles. Ensure no remaining imports or references to ChannelSearch route/screen.

## 7. Verify and clean up

- [ ] Run app: initial → focus → type → clear → cancel; scroll with empty vs non-empty query; list filters; empty state when no results.
- [ ] Remove any unused exports or dead code (e.g. ChannelSearch index exports).
