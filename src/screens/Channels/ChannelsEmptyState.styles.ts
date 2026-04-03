import { StyleSheet } from 'react-native';
import { neutral, spacing, typography } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingHorizontal: spacing['4x'],
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing['2x'],
  },
  iconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 40,
    height: 40,
  },
  textBlock: {
    alignItems: 'center',
    gap: spacing['0.5x'],
  },
  title: {
    textAlign: 'center',
    color: neutral[400],
    fontSize: typography.fontSize.lg,
    lineHeight: 24,
  },
  subtitle: {
    textAlign: 'center',
    color: neutral[400],
    fontSize: 13,
    lineHeight: 20,
  },
});
