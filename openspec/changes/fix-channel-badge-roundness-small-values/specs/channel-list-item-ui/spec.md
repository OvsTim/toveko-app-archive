## MODIFIED Requirements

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
