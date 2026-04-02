## Why

In review cards, the `Контакт` value is shown as plain text even when it is actionable contact data. Making valid contact values pressable removes copy-paste friction and lets operators immediately start communication from the app.

## What Changes

- Add press behavior for the `Контакт` field value in review cards.
- Add a lightweight contact validator that classifies values as email or phone.
- Open valid emails via `mailto:` and valid phone numbers via `tel:` using React Native `Linking`.
- Keep invalid or unsupported contact values non-pressable and visually unchanged.

## Capabilities

### New Capabilities
- `contact-field-pressable`: Make review contact values actionable when they match supported contact formats.

### Modified Capabilities
- None.

## Impact

- Affected code: `src/components/ReviewCard/ReviewCard.tsx` (and optionally its styles).
- No backend/API contract changes.
- No new dependencies.
