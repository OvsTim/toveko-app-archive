## Purpose

Define consistent channel item UI behavior and spacing for both the main channels list and channel search results.
## Requirements
### Requirement: Channel item structure is unified across list and search
The system SHALL use the same channel item visual structure in the main channels list and in channel search results.  
Each item SHALL render a single-row layout composed of avatar, channel name area, and optional unread counter area.  
The item row layout SHALL match Figma node `11189:6959` spacing rules, refined by channel card nodes `11189:5317` and list frame `11189:4822` where applicable:
- outer row: horizontal gap `6px`, left padding `16px`, fixed width `360` at design reference,
- avatar wrapper: vertical padding `8px`,
- message/content container: padding `8px 16px 8px 4px`,
- title row: horizontal gap `10px` between title block and right column,
- right column: fixed width `26px`, bottom padding `2px`, trailing alignment for the unread stack.
The item SHALL NOT render a description/subtitle line in either surface.

#### Scenario: Main channels list renders updated item structure
- **WHEN** the user opens the channels screen
- **THEN** each channel row uses the updated single-row structure with no description/subtitle text

#### Scenario: Channel search renders updated item structure
- **WHEN** the user searches channels and result rows are shown
- **THEN** each result row uses the same updated single-row structure with no description/subtitle text

### Requirement: Channel name presentation follows updated design rules
The system SHALL render the channel name using the updated typography and spacing defined by the approved Figma channel card nodes (`11189:4796`, `11189:5945`).  
The channel name SHALL be vertically centered in the row content area and SHALL preserve one-line readability with truncation behavior for long names.

#### Scenario: Long channel name in channels list
- **WHEN** a channel in the main list has a long name that exceeds available width
- **THEN** the name is shown as a single line with truncation, without overlapping avatar or unread badge areas

#### Scenario: Long channel name in channel search results
- **WHEN** a channel search result has a long name that exceeds available width
- **THEN** the name is shown as a single line with truncation, matching the same behavior as the main channels list

### Requirement: Channels list passes API unread count into each row
The Channels list SHALL set each displayed row’s unread presentation from the corresponding channel list API item’s `unreadCount` field. When `unreadCount` is `0`, the row SHALL behave the same as when the count is absent (no unread indicator). When `unreadCount` is greater than zero, the row SHALL pass that numeric value into the shared channel row component used for the list.

#### Scenario: Channel with positive unread count
- **WHEN** the API returns a channel with `unreadCount` greater than zero
- **THEN** that row shows the unread indicator with the same integer value (subject to display caps defined in the unread badge requirement)

#### Scenario: Channel with zero unread
- **WHEN** the API returns a channel with `unreadCount` equal to zero
- **THEN** that row does not show the unread indicator

### Requirement: Unread counter badge matches Figma channel card indicator
When the unread indicator is shown, its structure SHALL match Figma node `11189:5317` (and list context `11189:4822`): a dark badge with centered label and a soft white glow layer behind the badge (white fill, rounded rect, blur ~5.2, positioned behind the badge as in the file). The badge SHALL use fill `#262626`, height `20`, horizontal padding `6`, and fully rounded corners (`borderRadius` equivalent to `9999`). The badge container SHALL enforce a minimum width of `20` so single-digit values render as visually round badges, while two-digit and larger display values keep the expected pill shape. Label typography SHALL match **UI Label/Medium**: Inter medium (500), `13`px size, line height ~`18`px, label color `#FFFFFF`. For values greater than `99`, the label MAY show `99+` while preserving legibility inside the badge. When unread count is zero or absent, the unread badge SHALL NOT be rendered.

#### Scenario: Channel row with unread messages
- **WHEN** a channel row is rendered with a positive unread count
- **THEN** the row shows the unread stack (glow + badge) in the right column with centered counter text and spacing that matches the referenced Figma nodes

#### Scenario: Glow and badge stack
- **WHEN** a row renders the unread indicator
- **THEN** the glow layer sits visually behind the badge without clipping the counter text

#### Scenario: Single-digit values render as round badges
- **WHEN** unread counters with one-digit values are rendered
- **THEN** each badge is visually round with centered text in both channels list and channel search rows

#### Scenario: One- and two-digit values remain readable
- **WHEN** unread counters with one-digit and two-digit values are rendered
- **THEN** badge text shows full numeric values without ellipsis in both channels list and channel search rows

#### Scenario: Large unread values
- **WHEN** `unreadCount` is greater than `99`
- **THEN** the badge shows `99+` (or equivalent) without ellipsis on partial digits and remains readable

#### Scenario: Channel row without unread messages
- **WHEN** a channel row is rendered with unread count equal to zero or missing
- **THEN** the row does not show the unread badge and keeps stable row alignment

### Requirement: Title area does not overlap the unread column
The channel name SHALL truncate within the title region reserved in the message row so that glyphs do not render on top of the unread pill or its glow. On the `360` reference layout, the title frame width SHALL align with Figma (`248` for the title region alongside a `26`-wide trailing column). On other widths, the layout SHALL preserve the same separation intent (fixed trailing column width for alignment plus a flexing or capped title region that ends before the pill stack).

#### Scenario: Long channel name with unread indicator
- **WHEN** the channel name exceeds the available title width and unread is shown
- **THEN** the name ellipsizes without overlapping the unread pill

#### Scenario: Long channel name without unread indicator
- **WHEN** the channel name exceeds the available width and unread is not shown
- **THEN** the name uses the expanded horizontal space appropriately and still ellipsizes at one line as today

### Requirement: Avatar sizing is updated without avatar logic changes
The system SHALL apply updated avatar size dimensions from the approved channel card variants in both main channels list items and channel search result items.  
The system SHALL NOT change avatar selection logic, fallback logic, or initials rendering logic as part of this change.

#### Scenario: Simple variant applies new avatar size
- **WHEN** a simple variant channel row is rendered
- **THEN** the avatar uses the updated size dimensions and keeps the pre-existing avatar logic behavior

#### Scenario: Multi variant applies new avatar size
- **WHEN** a multi variant channel row is rendered
- **THEN** the avatar uses the updated size dimensions and keeps the pre-existing avatar logic behavior

