## Why

The Auth and Register screens have several visual inconsistencies and one password masking behavior issue that reduce UI polish and typing comfort. Addressing them now aligns these core entry screens with the intended design quality before further auth-related changes build on top.

## What Changes

- Normalize the vertical spacing for auth input error text so top and bottom spacing are visually balanced.
- Align text input caption and entered value content so both start on the same horizontal baseline without unintended left offset.
- Increase the password visibility eye icon size by 4px to match touch and visual expectations.
- Keep password input on default secure masking behavior and remove any custom reveal timeout behavior that causes unstable visibility while typing.
- Remove any unintended line break between `Укажите` and `название` on the Register screen if it still appears.

## Capabilities

### New Capabilities
- `auth-register-form-visual-consistency`: Defines UI layout, spacing, icon sizing, and password character masking behavior requirements for Auth and Register form fields.

### Modified Capabilities
- None.

## Impact

- Affected code: Auth and Register screen UI components, shared text input/form field components, and password field masking logic in `src/screens/` and related reusable input modules.
- Affected behavior: visual layout consistency and password field interaction behavior only; no authentication API contract changes.
- Dependencies/APIs: no new dependencies and no external API changes expected.
