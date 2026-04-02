# Proposal: Optional Review `userName` and hide empty author row

## Why
The backend can return reviews with `userName` missing (or empty/whitespace), but our client schema currently treats `userName` as a required field (nullable only). This can cause review parsing failures or inconsistent UI output. Making `userName` optional at the data layer and hiding the “Автор:” row when it is empty fixes that mismatch.

## What Changes
- **API parsing:** Update `reviewItemSchema` so `review.userName` can be omitted (`undefined`) in addition to being `null`.
- **Card rendering:** In `ReviewCard`, compute a trimmed author name and **do not render** the “Автор:” row when the trimmed value is empty (including whitespace-only).

## Capabilities

### New Capabilities
- `review-card-user-name-optional`: The review card must tolerate missing/empty `userName` and hide the author row when no meaningful name exists.

## Impact
- **Code:** `src/api/types/review.ts` (`reviewItemSchema`), `src/components/ReviewCard/ReviewCard.tsx`
- **Behavior:** Review parsing no longer fails when `userName` is absent; UI suppresses the author row for empty/whitespace `userName`.
