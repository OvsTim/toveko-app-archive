# Reports channel: open standard XLSX in document viewer

## Why

When the user taps a reporting channel on the Channels screen, they expect to see the standard report. Today the app navigates to ChannelInfo only; the report is not fetched or shown. We need to request the standard report (XLSX) from the API and open it in a native document viewer so users can view the report in-app.

## What Changes

- On press of a **reporting** channel (variant `reporting`), trigger the report download request (GET `/reports/standard/xlsx`) instead of navigating to ChannelInfo.
- Persist the downloaded XLSX to a temporary file and open it with the native document viewer from [@react-native-documents/viewer](https://react-native-documents.github.io/).
- Add dependency `@react-native-documents/viewer` and any platform setup (iOS/Android) required by the library.
- Show loading and error states (e.g. toast or inline) while the report is loading or if the request fails.
- **Non-goals**: No change to non-reporting channels (they continue to navigate to ChannelDetail or ChannelInfo as today). No in-app XLSX parsing or custom spreadsheet UI—viewing is delegated to the OS viewer.

## Capabilities

### New Capabilities

- `reports-channel-view-xlsx`: When the user presses a reporting channel, the app downloads the standard report XLSX via the existing API, saves it to a temp file, and opens it in the native document viewer (QuickLook on iOS, Intent on Android) using @react-native-documents/viewer.

### Modified Capabilities

- (none)

## Impact

- **Channels flow**: `ChannelsScreen` (or controller) will branch on reporting variant: for reporting, call report API + viewer instead of navigating to ChannelInfo.
- **API**: Reuse existing `reportStandardXlsx()` in `src/api/reports.ts` (GET, ArrayBuffer response).
- **New dependency**: `@react-native-documents/viewer`; may require React Native ≥0.79 (confirm compatibility with current RN 0.83.2).
- **Platform**: Document viewer uses native modules; iOS/Android build and permissions may need to be verified.
