## Why

Channel avatar initials currently include punctuation when channel names use parentheses, which leads to incorrect results such as `Р(` for `Ресторан (Лифшиц)`. This makes avatars harder to scan and looks broken in production, so we need deterministic initials extraction that prioritizes letters.

## What Changes

- Update channel initials generation to ignore punctuation and other non-letter separators.
- Produce initials from meaningful text tokens, including names wrapped in parentheses.
- Preserve current behavior for one-word and standard multi-word channel names while improving edge cases with symbols.

## Capabilities

### New Capabilities
- `avatar-initials-generation`: Generate stable, letter-only initials for channel names, including names containing parentheses and punctuation.

### Modified Capabilities
- None.

## Impact

- Affected code in channel/avatar initials utility logic used by channel list or header UI.
- No API contract changes, no dependency changes, and no migration impact.
