/** Figma 9782-5994: flex 1 minWidth 0, icon 24, row 40. */
import React from 'react';
import { View, TextInput, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@components/Button';
import { iconSearch, iconClose } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelSearchHeader.styles';

export interface ChannelSearchHeaderProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  onBack: () => void;
}

export function ChannelSearchHeader({
  searchQuery,
  setSearchQuery,
  onBack,
}: ChannelSearchHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.searchRow}>
        <View style={styles.searchInputWrap}>
          <Image
            source={iconSearch}
            style={styles.searchIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Поиск по названию"
            placeholderTextColor="#A3A3A3"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              hitSlop={8}
              style={styles.clearButton}
            >
              <Image
                source={iconClose}
                style={styles.closeIcon}
                resizeMode="contain"
              />
            </Pressable>
          )}
        </View>
        <Button
          title="Отмена"
          variant="ghost"
          onPress={onBack}
          containerStyle={styles.cancelButton}
        />
      </View>
    </View>
  );
}
