import { Platform, StyleSheet } from 'react-native';
import { spacing } from '../../types/theme';

const inputHeight = 56;
const buttonHeight = Platform.OS === 'ios' ? inputHeight + spacing.x : inputHeight;

/** Figma 9769-919: margin title–first input 40px, between inputs 8px, password→button 26px, between buttons 2px, horizontal 16px. Content centered; keyboard avoidable. */
/** Password error is out-of-flow so the 24px gap to the button does not change when error appears. */
export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    paddingBottom: spacing.xl,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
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
  passwordBlock: {
    marginBottom: 0,
  },
  inputNoMargin: {
    marginBottom: 0,
  },
  buttons: {
    marginTop: spacing['6x'] + 2,
    gap: spacing['0.5x'],
  },
  button: {
    height: buttonHeight,
  },
});
