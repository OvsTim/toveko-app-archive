## Context
Reviews are parsed on the client using `reviewsResponseSchema` (Zod) and rendered in `src/components/ReviewCard/ReviewCard.tsx`.

Today, `reviewItemSchema` declares `userName` as `z.string().nullable()`, which means the backend must include the `userName` key for every review (it may be `null`, but it may not be missing).

The request is to make `userName` optional and hide the “Автор:” row in the card when there is no meaningful value.

## Goals / Non-Goals

**Goals:**
- Allow `review.userName` to be omitted by the backend without breaking review parsing.
- Ensure the `ReviewCard` does not render the author row for `undefined`, `null`, empty strings, or whitespace-only strings.

**Non-Goals:**
- Redesigning the `ReviewCard` layout or typography beyond the author row visibility.
- Adding new UI elements or buttons.

## Decisions

1. **Make `userName` optional in the Zod schema**
   - Decision: change `reviewItemSchema.userName` from `z.string().nullable()` to `z.string().nullable().optional()`.
   - Rationale: this matches real backend payload behavior (field may be missing) while preserving the ability to represent `null`.

2. **Keep rendering logic driven by a trimmed value**
   - Decision: keep `ReviewCard` logic that trims `review.userName` and conditionally renders the author row only if the trimmed string is non-empty.
   - Rationale: whitespace-only values should be treated the same as empty values from a UX perspective.

## Risks / Trade-offs

- [Risk] If backend sends unexpected types for `userName` (e.g. number/object), parsing will still fail.
  - Mitigation: this change intentionally only relaxes “missing key” behavior; type correctness remains enforced.

- [Risk] Any code paths that assume `userName` always exists may need updates.
  - Mitigation: `ReviewCard` already uses optional chaining + trimming; other usages should be checked by TypeScript.

## Migration Plan
- No runtime migration is required because this is a client-side parsing change.
- After deployment, older backend payloads (with `userName` present) will continue to parse as before; payloads with missing `userName` will now parse successfully and render without the author row.

## Open Questions
- None. Current UI logic already hides the row for empty/whitespace values once `userName` is allowed to be `undefined`.

