## Why

The channel reviews screen currently renders the date only at the top, leaving a visible empty offset between report groups for different dates. This makes the timeline harder to scan, so we need to fill that offset with the same date UI to keep grouping clear and consistent.

## What Changes

- Render a date label in the existing offset area between report groups when the date changes.
- Reuse the same visual style and layout pattern already used for the date at the top of the channel reviews screen.
- Preserve the current spacer height while replacing empty space with the date content.
- Keep existing report ordering and grouping behavior unchanged.

## Capabilities

### New Capabilities
- `channel-reviews-date-separators`: Show a date separator in inter-group offset areas so each report date transition is clearly labeled using the existing top-date UI style.

### Modified Capabilities
- None.

## Impact

- Affected UI: channel reviews screen date/group list rendering.
- Likely affected code: channel reviews screen component and related date separator rendering styles/helpers.
- No backend API changes, no data model changes, and no new dependencies.
