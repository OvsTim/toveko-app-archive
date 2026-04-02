## Context

Currently, `TextInput` components in the application, such as the reusable `Input` component (`src/components/Input/Input.tsx`), hardcode their `selectionColor` and `cursorColor` properties to `#000000` (black). This causes poor visibility and visual disharmony, especially in varying UI states or contrast needs. The goal is to update these instances to use a light gray color globally.

## Goals / Non-Goals

**Goals:**
- Improve text input cursor and selection visibility.
- Change the hardcoded `selectionColor` and `cursorColor` properties to a standard light gray color across `TextInput` usages (especially the shared `Input` wrapper and standalone ones like `ChannelsHeader.tsx`).

**Non-Goals:**
- Modifying other text styles or input behaviors (e.g., fonts, borders).
- Introducing a new complex theming engine just for this change.

## Decisions

- **Decision 1:** Update the `selectionColor` and `cursorColor` values in `src/components/Input/Input.tsx` to `"#A0A0A0"` (light gray) instead of `#000000`.
- **Decision 2:** Ensure any other standalone `TextInput` components (such as in `src/screens/Channels/ChannelsHeader.tsx`) also receive `selectionColor="#A0A0A0"` and `cursorColor="#A0A0A0"` to maintain visual consistency.
- **Alternative Considered:** Creating a global theme variable. We decided against a full theming refactor right now, keeping the scope isolated to fixing the hardcoded color values.

## Risks / Trade-offs

- **Risk:** Light gray might have low contrast on a white background if made too light. 
  - *Mitigation:* We will use `"#A0A0A0"`, which generally has a well-balanced visual presence as a selection and cursor color, but can be adjusted if it doesn't contrast enough.
