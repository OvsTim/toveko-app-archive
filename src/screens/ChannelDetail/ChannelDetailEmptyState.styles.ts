import { StyleSheet } from 'react-native';
import { neutral, spacing } from '../../types/theme';

/** Figma 9877-39528: Wrapper > Container > Title+Text. Column center, gap 8px, padding 0 16px. */
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingHorizontal: spacing['4x'],
    gap: spacing['2x'],
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing['0.5x'],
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
  iconPlaceholder: {
    backgroundColor: neutral[300],
    borderRadius: 8,
  },
  title: {
    textAlign: 'center',
  },
});
