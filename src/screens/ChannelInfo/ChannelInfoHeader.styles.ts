/** Figma 9812-3705: row padding 0 40 0 8; back 32×32; column(avatar 100, name+count gap 8); Heading/Page 20, Body 14 #A3A3A3. */
import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../types/theme';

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
    width: 24,
    height: 24,
  },
  infoColumn: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    gap: spacing['2x'],
  },
  nameBlock: {
    alignItems: 'center',
    gap: 2,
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
});
