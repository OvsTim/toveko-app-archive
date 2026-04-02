## 1. Controller — state and error handling

- [x] 1.1 In `useChannelsController`, add state `noViewerAppModalVisible` (boolean) and `hideNoViewerAppModal` (set visible to false). Expose both on the controller interface.
- [x] 1.2 In `openReportingChannel`, inside the existing `catch` (after report fetch/write succeed but `viewDocument` fails), set `reportLoading` to false and set `noViewerAppModalVisible` to true so the fallback modal is shown.

## 2. Screen — fallback modal UI

- [x] 2.1 In `ChannelsScreen.styles`, add styles for the fallback modal: backdrop (e.g. flex 1, semi-transparent) and centered card, consistent with Profile/DeleteAccount modal pattern.
- [x] 2.2 In `ChannelsScreen`, render a second `Modal` when `c.noViewerAppModalVisible` is true: message «На вашем устройстве отсутствует приложение для открытия данного файла», single «ОК» button that calls `c.hideNoViewerAppModal`, and `onRequestClose={c.hideNoViewerAppModal}`.
