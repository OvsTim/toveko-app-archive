import React, { useRef } from 'react';
import { View, Pressable, Image, TextInput, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { iconSearch, iconCircleUser, iconClose } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelsHeader.styles';

const SEARCH_PLACEHOLDER_COLOR = '#A3A3A3';
const CONTENT_ROW_HEIGHT = 36;
const IS_IOS = Platform.OS === 'ios';

export function ChannelsHeader({
  searchQuery,
  setSearchQuery,
  isSearchMode,
  onSearchPress,
  onCancelPress,
  onProfilePress,
}: {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  isSearchMode: boolean;
  onSearchPress: () => void;
  onCancelPress: () => void;
  onProfilePress: () => void;
}) {
  const insets = useSafeAreaInsets();
  const inputRef = useRef<TextInput>(null);

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing['3x'] }]}>
      <View style={styles.contentRowSlot}>
        {!isSearchMode ? (
          <View style={[styles.titleRow, { height: CONTENT_ROW_HEIGHT }]}>
            <Pressable
              style={styles.iconButton}
              onPress={onSearchPress}
              accessibilityRole="button"
              accessibilityLabel="Открыть поиск"
            >
              <Image
                source={iconSearch}
                style={[styles.icon, { tintColor: SEARCH_PLACEHOLDER_COLOR }]}
                resizeMode="contain"
              />
            </Pressable>
            <View style={styles.title}>
              <Text style={styles.pageTitle}>Каналы</Text>
            </View>
            <Pressable
              style={styles.iconButton}
              onPress={onProfilePress}
              accessibilityRole="button"
              accessibilityLabel="Профиль"
            >
              <Image source={iconCircleUser} style={styles.icon} resizeMode="contain" />
            </Pressable>
          </View>
        ) : (
          <View style={[styles.searchCancelRow, { height: CONTENT_ROW_HEIGHT }]}>
            <View style={styles.searchInputWrap}>
              <Image
                source={iconSearch}
                style={[styles.searchIcon, { tintColor: SEARCH_PLACEHOLDER_COLOR }]}
                resizeMode="contain"
              />
              <TextInput
                ref={inputRef}
                style={[
                  styles.searchInput,
                  IS_IOS && searchQuery.length === 0 && styles.searchInputPlaceholderOnlyIos,
                ]}
                placeholder="Поиск по названию"
                placeholderTextColor={SEARCH_PLACEHOLDER_COLOR}
                selectionColor="#A0A0A0"
                cursorColor="#A0A0A0"
                value={searchQuery}
                onChangeText={setSearchQuery}
                returnKeyType="search"
                autoCapitalize="none"
                autoCorrect={false}
                autoFocus
                accessibilityLabel="Поле поиска каналов"
              />
              {searchQuery.length > 0 && (
                <Pressable
                  onPress={() => setSearchQuery('')}
                  hitSlop={8}
                  style={styles.clearButton}
                  accessibilityRole="button"
                  accessibilityLabel="Очистить поиск"
                >
                  <Image source={iconClose} style={styles.closeIcon} resizeMode="contain" />
                </Pressable>
              )}
            </View>
            <Pressable
              onPress={onCancelPress}
              style={styles.cancelAction}
              accessibilityRole="button"
              accessibilityLabel="Отмена поиска"
            >
              <Text style={styles.cancelLabel}>Отмена</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
