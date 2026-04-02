# Modal buttons on small screens – proposal

## Why

On small iPhones (e.g. SE 2nd gen, 375 pt wide), modal dialogs can extend beyond the visible width and their action buttons get cropped horizontally. Users cannot reliably tap “Да”/“Нет” or “Cancel”/“Confirm”, which blocks core flows (e.g. confirm navigation, logout). Fixing this ensures modals and their buttons stay fully visible and tappable on all supported screen widths.

## What Changes

- Ensure modal card and button row fit within the viewport **width** on small/narrow screens (e.g. iPhone SE 2nd gen). Card SHALL use a width constraint (e.g. maxWidth or percentage) derived from window dimensions so the card is never horizontally clipped.
- Ensure the action button row does not overflow the card width: relax or remove fixed `minWidth` on buttons so they share space within the card on narrow screens.
- Apply the same behavior to all app modals that use a card + action buttons (ReviewCardButtons confirm modal, ProfileScreen logout modal). No new modal types; only layout/sizing adjustments.
- No change to modal copy, actions, or visual design beyond what’s needed to prevent horizontal cropping.

## Capabilities

### New Capabilities

- `modal-buttons-small-screens`: Modals and their action buttons remain fully visible and tappable on small screen **widths** (reference device: iPhone SE 2nd gen). Card width is constrained to the viewport; button row fits within the card and is not cropped.

### Modified Capabilities

- (none)

## Impact

- **ReviewCardButtons** (`src/components/ReviewCardButtons/`): confirm modal (Нет/Да) – styles in `ReviewCardButtons.styles.ts` (modalBackdrop, modalCard, modalContent, modalButtons). Ensure card uses maxWidth from dimensions.
- **ProfileScreen** (`src/screens/Profile/`): logout modal – styles in `ProfileScreen.styles.ts` (modalBackdrop, modalCard, modalButtons, modalButtonCancel, modalButtonConfirm). Buttons use `minWidth: 120`; relax or remove on narrow widths so the row fits.
- No API or dependency changes. Use `useWindowDimensions` for card maxWidth and optional button sizing.
