/** Figma 9855-46975: Button Set. column gap 4px; first row: 2 buttons gap 4px; second row: 1 button. Each: height 40, borderRadius 8, fill rgba(38,38,38,0.5), UI Label/Large 14px #FFF. */
/** Confirm modals: Figma 9855-47497 (Перейти к отзыву?), 9905-40582 (Перейти к автору?) – Alert Dialog, 280px, padding 16/20/20, radius 12. */
import { StyleSheet } from 'react-native';
import { neutral, radius, spacing, typography } from '../../types/theme';

const BUTTON_HEIGHT = 40;
const BORDER_RADIUS = 8;
const BUTTON_BG = 'rgba(38, 38, 38, 0.5)';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    gap: 4,
  },
  button: {
    flex: 1,
    height: BUTTON_HEIGHT,
    borderRadius: BORDER_RADIUS,
    backgroundColor: BUTTON_BG,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  buttonFull: {
    height: BUTTON_HEIGHT,
    borderRadius: BORDER_RADIUS,
    backgroundColor: BUTTON_BG,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  buttonArrow: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
  },
  buttonText: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.medium,
    fontSize: 14,
    lineHeight: 18,
    color: '#FFFFFF',
  },
  // Confirm modal (Figma Alert Dialog)
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['4x'],
  },
  modalCard: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    paddingTop: spacing['4x'],
    paddingHorizontal: spacing['5x'],
    paddingBottom: spacing['5x'],
    borderWidth: 1,
    borderColor: neutral[100],
    shadowColor: '#171717',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  modalContent: {
    gap: spacing['4x'],
    alignSelf: 'stretch',
  },
  modalTitleWrap: {
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: spacing['0.5x'],
  },
  modalTitle: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.medium,
    fontSize: 16,
    lineHeight: 24,
    color: neutral[950],
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    gap: spacing['2x'],
    justifyContent: 'stretch',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 9.5,
    paddingHorizontal: spacing['6x'],
    borderRadius: radius.l,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalButtonSecondary: {
    backgroundColor: neutral[100],
  },
  modalButtonPrimary: {
    backgroundColor: neutral[800],
  },
  modalButtonTextSecondary: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.medium,
    fontSize: 13,
    lineHeight: 18,
    color: neutral[950],
  },
  modalButtonTextPrimary: {
    fontFamily: typography.fontFamily.default,
    fontWeight: typography.fontWeight.medium,
    fontSize: 13,
    lineHeight: 18,
    color: '#FFFFFF',
  },
});
