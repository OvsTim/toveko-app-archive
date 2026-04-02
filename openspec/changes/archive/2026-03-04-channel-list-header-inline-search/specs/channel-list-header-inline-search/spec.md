# Spec: Channel list header inline search

Purpose: Inline search in the Channels header with three animated states per Figma; scroll-to-hide when input empty; local filter on channel list; remove Channel Search screen.

Figma: [Товеко Новое (Copy)](https://www.figma.com/design/IcUduAzQJ0Llj2RmPtcyzr/) — nodes 9782-2488 (initial), 9782-2098 (on focus), 9782-5994 (on search).

---

## 1. Header container (all states)

- Background: `#F5F5F5`.
- Shadow: `0px 1px 0px 0px rgba(23, 23, 23, 0.05)`.
- Layout: column, gap **12px**, padding **12px 16px** (vertical 12, horizontal **16px**). So **16px** from screen left and **16px** from screen right for content.
- **Margins (all states):** Content SHALL be inset **16px** from screen left and **16px** from screen right (header padding). In focus/search state, the cancel zone (76px wide) sits at the content right edge, so the cancel button SHALL be **16px** from the screen right edge. The cancel button SHALL be **10px** from the search input’s right edge (margin or padding, not both).
- Safe area: top padding SHALL include device safe area inset top + 12px content padding.

---

## 2. State: Initial (Figma 9782-2488)

- **Structure:** Two rows. Row 1: Title + Profile. Row 2: Search field (placeholder only). Gap between rows **8px** (within content block below status bar).
- **Row 1 — Title + Profile:**
  - Layout: row, `justifyContent: space-between`, gap 8px, stretch.
  - Title: text "Каналы". Typography: **Heading/Page** — Inter, fontWeight 500, fontSize **20**, lineHeight **1.2em** (24px), letterSpacing -0.5%. Color `#1C1B20`. Title centered in remaining space (e.g. flex:1, center).
  - Profile: Icon button (Ghost Muted, Mini). Left icon: circle-user. Size: 32×32 touch target; icon ~15–20px. Right-aligned.
- **Row 2 — Search field:**
  - Search component: **Size Small, State Default**. Placeholder "Поиск по названию".
  - **Placeholder color:** `#A3A3A3`.
  - Field: height **36px** total. Padding **7.5px 4px 7.5px 8px** (top, right, bottom, left). Background `#FFFFFF`. Border **1px #E5E5E5**. Border radius **8px**.
  - **Margins:** search field starts **16px** from screen left (header content padding). From **screen right**, **76px** is reserved for the cancel button when in focus/search state.
  - Left decoration: Icon **search**, wrapper **20×20** px, icon **16×16** px. Gap between icon and text **6px**.
  - Placeholder typography: **Body/Secondary** — Inter 400, **13px**, lineHeight ~1.54, color **#A3A3A3**.

---

## 3. State: On focus (Figma 9782-2098)

- **Structure:** Single row only. No title row, no profile. Row: Search field (focused) + **10px spacer** + cancel zone (76px). The **10px spacer** SHALL be a dedicated view with **width: 10**, **minWidth: 10**, **flexShrink: 0** so it always keeps **exactly 10px** between the search input’s right edge and the cancel button. The search field width SHALL be **(content width − 76 − 10)** so the row does not overflow.
- **Search field:** Width = content width − 76 − 10 (so search + spacer + zone fit). Size Small, **State Active** (focused). Placeholder "Поиск по названию". Field: padding **2px 2px 2px 8px**, border **1px #D4D4D4**, radius 8px. Left icon: search, 16×16.
- **Отмена button — placement (Figma 9782-6338):**
  - Row **Search+Btn** has **gap: 10px** between Search and Button. Implement as a **10px spacer** between search and cancel zone.
  - **16px** from the cancel button’s right edge to the screen (header padding 16px).
  - Button: **padding 5.5px 0px** (vertical 5.5, horizontal 0). Variant Ghost, Size Small. Label "Отмена". Typography **UI Label/Medium** — Inter 500, **13px**, lineHeight ~1.38. Color **#0A0A0A**.

---

## 4. State: On search — value present (Figma 9782-5994)

- **Structure:** Same as On focus: single row, Search (with value) + **10px spacer** + cancel zone.
- **Search field:**
  - Size Small, **State Value**. Value text visible (e.g. "Хинкали").
  - Field: padding **2px 2px 2px 8px**. Border **1px #E5E5E5**. Border radius 8px. Background `#FFFFFF`.
  - Left: Icon search (20×20 wrapper, 16×16). Right: **Decoration right** — Icon **x** (clear), same wrapper size. Tapping clear sets value to "".
  - Value typography: **paragraph small/regular** — Inter 400, **14px**, lineHeight ~1.43, letterSpacing 0.5%, color `#0A0A0A`.
- **Отмена:** Same as On focus.

---

## 5. Transitions and animation

- **Initial → On focus:** When the search input receives focus, the header SHALL animate to On focus. The **title row** SHALL **collapse with animation**. The **search field width** SHALL **animate** from full content width to **(content width − 76 − 10)** (Animated API) so the 10px spacer and 76px cancel zone fit. The **"Отмена"** button SHALL **appear** with opacity 0→1 and **translateX from 66px to 0** so it slides in from the right and **stops 10px from the search input**. Transition ~200–300ms.
- **On focus → On search:** When the user types and value length > 0, header SHALL show value and clear icon; same layout, no structural change.
- **On search / On focus → Initial:** When the user blurs the input or taps "Отмена", the header SHALL **reverse** the animation (title row expands; search field width animates back to full; cancel button opacity and translateX animate back, then layout switches to Initial). Animated values SHALL be reset so the next focus plays the forward animation again. Optionally clear search query so list shows full channels.

---

## 6. Scroll behavior

- When **search query is empty**: the search row SHALL be eligible for collapse/hide on scroll (e.g. using existing delayed expand/collapse logic: expand when scrollY ≤ 20, collapse when scrollY ≥ 40, with ~1s delay before committing). When collapsed, height/opacity of search row SHALL animate to 0 (or minimal).
- When **search query is non-empty**: the search row SHALL NOT collapse on scroll; it SHALL remain visible regardless of scroll position.

---

## 7. Search filtering on channel list

- When **search query is empty**: the Channels list SHALL display the full channel list (no filtering).
- When **search query is non-empty**: the Channels list SHALL display only channels that match the query. Filtering SHALL be **local** (client-side), case-insensitive, matching against channel name, location name, and preview text, as in existing `filterChannels` in `channelList.ts`.
- The same data source and filter function SHALL be used (single source of truth). Controller SHALL expose `displayChannels` (filtered when query set, full list when empty) and `searchQuery` / `setSearchQuery`.

---

## 8. No Channel Search screen

- The app SHALL NOT expose a separate "Channel Search" screen or route. The Channels screen SHALL be the only screen for viewing and searching the channel list.
- Navigation to a route named `ChannelSearch` (or equivalent) SHALL be removed. The Channels header SHALL NOT navigate to another screen on search; it SHALL only focus the inline search input and show/hide Отмена per state.

---

## 9. Controller and screen

- **Controller:** `useChannelsController` (or the controller used by Channels screen) SHALL own: `searchQuery`, `setSearchQuery`, and `displayChannels` (derived: `filterChannels(channels, searchQuery)` when query non-empty, else full `channels`). It SHALL also expose focus/cancel behavior (e.g. blur and clear query on Отмена).
- **Screen:** Channels screen SHALL be presentational: it SHALL pass `displayChannels` to the list, pass `searchQuery`, `setSearchQuery`, and callbacks to the header, and SHALL pass scroll position so the header can apply scroll-to-collapse only when query is empty.

---

## 10. Empty state when filtering

- When the user has entered a non-empty search query and **no channels match**, the list area SHALL show an empty state (e.g. "Результатов нет" or "Ничего не найдено") instead of an empty list. When the query is empty or when there are matches, the list SHALL show the channels (full or filtered) and SHALL NOT show the empty-state message in place of the list.
