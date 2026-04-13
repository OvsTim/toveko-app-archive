## Context

Channel Detail renders each review as `ReviewRow`: a row with `[card + buttons | share column]`. The list uses horizontal padding on `contentContainerStyle`. The share column is `32` dp. The floating scroll-to-latest control lives in `ChannelDetailScreen` with `fabWrap`: `position: 'absolute'`, `right: 16`, circular button `30×30` (plus optional badge above).

Geometry with symmetric **16 / 16** padding: the gap between the card’s right edge and the FAB’s left edge is only about **2** dp. A first approach added **`marginRight` on the card column only**, which cleared the FAB but introduced a visible gap between the white card and the share icon (“detached” arrow).

## Goals / Non-Goals

**Goals:**

- Increase visible horizontal space between the **review row** (card + actions + share) and the **FAB** without moving the FAB.
- Keep the **share control visually attached** to the card (no horizontal gap between card edge and share column).
- Keep `SectionList` `getItemLayout` / `buildChannelDetailListLayoutTables` estimates aligned with the narrower text column.

**Non-goals:**

- Redesigning the FAB or share touch target width.
- Replacing heuristic height estimation with per-row `onLayout` measurement.

## Decisions

### 1. Asymmetric list padding (not card-only margin)

**Choice:** Export `CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING` / `TRAILING` from `channelDetailReviewRowLayout.ts` and apply via `ChannelDetailScreen.styles.ts` (with Android swap for inverted lists). The **whole row** narrows; card and share remain adjacent with **zero gap** between them.

**Rationale:** Extra right padding pulls the entire content area left, opening space toward the FAB while preserving the Figma “card + share” grouping.

**Alternatives considered:**

- **`marginRight` on `cardWrap` / `buttonsWrap` only** — clears the FAB but separates the share column from the card; **rejected** after UX feedback.
- Moving the FAB — rejected; absolute position stays as designed.

### 2. Asymmetric padding: 16 dp leading, 36 dp trailing (logical LTR)

**Choice:** `CHANNEL_DETAIL_LIST_INSET_CONTENT_LEADING = 16`, `CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING = 36`. On **iOS** (and default), apply as `paddingLeft` / `paddingRight` respectively.

**Android + inverted list:** `VirtualizedList` uses `transform: [{ scale: -1 }]` on Android for vertical inversion, which **mirrors the horizontal axis** as well. The same logical insets are applied by **swapping** `paddingLeft` and `paddingRight` on Android so the on-screen layout matches iOS: chat column tight to the visual left, FAB corridor on the visual right. The unread strip’s negative margins use the same swap.

**Rationale:** Single pair of numbers; platform branching only in `ChannelDetailScreen.styles.ts`.

### 3. Height estimation: `CHANNEL_DETAIL_ROW_*_CHARS_PER_LINE`

**Choice:** Keep lowering chars-per-line values whenever list padding narrows the card text column so `estimateReviewCardContentHeight` does not systematically underestimate wrapped height.

## Risks / Trade-offs

- **[Low] Asymmetric horizontal padding** — Content is not centered; acceptable because the FAB overlay motivates extra trailing inset.
- **[Low] Heuristic mismatch** — Mitigation: conservative chars-per-line tuning; existing `scrollToLocation` retries remain.

## Migration Plan

- Rollback: restore symmetric list padding and previous chars-per-line constants.

## Open Questions

- Fine-tune `CHANNEL_DETAIL_LIST_INSET_CONTENT_TRAILING` after design review (e.g. 36 → 40 dp).
