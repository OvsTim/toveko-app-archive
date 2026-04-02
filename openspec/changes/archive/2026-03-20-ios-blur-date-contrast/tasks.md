## 1. Implementation

- [x] 1.1 Confirm `Platform` is already imported in `ChannelDetailScreen.tsx`; add the import if missing
- [x] 1.2 Replace `overlayColor="#0000000A"` on the sticky header `BlurView` with `overlayColor={Platform.select({ ios: '#00000026', default: '#0000000A' })}`
- [x] 1.3 Replace `overlayColor="#0000000A"` on the section-footer `BlurView` with the same `Platform.select` value

## 2. Verification

- [x] 2.1 Run the app on an iOS simulator and confirm the date pill is visually distinct from the list background
- [x] 2.2 Run the app on an Android emulator and confirm the date pill appearance is unchanged

