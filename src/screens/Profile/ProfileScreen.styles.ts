import { StyleSheet } from 'react-native';
import { neutral, spacing, radius, typography, colors } from '../../types/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing['4x'],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing['3x'],
    paddingHorizontal: 0,
  },
  rowLabel: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.primary,
  },
  rowValue: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    flex: 1,
    textAlign: 'right',
    marginLeft: spacing['2x'],
  },
  divider: {
    height: 1,
    backgroundColor: neutral[200],
  },
  logoutWrap: {
    padding: spacing['4x'],
    paddingBottom: spacing['6x'],
  },
  logoutButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: radius.l,
    paddingVertical: spacing['3x'],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  logoutButtonText: {
    fontSize: typography.fontSize.md,
    fontFamily: typography.fontFamily.medium,
    color: '#DC2626',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  modalCard: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    padding: spacing['5x'],
  },
  modalTitle: {
    fontSize: typography.fontSize.lg,
    fontFamily: typography.fontFamily.medium,
    color: neutral[950],
    marginBottom: spacing['2x'],
  },
  modalBody: {
    fontSize: typography.fontSize.md,
    lineHeight: typography.lineHeight.md,
    color: colors.text.secondary,
    marginBottom: spacing['5x'],
  },
  modalButtons: {
    flexDirection: 'row',
    gap: spacing['2x'],
  },
  modalButtonCancel: {
    flex: 1,
    minWidth: 120,
    backgroundColor: colors.border.default,
    borderColor: colors.border.default,
  },
  modalButtonConfirm: {
    flex: 1,
    minWidth: 120,
  },
});
