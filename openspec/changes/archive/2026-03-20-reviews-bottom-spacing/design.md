## Context

`ReviewRow` is used in `ChannelDetailScreen` inside a `SectionList`. Currently the 8px gap between review rows is applied externally: the list's `renderItem` wraps each row in a `listItemWrap` view with `marginBottom: 8`, but then overrides it to 0 for both the first and last item in each section. This is brittle — any new consumer of `ReviewRow` would need to replicate the same spacing logic.

## Goals / Non-Goals

**Goals:**
- Move the 8px bottom spacing into `ReviewRow` itself via `paddingBottom: 8` on the `wrapper` style.
- Remove the external `marginBottom` override from `ChannelDetailScreen`.

**Non-Goals:**
- Changing any other spacing (horizontal padding, gap between card and buttons, etc.).
- Modifying `ReviewCard` or `ReviewCardButtons` directly.

## Decisions

**`paddingBottom` on wrapper vs `marginBottom`**

`paddingBottom` is used rather than `marginBottom` because it keeps the touch/pressable area inside the component boundary and avoids the collapsing-margin quirk on Android. The 8px is a visual gap between rows, not a layout margin, so padding is the right semantic choice.

**Remove list-level override entirely**

The `(index === 0 || index === section.data.length - 1) && { marginBottom: 0 }` condition was compensating for the external margin. With spacing owned by the component, the condition and the `listItemWrap.marginBottom` property are both removed. `listItemWrap` can keep `alignSelf: stretch` and `flex: 1` as those are layout — not spacing — concerns.

## Risks / Trade-offs

- **Last item in each section gains 8px below** — previously the last item had `marginBottom: 0`. After this change it will have `paddingBottom: 8`. Given the list already has `paddingBottom: 16` in `listContent`, the extra 8px is acceptable and arguably correct (consistent gap before the next section header or end of list).
- **No other consumers today** — `ReviewRow` is only used in `ChannelDetailScreen`, so there is no migration risk.
