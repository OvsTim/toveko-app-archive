import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing['6x'],
  },
  emptyText: {
    textAlign: 'center',
    color: colors.text.teritary,
  },
  errorPadding: {
    padding: spacing['4x'],
  },
  retryLink: {
    color: '#007AFF',
    marginTop: spacing['2x'],
  },
});
