## Why

When the user opens an XLSX report from a reporting channel, the app uses the native document viewer. On some devices no app is installed that can open `.xlsx` files; the viewer then fails with no user-facing feedback. We need a clear fallback so the user understands why the file did not open instead of seeing a silent failure or generic error.

## What Changes

- When opening the XLSX via the document viewer fails because no app can open the file (or the viewer reports that no handler is available), show a modal instead of failing silently or showing a generic error.
- Modal content: message «На вашем устройстве отсутствует приложение для открытия данного файла» and a single «ОК» button that dismisses the modal.
- Use the same modal pattern as elsewhere in the app (e.g. confirmation modals on Channels/Profile); no new dependencies.

## Capabilities

### New Capabilities
- (none)

### Modified Capabilities
- `reports-channel-view-xlsx`: Add requirement and scenario for the “no app to open file” case: when the document viewer cannot open the file (no handler app), show a modal with the specified Russian text and an OK button; user can dismiss and continue.

## Impact

- **Code**: `src/screens/Channels/useChannelsController.ts` (catch viewer failure, trigger modal state), `src/screens/Channels/ChannelsScreen.tsx` (render fallback modal when state is set). Controller owns modal visibility and message; screen is presentational.
- **APIs / dependencies**: None. `@react-native-documents/viewer` is already used; we only add error handling and a fallback UI.
- **Systems**: No backend or external system changes.
