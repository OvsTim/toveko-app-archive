## Context

The channel detail screen renders date separator pills using `BlurView` (`@sbaiahmed1/react-native-blur`). Both the sticky header pill and the per-section footer pill share the same props: `blurType="light"`, `blurAmount={100}`, `overlayColor="#0000000A"`.

On iOS, `blurType="light"` produces a near-white frosted-glass effect. Combined with the 4% black overlay (`#0000000A`), the pill is visually indistinguishable from the white list background (`#FFFFFF`). On Android the blur renders differently and already has adequate contrast.

The text color is `neutral[500]` (`#737373`) — visible on its own but undermined when the pill background blends into the page background.

## Goals / Non-Goals

**Goals:**
- Make the date pill visually distinct from the background on iOS by increasing the overlay opacity
- Keep Android appearance exactly as it is
- Minimal, localised change — no component extraction or prop drilling

**Non-Goals:**
- Dark mode support (app does not support dark mode yet)
- Changing `blurAmount`, `blurType`, or text colour
- Making the pill a solid background instead of blur

## Decisions

### Use `Platform.select` for the `overlayColor` prop

Set `overlayColor` inline via `Platform.select`:

```tsx
overlayColor={Platform.select({ ios: '#00000026', default: '#0000000A' })}
```

`#00000026` is ~15% black opacity — enough to create a subtle but clear separation from the white background without making the pill look heavy or opaque.

**Alternatives considered:**
- `Platform.OS === 'ios'` ternary — equivalent, but `Platform.select` is more idiomatic for multi-platform value selection.
- Extracting a shared `DatePill` component — over-engineering for a two-line colour tweak; do not do this.
- Changing `blurType` to `"dark"` on iOS — too heavy a change; affects blur colour not just contrast.
- Adding a `borderWidth`/`borderColor` to the pill — extra visual noise; overlay is the right lever.

### Change both `BlurView` usages in the same file

Both the sticky pill (top) and the section-footer pill share the same visual contract and both suffer the same problem. Fixing one and not the other would leave an inconsistent experience.

## Risks / Trade-offs

- [Risk: value too strong] → A very opaque overlay could look dark on content-heavy sections. `#00000026` (15%) is conservative; verify visually on device.
- [Risk: future theme changes] → If a dark mode or theme system is added later, the hardcoded `'#00000026'` will need revisiting. Acceptable for now given the scope.

## Migration Plan

1. Add `import { Platform } from 'react-native'` to `ChannelDetailScreen.tsx` (if not already present).
2. Replace `overlayColor="#0000000A"` on both `BlurView` instances with `overlayColor={Platform.select({ ios: '#00000026', default: '#0000000A' })}`.
3. Run on iOS simulator and physical device to verify contrast.
4. Confirm Android is unchanged.
