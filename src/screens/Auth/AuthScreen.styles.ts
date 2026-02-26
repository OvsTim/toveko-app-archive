import { Platform, StyleSheet } from 'react-native';
import { spacing } from '../../types/theme';

const inputHeight = 56;
const buttonHeight = Platform.OS === 'ios' ? inputHeight + spacing.x : inputHeight;

export const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
  container: {
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    marginBottom: spacing.large,
    textAlign:'center',
  },
  form: {
    gap: 0,
  },
  inputSpacing: {
    marginBottom: spacing["0.5x"],
  },
  button: {
    marginTop: spacing["3x"],
    height: buttonHeight,
  },
});
