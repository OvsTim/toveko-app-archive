## Context

The channels screen and channel search results use a reusable channel card item, and its current UI structure is behind the latest Figma layout for `Screen 2.0 / Channels / Several / Default` and `Channel List`. The updated design keeps each row focused on avatar, channel name, and optional unread counter, and removes the secondary description line.

The change is UI-only and stays within the existing channels feature, including the search flow. No API contracts, data models, or navigation contracts are changed by this refactor.

## Goals / Non-Goals

**Goals:**
- Align channel item structure and spacing with the current Figma channel list/card variants.
- Apply the same channel item visual rules in channel search results so entries are consistent across discovery and main list contexts.
- Remove description/subtitle rendering from the channel item.
- Standardize channel name rendering so typography and available width match the new row composition.
- Standardize unread counter badge placement and sizing for items with unread messages.
- Ensure unread counter text is fully readable (no ellipsis) for one-digit, two-digit, and three-digit values.
- Update avatar sizing across simple and multi variants while keeping existing avatar logic unchanged.
- Keep the refactor isolated so list/search behavior, selection, and data loading remain unchanged.

**Non-Goals:**
- Changing channel sorting, filtering, or pagination behavior.
- Introducing new channel metadata fields from backend.
- Reworking channels screen header, profile actions, or non-item layout blocks.
- Changing avatar selection/fallback logic, avatar data mapping, or avatar data sources.
- Implementing a new avatar image pipeline or changing existing API responses.

## Decisions

1. Keep a single reusable channel item component with prop-driven variants.
   - Decision: Continue using one item surface with a variant/input model that toggles simple vs multi visual differences.
   - Rationale: Avoids duplicated rendering logic and keeps list performance and maintenance predictable.
   - Alternative considered: Separate components per variant. Rejected because it duplicates shared row structure and increases drift risk.

2. Remove the description slot at component level, not just hidden in one screen.
   - Decision: Eliminate description row/prop from the shared item API for this list context.
   - Rationale: Prevents accidental reintroduction and guarantees the component contract matches current requirements.
   - Alternative considered: Keep prop but leave unused. Rejected because dead API surface creates ambiguity for future updates.

3. Define explicit layout tokens for row internals and reuse them across list and search consumers.
   - Decision: Use explicit constants/styles for item width, left padding, avatar size, content paddings, and right badge column alignment based on the Figma card.
   - Rationale: Makes visual changes auditable and avoids ad-hoc inline adjustments in list/search render code.
   - Alternative considered: Derive from existing mixed styles. Rejected due to higher regression risk and lower readability.

4. Treat unread badge as optional UI state derived from unread count.
   - Decision: Show badge only when unread count is positive; otherwise render the name row without right-column badge content.
   - Decision: Badge width/padding rules must guarantee full rendering of one-digit, two-digit, and three-digit counter text without replacing digits with ellipsis.
   - Rationale: Matches design variants and prevents unnecessary layout noise for read channels.
   - Alternative considered: Always reserve badge space. Rejected because it does not reflect the intended variant behavior and wastes horizontal space.

5. Keep avatar logic untouched and change size tokens only.
   - Decision: Preserve existing avatar data source behavior, fallback rules, and rendering branches; update only avatar size values required by the new card.
   - Rationale: Meets design needs with minimal risk by avoiding behavioral changes in avatar logic.
   - Alternative considered: Refactor avatar rendering logic together with sizing updates. Rejected as unnecessary scope expansion.

## Risks / Trade-offs

- [Row text truncation differences on small widths] -> Validate one-line truncation and ellipsis behavior across representative long channel names.
- [Variant mapping drift between design and data flags] -> Add a clear mapping layer from channel data to UI variant props and cover with component tests.
- [Visual regressions in channels search results after shared item changes] -> Verify list and search consumers in the same pass and add/update snapshots for both surfaces.
- [Badge alignment differences between iOS and Android text metrics] -> Verify unread badge vertical centering on both platforms and adjust line-height/padding tokens if needed.
- [Unread digits clipped or replaced by ellipsis in badge] -> Define explicit badge min-width/padding and disable truncation so one-digit, two-digit, and three-digit counters remain fully readable.
