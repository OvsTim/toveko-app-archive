import { StyleSheet } from 'react-native';
import { colors, spacing, radius, typography, neutral } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  listContent: {
    paddingBottom: spacing.xl,
  },
  emptyListContent: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing['6x'],
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: typography.fontFamily.default,
    fontSize: 14,
    lineHeight: 20,
    color: neutral[400],
  },
  loadingCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  errorMessage: {
    marginBottom: spacing['3x'],
  },
  retryLink: {
    color: '#007AFF',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    padding: spacing['5x'],
  },
  modalBody: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    marginBottom: spacing['4x'],
  },
  modalButton: {
    alignSelf: 'flex-end',
  },
});
