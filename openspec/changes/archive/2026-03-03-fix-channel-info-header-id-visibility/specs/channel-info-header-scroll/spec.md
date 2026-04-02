## MODIFIED Requirements

### Requirement: Channel ID fades with expanded section

WHEN the user scrolls within the collapse range and the channel has an ID, the channel ID visibility SHALL fade in and out with the expanded section (for example, opacity tied to scroll progress). The channel ID MUST NOT remain visible after collapse starts because of delayed state commits, and it MUST NOT appear late when expansion starts. The channel ID SHALL NOT be mounted or unmounted solely because a delayed threshold state was crossed.

#### Scenario: Channel ID hides immediately on collapse start
- **WHEN** the user starts scrolling down from the top and header collapse begins
- **THEN** channel ID opacity starts decreasing immediately with collapse progress and does not remain fully visible for delayed state timing

#### Scenario: Channel ID shows immediately on expand start
- **WHEN** the user scrolls back up and header expansion begins
- **THEN** channel ID opacity starts increasing immediately with expansion progress and does not wait for delayed state timing
