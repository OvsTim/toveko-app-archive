## Why

When users re-enter a reporting channel, the reports list is not fetched again, so they can see stale data and miss newly available reports. This needs to be fixed now to keep report visibility consistent with user navigation behavior.

## What Changes

- Update reports channel behavior so entering the reporting channel triggers a fresh reports fetch, including re-entry after leaving the screen.
- Define focus/re-entry semantics for the Reports channel detail screen to avoid relying on stale in-memory data.
- Keep existing screen layout and actions unchanged; this change is limited to data refresh behavior.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `reports-channel-detail-screen`: Change requirements to mandate reports refetch when the reporting channel screen is entered again.

## Impact

- Affected specs: `openspec/specs/reports-channel-detail-screen/spec.md` (delta in this change).
- Affected code areas: reports channel detail screen controller/focus lifecycle and report-fetch trigger logic.
- No API contract changes and no new external dependencies.
