# Channels Screen — UI Specification

Based on Figma: [Товеко Новое](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/) — Screen 2.0 / Channels.

## Views

### 1. Default view (node 9782-2487)

- **Header**
  - Background: `#F5F5F5` (neutral.100), shadow 0px 1px 0px rgba(23,23,23,0.05)
  - Padding: 12px vertical, 16px horizontal; gap 12px between rows
  - Row 1 (Title + Profile): title "Каналы" (Heading/Page: 20px, 500, Inter), profile icon button (Ghost Muted, Mini) with Icon circle-user
  - Row 2: Search field — Small, placeholder "Поиск по названию", left icon search, border 1px #E5E5E5, borderRadius 8px, height ~36px
- **Content**
  - Scrollable list of Channel Cards
  - Container: padding left 16px, no horizontal padding on right (cards touch edge)
  - Gap between cards: divider 0.5px #E5E5E5 (bottom border of card content)

### 2. Search view (node 9782-5993)

- **Header**
  - Same background and shadow
  - Single row: Search field (State=Value, value e.g. "Хинкали") + right clear icon (Icon x) + "Отмена" button (Ghost, Small, right-aligned)
  - No title, no profile icon
- **Content**
  - Filtered list of Channel Cards (same as default)
  - If query has no results → show No results view

### 3. No results view (node 9782-6337)

- **Header**
  - Same as Search view (search field + Отмена)
- **Content**
  - Empty state: illustration/message "Ничего не найдено" (or equivalent)
  - Centered, secondary text style

## Channel Card (component 9782-1459)

- **Layout**: Row, padding left 16px, vertical padding 8px on avatar row; gap 6px between avatar and message block
- **Avatar** (left)
  - Size: 60×60 px, round (borderRadius 9999 or 30)
  - **Simple** (single place): background #E5E5E5, text color #0A0A0A (neutral.950). Letters: 2 chars, Inter 21px 600, center.
  - **Multi** (group): background #262626 (neutral.800), text color #FFFFFF. Same letter logic.
  - **Avatar letters**: From channel name — take first letter of first two words (if two words), uppercase; else first two characters of name, uppercase. Examples: "Сыроварня" → "СВ" (С+В from first two syllables? Design shows "СВ" for "Сыроварня" — so first letter + second letter of first word?), "Pro.Хинкали СПб" → "PX", "Кафе Веранда" → "КВ". Rule: **first letter of first word + first letter of second word**; if single word, **first two letters**. Normalize to 2 chars, uppercase.
- **Message block** (right, flex 1)
  - Border bottom: 0.5px #E5E5E5
  - Padding: 8px 16px 8px 4px (left 4 to align with gap)
  - **Title**: Channel name — Heading/Block (14px, 500), color primary
  - **Name + Review**: Location name (Body/Secondary), then preview text (Body/Secondary, truncated), color secondary/placeholder
  - **Right column**: Time (Body/Secondary) top-right; optionally **New Messages** badge — pill, background #262626, color #FFFFFF, UI Label/Medium 13px, padding 0 6px, height 20px, borderRadius 9999
- **Props**
  - `showCheck`: boolean — show checkmark (selected state); default false
  - `showName`: boolean — show location/subtitle; default true
  - `showCounter`: boolean — show unread count badge; default false

## Typography (Figma)

- **Heading/Page**: 20px, 500, lineHeight 1.2
- **Heading/Block**: 14px, 500, lineHeight ~1.29
- **Body/Secondary**: 13px, 400, lineHeight ~1.54, color secondary
- **UI Label/Medium**: 13px, 500

## Icons

- **Search**: left decoration in search field (9781:1442)
- **X (close)**: clear search (9781:1445)
- **Circle-user**: profile in header (9898:40291)

## Avatar letter algorithm

1. Trim channel name, split by spaces/periods.
2. If ≥2 segments: take first char of segment 1 + first char of segment 2.
3. Else: take first 2 chars of the single string (or first char twice if length 1).
4. Uppercase, limit to 2 characters.
5. For Cyrillic/Latin mix (e.g. "Pro.Хинкали") use same rule: first token "Pro" → P, second "Хинкали" or "СПб" → X or С → "PX" or "PС". Figma shows "PX" for "Pro.Хинкали СПб" — so second part is "Хинкали" (X). So split by space: ["Pro.Хинкали", "СПб"] → P + С = "PС"? Design says "PX". So maybe first letter of first word (P) and first letter of second word (С from СПб)? That would be PС. So perhaps "Pro.Хинкали" is one token and we take P and then Х from "Хинкали" — so "Pro.Хинкали СПб" → P + Х = "PX". Rule: **first character of the string (after trimming) + first character of the second "word" (after splitting by space)**. If one word only, first two letters. Implement: split(/\s+/) → if a[1], then (a[0][0] + a[1][0]).slice(0,2).toUpperCase(); else (a[0].slice(0,2)).toUpperCase().
</think>
Checking for existing icon files and creating the spec and components.
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>
Glob