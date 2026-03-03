import { Platform, StyleSheet } from 'react-native';
import { spacing } from '../../types/theme';

const inputHeight = 56;
const buttonHeight = Platform.OS === 'ios' ? inputHeight + spacing.x : inputHeight;

/** Figma 9769-919: margin title–first input 40px, between inputs 8px, password→button 24px, between buttons 2px, horizontal 16px. Content centered; keyboard avoidable. */
export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: spacing.xl,
  },
  container: {
    paddingHorizontal: spacing['4x'],
  },
  header: {
    marginBottom: spacing['10x'],
  },
  title: {
    textAlign: 'center',
  },
  form: {
    gap: 0,
  },
  inputSpacing: {
    marginBottom: spacing['2x'],
  },
  passwordSpacing: {
    marginBottom: spacing['6x'],
  },
  inputNoMargin: {
    marginBottom: 0,
  },
  buttons: {
    gap: spacing['0.5x'],
  },
  button: {
    height: buttonHeight,
  },
});
