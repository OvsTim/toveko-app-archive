## Why

The collapsed header title in Channel Detail does not match the intended semantic heading token and appears visually compressed. Fixing this now aligns a frequently used navigation surface with the design system and avoids inconsistent typography across channel-related screens.

## What Changes

- Define a collapsed-header typography requirement for the Channel Detail screen title.
- Set collapsed title text to use `Semantic/Heading/Section/font-size`.
- Set collapsed header title container/text height to `24` to prevent clipping and preserve vertical alignment.
- Document expected behavior for collapsed state rendering so implementation and QA use the same contract.

## Capabilities

### New Capabilities
- `channel-detail-collapsed-header`: Specifies required typography and height behavior for the collapsed Channel Detail header title.

### Modified Capabilities
- None.

## Impact

- Affected area: Channel Detail screen header rendering in the React Native app (`tovecoApp/`), likely navigation header options and related style tokens.
- No API contract changes.
- No new runtime dependencies expected.
- QA impact: visual verification for collapsed header state on both iOS and Android.
