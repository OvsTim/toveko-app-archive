# Spec: samsung-avatar-text-vertical-centering

## MODIFIED Requirements

### Requirement: Avatar initials are vertically centered on Android

The `Avatar` component SHALL render initials text with correct vertical centering across Android devices.

When the app renders `Avatar` with `variant='simple'` or `variant='multi'`, the initials `Text` MUST apply Android text centering fixes so device font padding differences do not shift glyph placement:

- `includeFontPadding: false`
- `textAlignVertical: 'center'`

These fixes SHALL be applied by default inside `src/components/Avatar/Avatar.tsx` (so all callsites benefit), while still allowing a caller-provided `textStyle` override to take precedence.

#### Scenario: Channel detail headers render centered initials on Samsung

- **GIVEN** the app is running on Samsung Android
- **WHEN** `ChannelDetailHeader` renders `Avatar` with `size=36` and `ChannelInfoHeader` renders `Avatar` with `size=100`
- **THEN** the initials glyphs appear vertically centered within the avatar background for both header usages, with no visible top/bottom bias compared to Pixel.

