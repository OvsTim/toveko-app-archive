/** Figma 9855-46972/7O2WA6: Card = Text box + Button Set, gap 4px. Share icon outside card, aligned with card bottom. */
import { StyleSheet } from 'react-native';
import { colors } from '../../types/theme';

const SHARE_COLUMN_WIDTH = 32; // share touchable: 4 + 24 icon + 4 padding

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'column',
    gap: 4,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  cardWrap: {
    flex: 1,
    minWidth: 0,
  },
  shareTouchable: {
    width: SHARE_COLUMN_WIDTH,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareIcon: {
    width: 24,
    height: 24,
    opacity: 0.2,
    tintColor: colors.text.secondary,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonsWrap: {
    flex: 1,
    minWidth: 0,
  },
  shareSpacer: {
    width: SHARE_COLUMN_WIDTH,
  },
});
