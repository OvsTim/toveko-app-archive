## Context

The `ReviewCard` component displays user reviews. Recently, the "К автору" (To the author) button was deleted. We need to restore this button and implement conditional logic to render different interaction elements based on the `providerSign` of the review. Specifically, we need to show a "Контакт:" (Contact:) field when the review comes from the provider "TO", and otherwise, restore the original behavior of displaying the "К автору" button, which opens the user's URL.

## Goals / Non-Goals

**Goals:**
- Restore the recently deleted "К автору" button on the `ReviewCard`.
- Implement conditional rendering logic based on `providerSign`.
- Display the "Контакт:" field exclusively for `providerSign === 'TO'`.
- Ensure the "К автору" button successfully opens the `userUrl` when pressed for all other providers.

**Non-Goals:**
- Redesigning the entire review card UI.
- Modifying data fetching or backend logic for reviews.
- Implementing new interaction tracking for these buttons.

## Decisions

1.  **Conditional Rendering in `ReviewCard`**: We will add a simple conditional block within the `ReviewCard` component (or its controller/helper if one exists, adhering to the Screen-Controller pattern if applicable to components, though usually it's for screens).
    -   *Rationale*: This is a UI-level presentation logic detail. It's best kept within the presentation component itself.
    -   *Alternative*: Processing this logic on the backend or in a data transformation layer. *Rejected* because this is purely presentational; the raw data should remain unchanged.

2.  **Restoring the Button Component**: We will revert to the previous implementation of the "К автору" button, likely involving a `TouchableOpacity` or a standard `Button` component that uses `Linking.openURL(userUrl)` (or whatever navigation mechanism was previously used).
    -   *Rationale*: Restoring known working code is safer and faster than rewriting it from scratch.

## Risks / Trade-offs

-   **Risk**: The required data (`providerSign`, `userUrl`, contact info) might not be consistently available in the review data payload.
    -   *Mitigation*: Implement fallback UI or safe accessors (optional chaining) to prevent crashes if data is missing. If `userUrl` is missing, the button might need to be disabled or hidden.
-   **Trade-off**: Adding conditional logic slightly increases the complexity of the `ReviewCard` component. However, this is minimal and necessary for the required feature.
