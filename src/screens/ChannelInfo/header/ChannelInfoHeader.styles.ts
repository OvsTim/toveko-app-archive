/** Figma 9812-3705 (default), 9860-130552 (collapsed). */
import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../../types/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F5',
    paddingBottom: spacing['1.5x'],
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 1,
  },
  /** Figma layout_VO1LTU: row, alignItems: flex-start, padding 0 16 0 8. */
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: 0,
    paddingRight: 0,
    justifyContent: 'center',
    position: 'relative',
  },
  /** Left column — holds the back button at top-left. */
  leftColumn: {
    position: 'absolute',
    left: spacing['2x'],
    top: 0,
    width: 32,
    height: 32,
    zIndex: 2,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backImage: {
    width: 32,
    height: 32,
  },
  /**
   * Center column — contains the animated expanded section and the absolute
   * collapsed title. minHeight: 32 ensures the title stays in-bounds when the
   * expanded section animates to height 0 (important on Android where overflow
   * clips absolutely positioned children).
   */
  centerColumn: {
    width: '70%',
    alignSelf: 'stretch',
    alignItems: 'stretch',
    minHeight: 32,
  },
  /** Collapsed channel title — absolute, fills the 32-px nav-bar height. */
  collapsedTitleRow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collapsedName: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    lineHeight: typography.lineHeight.xl,
    height: 24,
    color: '#1C1B20',
    textAlign: 'center',
  },
  collapsedSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: '#8E8E93',
    textAlign: 'center',
    marginTop: 2,
  },
  /** Figma Frame 12: fill × 32, row, justifyContent: flex-end, alignItems: center. */
  rightColumn: {
    position: 'absolute',
    right: spacing['4x'], // 16px from the screen edge
    top: 0,
    height: 32,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 1,
  },
  /** Body/Primary (#A3A3A3), right-aligned. */
  channelId: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.regular,
    lineHeight: 22,
    color: neutral[400],
    textAlign: 'right',
  },
});
