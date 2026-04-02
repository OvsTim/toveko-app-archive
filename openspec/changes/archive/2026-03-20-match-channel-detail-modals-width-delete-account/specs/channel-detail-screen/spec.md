## ADDED Requirements

### Requirement: ChannelDetail modal width matches delete account modal
All modal dialogs rendered within the `ChannelDetail` screen SHALL use the same effective content/container width as the existing “Delete account” modal.

#### Scenario: Modal width consistent across ChannelDetail modals
- **WHEN** the user opens `ChannelDetail` and an action modal is rendered within the screen
- **THEN** the modal’s content/container width SHALL match the “Delete account” modal width so titles, body text, and action buttons align consistently

#### Scenario: No unintended layout change besides width
- **WHEN** the modal content is rendered inside `ChannelDetail`
- **THEN** the modal layout SHALL remain functionally identical (no changes to copy, ordering, or action behavior) and only width/sizing differs to match the delete-account modal

