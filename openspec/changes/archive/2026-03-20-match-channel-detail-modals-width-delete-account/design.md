## Context

`ChannelDetail` renders one or more modal dialogs for user actions. The current modal width inside `ChannelDetail` does not match the width used by the existing “Delete account” modal elsewhere in the app, which leads to inconsistent visual hierarchy and content alignment.

## Goals / Non-Goals

**Goals:**
- Make all modals rendered within `ChannelDetail` use the same effective content/container width as the “Delete account” modal.
- Keep the modals responsive and consistent across platforms (iOS/Android) using existing styling patterns.

**Non-Goals:**
- Changing modal copy, button ordering, or functionality.
- Introducing a new modal framework or external dependencies.
- Adding or changing any backend/API behavior.

## Decisions

1. Reuse the existing width source-of-truth from the “Delete account” modal
   - Instead of duplicating pixel values, prefer referencing the same constant/style approach already used by the delete-account modal (or extracting it into a shared style helper if it doesn’t exist yet).

2. Apply the width at the modal container/content level
   - Set the width on the modal’s outer container or content wrapper (whichever is responsible for sizing in this codebase) so that internal spacing/layout stays unchanged.

3. Keep the change scoped to `ChannelDetail`
   - Only update styles/components used by the `ChannelDetail` modals, even if the shared modal component is reused.

## Risks / Trade-offs

- [Risk] Hard-coded width could look cramped on very small devices.
  - [Mitigation] Use the same sizing approach as the delete-account modal (whatever it uses today: fixed width, `maxWidth`, or percent-based constraints).
- [Risk] Multiple modal variants in `ChannelDetail` might use different wrappers.
  - [Mitigation] Enumerate all modal instances in the `ChannelDetail` screen and apply the width consistently to each relevant container.

