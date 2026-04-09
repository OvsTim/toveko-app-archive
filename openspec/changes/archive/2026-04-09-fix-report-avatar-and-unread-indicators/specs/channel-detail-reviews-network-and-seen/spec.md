## MODIFIED Requirements

### Requirement: Seen is batched and throttled

Local unread consumption in Channel Detail SHALL NOT start during programmatic initial unread positioning.  
Before initial alignment settles, the unread counter SHALL keep baseline value received at entry. After alignment finishes, unread consumption continues with existing one-by-one UI progression and existing network batching/throttling.

#### Scenario: Initial programmatic scroll does not consume unread

- **GIVEN** Channel Detail opens with unread reviews
- **WHEN** the screen performs initial programmatic scroll to first unread
- **THEN** visible-row callbacks during that positioning do not decrement unread counter
- **AND** unread counter starts decrementing only after initial positioning is complete
