## Why

Review cards currently show author information but do not expose contact links from the review payload. Adding a conditional contact row now improves reviewer discoverability while keeping the card clean when no contact URL is provided.

## What Changes

- Add display behavior for a `Контакт:` row in review cards.
- Render the contact row directly after the `Автор` row.
- Show the contact value using `userUrl` from review data.
- Skip rendering the row when `userUrl` is missing or empty.

## Capabilities

### New Capabilities
- `review-card-contact-field`: Review cards can conditionally render a localized contact row based on review contact URL presence.

### Modified Capabilities
- None.

## Impact

- Affected code: `src/components/ReviewCard/ReviewCard.tsx` and related review row composition.
- API/data usage: consumes existing `userUrl` field already present in review objects; no backend contract changes.
- Dependencies/systems: no new libraries or platform changes required.
