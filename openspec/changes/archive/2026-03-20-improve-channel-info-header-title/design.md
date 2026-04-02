## Context

The `ChannelInfoHeader` currently lays out its back button (left), animated title (center), and channel ID (right) using three equal-width flex columns. In practice this makes the title area feel narrow, particularly when the header is collapsed and the title is rendered as a compact row.

The header’s expanded/collapsed transition is driven by scroll progress (`ChannelInfoScrollContext`), with expanded content height/opacity interpolated and a collapsed title row absolutely positioned in the center column.

## Goals / Non-Goals

**Goals:**
- Ensure the channel title area occupies at least 70% of the available header/screen width in both expanded and collapsed states.
- Keep the channel title text centered (no alignment change requested).
- Maintain a stable layout so the existing scroll-driven transition does not introduce visible jumps/flicker due to layout feedback loops.

**Non-Goals:**
- Change scroll thresholds, animation durations/easing, or the expanded/collapsed interpolation behavior.
- Change typography tokens (font sizes/colors/line heights) for the title/subtitle.
- Change back navigation behavior.

## Decisions

1. Fixed-width title container via layout decoupling
   - Decision: Change the header layout from “three flex columns” to “center title container + absolutely positioned left/right”.
   - Rationale: Using equal-width flex columns guarantees a narrow title region, while animating layout-affecting widths based on scroll can risk scroll feedback loops and jitter. Absolute positioning decouples the title width from the presence/absence of the channel ID and keeps the width constant across the transition.
   - Alternative: Use flex ratio adjustments (e.g. `flex: 1 / 2 / 1`) to reach 70% width. This was rejected because it still ties the center width to the right column’s reserved space and can be hard to guarantee once the ID text length varies.

2. Use a constant 70% width for both title representations
   - Decision: Apply the same “title container is at least 70% wide” rule to both:
     - the collapsed title row (single-line title/subtitle)
     - the expanded title block (name/subtitle within `ChannelInfoExpandedContent`)
   - Rationale: The requirement explicitly targets parity between collapsed and expanded states, and a single constant width rule avoids discontinuities during scroll.

3. Remove asymmetric padding from the header row
   - Decision: Set `infoRow` left/right padding to `0` and position the back and ID as absolutely positioned columns with their own insets.
   - Rationale: This keeps the title container centered relative to the device screen without needing a fixed pixel offset that could drift across platforms/rounding.

4. Keep scroll transition purely visual
   - Decision: Width and container positioning remain constant; the scroll-driven logic continues to animate only opacity/height/visibility for expanded vs collapsed layers.
   - Rationale: Minimizes risk of scroll desync and maintains smoothness.

## Risks / Trade-offs

- [Risk] Absolute left/right positioning could overlap the center title on very small devices.
  - Mitigation: Keep the title centered and ensure the center container uses `>= 70%` width while the back button remains constrained to 32x32; if needed, use z-index ordering so the back button remains interactable.

- [Risk] The channel ID text might collide visually with the expanded title on narrower widths.
  - Mitigation: Constrain the right column with minimal width (it already fades) and keep the title text centered within the 70% container; validate on the smallest supported handset.

