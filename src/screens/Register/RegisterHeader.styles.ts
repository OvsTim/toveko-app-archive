import { StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography } from '../../types/theme';

/** Same styling as ProfileHeader for consistency. */
export const styles = StyleSheet.create({
  header: {
    backgroundColor: neutral[100],
    paddingVertical: spacing['3x'],
    paddingHorizontal: spacing['2x'],
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 0,
    elevation: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: radius.s,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageTitle: {
    fontSize: typography.fontSize.xl,
    lineHeight: typography.lineHeight.xl,
    fontFamily: typography.fontFamily.medium,
    color: neutral[950],
  },
  spacer: {
    width: 32,
  },
});
