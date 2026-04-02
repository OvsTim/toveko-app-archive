## Why

The ChannelList screen currently has several UI consistency issues: search visibility timing is off, input visual alignment is uneven, and empty-state text styling feels too heavy and misplaced. Fixing these now improves first impression and readability in a high-frequency screen.

## What Changes

- Update ChannelList behavior so the search input is hidden on initial render and appears only after the user starts scrolling up.
- Align vertical spacing for search placeholder text and entered value so both states look visually identical.
- Set search icon tint color to match the placeholder color for a consistent input appearance.
- Refine the "no channels" placeholder by using a lighter color, centering it in the screen, and matching its font style to the search input typography.
- Keep existing search functionality and filtering behavior unchanged.

## Capabilities

### New Capabilities
- `channel-list-search-ui`: Defines ChannelList search visibility-on-scroll-up behavior, consistent search input/icon styling, and standardized no-channels empty-state typography/alignment.

### Modified Capabilities
- None.

## Impact

- Affected code: ChannelList screen UI components, related scroll handling hook(s), search input styling, and no-channels empty-state presentation.
- APIs: No backend/API contract changes.
- Dependencies: No new dependencies expected.
- Systems: React Native UI layer only.
