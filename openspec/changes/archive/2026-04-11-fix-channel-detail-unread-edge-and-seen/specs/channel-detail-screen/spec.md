# Delta: Channel Detail Screen

### Requirement: First-unread programmatic scroll does not masquerade as newest edge

When the controller performs a **programmatic** scroll to the first unread row (`scrollToLocation` toward first unread), the scroll completion handler SHALL NOT apply the same «reached newest edge → finalize unread + seen» path as for user-driven or scroll-to-latest navigation. After this scroll, `atNewestListEdge` SHALL be false while unread remain, so the floating unread control and strip can appear per existing visibility rules.

#### Scenario: FAB can show after opening to first unread

- **GIVEN** the channel has unread reviews and initial scroll targets the first unread row
- **WHEN** programmatic positioning completes
- **THEN** the UI does not treat the position as «caught up at newest» solely because of that programmatic scroll event
