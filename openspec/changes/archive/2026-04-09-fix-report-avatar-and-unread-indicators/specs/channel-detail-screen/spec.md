## MODIFIED Requirements

### Requirement: Floating scroll-to-latest control

Whenever the inverted reviews list is not at the latest edge, the screen SHALL show the floating scroll control.  
If unread display count is zero, the floating control with unread badge SHALL NOT reappear in this visit solely due to reverse scrolling away from the latest edge after unread has already been consumed.

#### Scenario: FAB does not return after unread fully consumed

- **GIVEN** unread display count reached zero in current channel visit
- **WHEN** the user scrolls away from latest edge and back
- **THEN** the right-side unread FAB (arrow + counter) is not shown again for this visit

### Requirement: Initial scroll to first unread below chrome

When opening Channel Detail with unread rows, initial alignment SHALL place both the inline divider `Непросмотренные отзывы` and the first unread row in the visible viewport, without clipping them above the top edge.

#### Scenario: Divider and first unread are visible on entry

- **GIVEN** the channel has unread reviews
- **WHEN** Channel Detail opens
- **THEN** the inline unread divider and the first unread review are both visible without requiring manual corrective scroll
