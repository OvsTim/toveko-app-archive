## Context

- **List frame:** [Figma — Channel list](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=11189-4822&t=gEyEa5cITnwzj86Y-4) (`11189:4822`).
- **Row with counter (reference):** [Figma — Channel Card + indicator](https://www.figma.com/design/RBZtToOLArBnkfw2gRuqcC/%D0%A2%D0%BE%D0%B2%D0%B5%D0%BA%D0%BE-%D0%9D%D0%BE%D0%B2%D0%BE%D0%B5--Copy-?node-id=11189-5317&t=gEyEa5cITnwzj86Y-4) (`11189:5317`).
- **API:** `ChannelItem.unreadCount` is already parsed in `src/api/types/channel.ts`. The gap is mapping into the list display model and matching UI tokens.

## Figma tokens (node `11189:5317`)

**Row**

- Card row: width `360`, horizontal gap `6`, left padding `16`, avatar block vertical padding `8`.
- Message block: padding `8px 16px 8px 4px`, bottom hairline `#E5E5E5` (0.5).

**Title vs. counter**

- Inner title row: title area fixed width `248`; right column fixed width `26`, `alignItems: flex-end`, bottom padding `2`. (Sibling widths sum with the message inner width so the name does not share the same horizontal band as the pill.)
- Channel name text: **Heading/Block** — Inter 500, 14px, line height ~18px (`1.2857em`), color `#0A0A0A`.

**Unread pill (“New Messages”)**

- Container: height `20`, horizontal padding `6`, `borderRadius` `9999` (pill), fill `#262626`.
- Counter text: **UI Label/Medium** — Inter 500, 13px, line height ~18px (`1.3846em`), color `#FFFFFF`, centered.
- Glow (“Rectangle 2” behind pill): white `#FFFFFF`, size `36×28`, corner radius `12`, blur ~`5.2`, positioned behind the pill (instance uses about `x: -5`, `y: -4` relative to the right column; single-digit variant in the list frame uses a slightly different offset/size — match the simple vs. multi instances in `11189:4822` if they differ).

**Visibility**

- Figma uses boolean `Show Indicator`; when false, the right column and glow are omitted. Map to: render stack only when `unreadCount > 0`.

## Implementation approach

1. **Data:** Set `DisplayChannelItem.unreadCount` from `c.unreadCount` in `mapApiChannelToDisplay`. Treat `0` like missing for display (no badge).
2. **Layout:** Replace “flex title + minWidth badge column” with a row that mirrors Figma: bounded title width (use `flex: 1` with `maxWidth` derived from row, or fixed `248` at the design baseline and scale if the app uses full screen width — goal is non-overlap and truncation before the pill). Right column fixed `26` for alignment; pill can extend left visually inside the message area as in Figma, without the text encroaching.
3. **Glow:** Implement the soft halo with a small absolutely positioned `BlurView` or with `shadowColor` / elevation tuned to match iOS and Android; verify against Figma export or design review.
4. **Parity:** Same `ChannelCard` is used for search results; one badge implementation keeps behavior identical everywhere.

## Non-goals

- Changing how unread counts are computed on the server or resetting read state in this change.
- New analytics or push handling for unread.

## Risks

- Blur/glow can differ by platform; may need per-platform tuning.
- Narrow devices: fixed `248` title width may need a formula (`innerWidth - 26 - gap`) instead of a literal.
