## 1. API Schema Fix

- [x] 1.1 In `src/api/types/review.ts`, change `reviews: z.array(reviewItemSchema)` to `reviews: z.array(reviewItemSchema).optional()` in `reviewsResponseSchema`
- [x] 1.2 In `src/api/reviews.ts`, update `reviewsByChannel` to return `parsed.reviews ?? []` so the return type stays `ReviewItem[]`

## 2. Empty State Visual Fix

- [x] 2.1 In `src/screens/ChannelDetail/ChannelDetailEmptyState.styles.ts`, rename `iconPlaceholder` to `iconBg` and set `backgroundColor: '#FFFFFF'`
- [x] 2.2 In `src/screens/ChannelDetail/ChannelDetailEmptyState.tsx`, apply `styles.iconBg` to the `iconWrapper` view
