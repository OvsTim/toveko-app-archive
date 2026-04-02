## Context

`GET /reviews/:channelID` can return a JSON body where the `reviews` key is absent (no reviews yet for the channel). The current `reviewsResponseSchema` requires `reviews: z.array(...)`, causing a Zod parse error. That error surfaces as `reviewsError`, sending the user to the error/retry state instead of the intended `ChannelDetailEmptyState` component, which already exists and is already wired into the screen.

The empty-state component (`ChannelDetailEmptyState`) also has a minor visual mismatch vs Figma `9877-39558`: the icon wrapper lacks the `#FFFFFF` background that the Figma node specifies.

All changes are confined to three files in the existing feature folder. No new components, hooks, or dependencies are required.

## Goals / Non-Goals

**Goals:**
- Allow `reviews` to be absent in the API response without causing a parse error
- Normalize an absent `reviews` to `[]` at the API boundary so all callers are unaffected
- `ChannelDetailEmptyState` icon wrapper matches the Figma background color

**Non-Goals:**
- Changing any other field in `reviewItemSchema`
- Modifying screen-level loading/error/list logic (already correct)
- Handling other optional fields across unrelated API schemas

## Decisions

**Make `reviews` optional at the schema layer, not the API layer**

`reviewsResponseSchema.reviews` becomes `.optional()`. The default value (`?? []`) is applied in `reviewsByChannel` before returning so the return type stays `Promise<ReviewItem[]>` — callers (including `useReviewsByChannel`) remain unchanged.

Alternative: leave schema strict and try/catch in `reviewsByChannel`, falling back to `[]`. Rejected — silently swallowing a schema error hides real API bugs; making the field optional is the correct contract.

**No change to `useChannelDetailController` or `ChannelDetailScreen`**

The controller already guards `if (!reviewsData) return []` and the screen already gates empty state on `!reviewsLoading && !reviewsError && reviews.length === 0`. Once the parse stops failing, the empty path is reached naturally.

**Icon background added inline via `StyleSheet`, not via `iconPlaceholder`**

`ChannelDetailEmptyState.styles.ts` has an unused `iconPlaceholder` style with a neutral background. The Figma specifies white (`#FFFFFF`) — distinct from that placeholder. Rename `iconPlaceholder` to `iconBg` and set `backgroundColor: '#FFFFFF'` so it matches the Figma node exactly.

## Risks / Trade-offs

- **Other API callers relying on reviews always being present** — None exist; `reviewsByChannel` is the only consumer of `reviewsResponseSchema`. Risk: none.
- **Silent empty state masking real server errors** — An actual 4xx/5xx will still be caught by TanStack Query's `error` path. An empty `reviews` field (200 OK) correctly maps to the empty state. Acceptable trade-off.

## Migration Plan

No migration required. All changes are in-place TypeScript edits. No data, navigation, or dependency changes.
