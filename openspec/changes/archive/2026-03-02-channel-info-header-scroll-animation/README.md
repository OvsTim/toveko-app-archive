# Channel Info header scroll animation

Scroll-driven header (expand/collapse) on Channel Info, driven by the active tab’s list. See [proposal.md](./proposal.md), [design.md](./design.md), and [specs/](./specs/).

**V1 scope:** Default (expanded) + collapsed only. Figma 9985 (320px header with large avatar) is deferred to a follow-up.

## Figma sync

Design is defined in [Товеко Новое (Copy)](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/):

| State     | Node       | Description        |
|----------|------------|--------------------|
| Default  | 9812-3681  | At top: back, 100px avatar, title, subtitle |
| Expanded | 9985-3698  | Scroll up: 320px header, large avatar bg   |
| Collapsed| 9860-130552| Scroll down: compact bar (back + title)    |

**To sync from Figma:** Use Framelink MCP `get_figma_data` with file key `NP6obvW40bwva3WG9baYE9` and node IDs `9812-3681`, `9985-3698`, `9860-130552`. Update [figma-parsed.md](./figma-parsed.md) with layout and tokens, then align design.md / specs / tasks if anything changed.
