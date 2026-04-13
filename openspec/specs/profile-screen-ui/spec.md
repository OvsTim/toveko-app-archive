## Purpose

Define and formalize requirements for `profile-screen-ui` behavior in the mobile application.

## Requirements

Design reference: Figma [Товеко Новое](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/) (nodes 9782-6508, 9783-2300) and design screenshots (Profile screen + logout confirmation modal) for canonical copy and layout.

UI details (from design screenshots):

**Profile screen**
- **Header:** Back arrow (left), title **«Профиль»** (center). Style consistent with Channels/Channel Search (neutral.100, shadow, safe area).
- **Content (white background):** Three rows, label left / value right, separated by thin gray horizontal dividers:
  - **Логин** — value: user login (e.g. email)
  - **ID аккаунта** — value: account ID (e.g. "17")
  - **ID клиента** — value: client ID (e.g. "20")
- **Logout button:** Single button at bottom: label **«Выйти»**, light red background, darker red text, rounded corners.

**Logout confirmation modal**
- **Title:** «Выйти из аккаунта?»
- **Body:** «После выхода вы не будете получать уведомления о новых отзывах.»
- **Buttons (horizontal):** **«Отменить»** (left) — white background, black text; **«Подтвердить»** (right) — dark gray/black background, white text. Modal dismissible via Cancel or backdrop.


### Requirement: Profile screen header styling

The Profile screen SHALL use the same header styling as the Channels and Channel Search screens. The header SHALL have background `#F5F5F5` (neutral.100), shadow 0px 1px 0px rgba(23,23,23,0.05), and SHALL respect safe area insets for the top padding. The header SHALL display a title consistent with the design (e.g. "Профиль"). The Profile screen SHALL NOT use the default stack header appearance that differs from Channels/Channel Search.

#### Scenario: Header matches app style

- **WHEN** the user is on the Profile screen
- **THEN** the header background, shadow, and top padding match the Channels and Channel Search headers

#### Scenario: Title visible in header

- **WHEN** the user is on the Profile screen
- **THEN** the header shows the Profile screen title (e.g. "Профиль") in the same style as other screen titles

### Requirement: Profile screen content and data

The Profile screen SHALL display profile (or user) data and a logout button as in Figma (node 9782-6508). The layout, fields, and visual hierarchy SHALL follow the design. Data SHALL be supplied by the screen controller (e.g. from store or API); the screen component SHALL only present the data and SHALL NOT fetch or mutate it.

#### Scenario: Profile data is shown

- **WHEN** the user opens the Profile screen and data is available
- **THEN** the screen displays three rows: Логин (value), ID аккаунта (value), ID клиента (value), with gray dividers between rows

#### Scenario: Logout button is available

- **WHEN** the user is on the Profile screen
- **THEN** a «Выйти» button is visible at the bottom with light red background and darker red text, tappable

### Requirement: Logout opens confirmation modal

Tapping the logout button SHALL open a confirmation modal. The user SHALL NOT be logged out immediately; the modal SHALL offer explicit confirm and cancel actions per Figma (node 9783-2300).

#### Scenario: Tap logout shows modal

- **WHEN** the user taps the «Выйти» button on the Profile screen
- **THEN** a modal is displayed with title «Выйти из аккаунта?», body «После выхода вы не будете получать уведомления о новых отзывах.» and buttons «Отменить» and «Подтвердить»

#### Scenario: Cancel dismisses modal

- **WHEN** the user taps cancel (or dismisses the modal) in the logout confirmation modal
- **THEN** the modal is closed and the user remains on the Profile screen and remains logged in

#### Scenario: Confirm performs logout

- **WHEN** the user taps the confirm action in the logout confirmation modal
- **THEN** the app performs logout (e.g. clears session and navigates to Auth) and the modal is closed

### Requirement: Profile screen and controller

The Profile screen SHALL follow the Screen–Controller pattern. A dedicated controller hook (e.g. `useProfileController`) SHALL own profile data (or loading/error state), logout modal visibility, and actions (show modal, hide modal, confirm logout). The Profile screen component SHALL be presentational and SHALL only consume the controller and render layout, data, logout button, and confirmation modal.

#### Scenario: Controller owns state and actions

- **WHEN** the Profile screen is implemented
- **THEN** the controller provides profile data, logout modal visibility, and handlers for opening/closing the modal and confirming logout; the screen component does not hold modal or logout state

### Requirement: Logout confirmation modal content and styling

The logout confirmation modal SHALL match the design in Figma (node 9783-2300) for content, button labels, and layout. The modal SHALL be dismissible (e.g. cancel button or backdrop) without logging out.

#### Scenario: Modal matches design

- **WHEN** the logout confirmation modal is visible
- **THEN** it shows title «Выйти из аккаунта?», body «После выхода вы не будете получать уведомления о новых отзывах.»; «Отменить» (left, white/black) and «Подтвердить» (right, dark/white); modal is dismissible by Cancel or backdrop

Design references:

- **Screenshots:** Profile screen and logout modal PNGs — canonical copy and layout (see UI details above).
- **Figma:** [Profile 9782-6508](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9782-6508), [Modal 9783-2300](https://www.figma.com/design/yVqA2HQRluFkOUqFdVD1yW/?node-id=9783-2300).
- **Header:** Same as Channels/Channel Search (neutral.100, shadow, safe area, title «Профиль»).
