import { StyleSheet } from 'react-native';
import { spacing } from '../../types/theme';

/** Text top margin 20px, button at bottom; bottom offset = inset + 16px. Background #FFFFFF. */
export const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing['4x'],
  },
  content: {
    flex: 1,
  },
  body: {
    marginTop: 20,
  },
  spacer: {
    flex: 1,
  },
  button: {
    alignSelf: 'stretch',
  },
});
