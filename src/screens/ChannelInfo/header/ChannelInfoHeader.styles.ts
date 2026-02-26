/** Figma 9812-3705 (default), 9860-130552 (collapsed). */
import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../../types/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F5F5',
    paddingTop: spacing['3x'],
    paddingBottom: spacing['4x'],
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 1,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: spacing['2x'],
    paddingRight: spacing['10x'],
  },
  collapsedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing['2x'],
    paddingRight: spacing['4x'],
  },
  backButtonWrap: {
    width: 32,
  },
  backButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backImage: {
    width: 36,
    height: 36,
  },
  infoColumn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing['2x'],
  },
  nameBlock: {
    alignItems: 'center',
    gap: spacing['2x'],
  },
  name: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.medium,
    lineHeight: 24,
    color: neutral[950],
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: neutral[400],
    textAlign: 'center',
  },
  /** Top 16+insets, right 16 – channel ID in header corner */
  idPosition: {
    position: 'absolute',
    right: spacing['4x'],
  },
  channelId: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.regular,
    lineHeight: 22,
    color: neutral[400],
    textAlign: 'right',
  },
  collapsedTitleBlock: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['3x'],
  },
  collapsedName: {
    fontSize: 16,
    fontWeight: typography.fontWeight.medium,
    lineHeight: 24,
    color: '#1C1B20',
    textAlign: 'center',
  },
  collapsedSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: '#8E8E93',
    textAlign: 'center',
  },
  collapsedAvatarSpacer: {
    width: 36,
    height: 36,
  },
});
