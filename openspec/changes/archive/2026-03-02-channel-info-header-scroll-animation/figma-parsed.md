# Figma-parsed: Channel Info header states

Parsed from [Товеко Новое (Copy)](https://www.figma.com/design/NP6obvW40bwva3WG9baYE9/) via Framelink MCP. File key: `NP6obvW40bwva3WG9baYE9`.

---

## 1. Default — at top (node 9812-3681)

**Screen name:** Screen 7.1 / Multi Channel info / Users

### Header container
- **Background:** `#F5F5F5`
- **Shadow:** `0px 1px 0px 0px rgba(23, 23, 23, 0.05)` (Shadow/2xs)
- **Padding:** `12px 0 0`
- **Gap (column):** `12px` (between Status Bar and Info+Tabs)
- **Info+Tabs gap:** `16px` (between Info block and Tabs)

### Info row (back + avatar + title block)
- **Layout:** row, stretch
- **Padding:** `0 40px 0 8px` (left 8, right 40)
- **Back (Decoration left):** 32×32 px, chevron-left icon
- **Info (center block):** column, center, gap `8px`
  - **Avatar:** 100×100 px (Avatar Size=Regular, Round), background `#262626`, initials Inter 600, 35px
  - **Title:** "Heading/Page" — Inter 500, 20px, lineHeight 1.2em, color `#0A0A0A`, center
  - **Subtitle:** "Body/Primary" — Inter 400, 14px, color `#A3A3A3` (e.g. "4 участника")

### Tabs
- Row, center, gap `20px`, padding `0 16px`
- Tab item: padding `8px 0 12px`; indicator 2px `#0A0A0A`
- Labels: "UI Label/Large" — Inter 500, 14px; active `#0A0A0A`, inactive `#A3A3A3`

---

## 2. Expanded — scrolled (node 9985-3698)

**Screen name:** Screen 7.2 / Multi Channel info / Scroll Up

### Header container
- **Background:** `#262626` (dark)
- **Height:** `320px` (fixed)
- **Shadow:** same Shadow/2xs
- **Padding:** `12px 0`
- **Gap:** `12px`
- **Layout:** column; contains large Avatar (320×320) as background + Status Bar + Info row

### Large avatar (background)
- **Size:** 320×320 px
- **Position:** absolute, x 20.5, y 0 (within header)
- **Avatar:** Property=Simple, Round, same initials style (Inter 600, 112px in this size)

### Info row (overlay at bottom of header)
- **Layout:** column, `justifyContent: space-between`, padding `0 8px`
- **Back:** 32×32, chevron-left (icon color white on dark)
- **Info block:** column, center, gap `8px`
  - **Channel name:** "Heading/Section" — Inter 500, 16px, lineHeight 1.5em, center, color `#FFFFFF` (on dark bg)
  - **Subtitle:** "Body/Primary" — 14px, color `#A3A3A3` (e.g. "4 участника")

### Tabs
- Same as default: row, gap 20px, padding 0 16px; labels UI Label/Large, active `#0A0A0A`, inactive `#A3A3A3`

---

## 3. Collapsed — compact bar (node 9860-130552)

**Screen name:** Screen 7.3 / Multi Channel info / Many Locations / Scroll Down

### Header container
- **Background:** `#F5F5F5`
- **Shadow:** same Shadow/2xs
- **Padding:** `12px 0 0`
- **Gap:** `12px` (Status Bar → Info+Tabs)
- **Info+Tabs gap:** `4px` (tighter between Info and Tabs)

### Info row (collapsed bar)
- **Layout:** row, `alignItems: center`, stretch
- **Padding:** `0 16px 0 8px`
- **Back (Decoration left):** 32×32 px, chevron-left
- **Title block:** column, center, gap `-3px`, padding `0 0 2px 12px` (flex to fill)
  - **Channel name:** "Heading/Section" — Inter 500, 16px, lineHeight 1.5em, center, color `#1C1B20` (fill_4UK5OA)
  - **Subtitle:** "Body/Secondary" — Inter 400, 13px, letterSpacing ~0.77%, color `#8E8E93` (fill_LS6B89)
- **Avatar (right):** 36×36 px, **opacity 0** in Figma (invisible placeholder for balance); Avatar Round 36×36, bg `#E5E5E5`, initials 12.6px Inter 600

### Tabs
- Same as default: gap 20px, padding 0 16px; tab padding 8px 0 12px; indicator 2px `#0A0A0A`

---

## Design tokens summary

| Token            | Default (9812) | Expanded (9985) | Collapsed (9860) |
|------------------|----------------|-----------------|------------------|
| Header bg        | `#F5F5F5`      | `#262626`       | `#F5F5F5`        |
| Header height    | hug            | 320px           | hug              |
| Back button      | 32×32          | 32×32           | 32×32            |
| Avatar           | 100×100        | 320×320 (bg)    | 36×36 (opacity 0)|
| Channel name     | Heading/Page 20px, #0A0A0A | Heading/Section 16px, #FFF | Heading/Section 16px, #1C1B20 |
| Subtitle         | Body/Primary 14px, #A3A3A3 | Body/Primary 14px, #A3A3A3 | Body/Secondary 13px, #8E8E93 |
| Info row padding | 0 40px 0 8px  | 0 8px           | 0 16px 0 8px     |
| Info+Tabs gap    | 16px           | —               | 4px              |

---

## Note on state naming

- **Figma:** "Scroll Up" (9985) = user scrolled list up → header shows large 320px avatar.
- **Figma:** "Scroll Down" (9860) = user scrolled list down / compact bar.
- **Our spec:** "expanded" = default + 9985-style (large avatar visible); "collapsed" = 9860 (compact bar). Implementation may use two states (expanded vs collapsed) or three (default, expanded-with-big-avatar, collapsed) depending on whether we animate the 320px background avatar.
