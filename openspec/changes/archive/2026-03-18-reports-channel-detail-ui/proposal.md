## Why

Right now report “upload / get file” is triggered directly from the channel list flow, which makes it hard to show a clear per-report state and actions. Moving reports to a dedicated detail screen gives a single place for download/share actions with correct loading feedback.

## What Changes

- Add a dedicated **Reports channel detail** screen (layout from Figma “Screen 8.0 / Channel / Reports”).
- Replace “upload report” behavior: when opening a reports channel, navigate to this new screen instead of triggering upload immediately.
- On press **Скачать**:
  - Start report upload request.
  - While request is in-flight, replace the report card icon with a loader (same loader behavior as channel list avatar loader).
  - On success, the report becomes downloadable (per existing XLSX report flow).
- On press **Share**:
  - Start report upload request (same as download).
  - On success, open the platform default file share sheet for the resulting file (no extra download step; share the already-produced file URI/path).

## Capabilities

### New Capabilities

- `reports-channel-detail-screen`: Reports channel detail UI (header + report card list/section) and navigation entrypoint for reporting channel type.
- `report-file-actions`: Download/share actions for a report card, including in-card loader state during upload.

### Modified Capabilities

- `reports-channel-view-xlsx`: Instead of uploading from the channel list flow, report upload is initiated from the reports channel detail actions (download/share) and shows a loader in the report card.

## Impact

- Navigation: new screen route and opening logic for reports channel type.
- UI: new screen + header (avatar differs from other channel detail) + report card interactions.
- Networking/state: reuse existing report upload request, add per-report in-flight state to drive loader UI; share action needs access to produced file URI/path.
- Native integrations: use platform share sheet for files (iOS/Android), e.g. `react-native-share` `Share.open({ url: fileUri })`.
