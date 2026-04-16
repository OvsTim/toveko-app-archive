## ADDED Requirements

### Requirement: Unread reviews strip full window width

When the Channel Detail reviews list shows the inline **«Непросмотренные отзывы»** strip (above the first-unread anchor row), the strip’s black fill SHALL span the **full width of the scroll content** (no horizontal inset on the strip). Review rows and section date headers SHALL keep the same horizontal insets as before by applying padding on row/header wrappers, not on the list `contentContainerStyle`, so the strip does not rely on negative margins (which ScrollView may clip on Android).

#### Scenario: Strip is edge-to-edge when visible

- **WHEN** the strip is visible for the first-unread marker row
- **THEN** the black background extends to both horizontal window edges (list content is not horizontally padded at the container level; the strip stretches in that layout).

### Requirement: Review rows keep prior horizontal rhythm

Review rows and non-strip list chrome SHALL use the same effective horizontal insets as before this change, implemented on row/header wrappers. Review-only inset deltas (for alignment with the inverted list on Android) SHALL be defined in `channelDetailReviewRowLayout.ts` and applied in styles, not ad hoc in the screen component.
