# Channels Screen Header

## ADDED Requirements

### Header states

- **Collapsed (initial):** When the channel list is at or near the top (scroll offset below a small threshold), the header SHALL show:
  - Centered title: "Каналы"
  - Profile button (right)
  - No search row.

- **Expanded (on scroll):** When the user has scrolled the channel list down (scroll offset above the threshold), the header SHALL show:
  - Same title row and profile button as collapsed.
  - Search row below: placeholder "Поиск по названию", left search icon; tap navigates to Channel Search (unchanged behaviour).

### Scroll threshold

- The threshold SHALL be a small positive value (on the order of tens of pixels) so the search appears shortly after the user starts scrolling.
- The same threshold SHALL be used to show and hide the search row (no hysteresis required).

### Visual and a11y

- Collapsed and expanded header SHALL use the same background, shadow, and safe area as the current Channels header.
- Search row SHALL retain existing styling (height, border, radius, placeholder text).
- Search control SHALL remain accessible (e.g. accessibilityRole="button") when visible.

### Mock data

- The channels list SHALL include enough mock items that the list is scrollable on typical phone screens, so the scroll-to-reveal behaviour can be verified without real backend data.
