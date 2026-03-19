import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  View,
  Pressable,
  Image,
  Animated,
  TextInput,
  Keyboard,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@components/Text';
import { Button } from '@components/Button';
import { iconSearch, iconCircleUser, iconClose } from '@assets/icons';
import { spacing } from '../../types/theme';
import { styles } from './ChannelsHeader.styles';

const CONTENT_PADDING_HORIZONTAL = 16;
const GAP_SEARCH_CANCEL = 10;
const CANCEL_BUTTON_LAYOUT_WIDTH = 56;
const CANCEL_SLIDE_DISTANCE = 66;
const ANIM_DURATION = 250;
const SEARCH_PLACEHOLDER_COLOR = '#A3A3A3';

export interface ChannelsHeaderProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  onCancel: () => void;
  onProfilePress: () => void;
  /** 0 = collapsed, 1 = expanded. Driven by Animated.timing from ChannelsScreen (scroll > 0 → collapse, scroll at 0 → expand). Native driver; used for opacity and translateY. */
  headerProgress: Animated.Value;
  /** Same 0/1 as headerProgress but driven on JS thread; used for slot height (native driver does not support height). */
  headerHeightProgress: Animated.Value;
  /** @deprecated No longer used; row is tappable when visible (height > 0). Kept optional for backward compatibility. */
  searchRowExpanded?: boolean;
}

const SEARCH_ROW_HEIGHT = 36;
const ROW_GAP = 8;
const TITLE_ROW_HEIGHT = 40;
/** Max height for the search row slot (search row + gap). Animated from 0 to this via headerHeightProgress so header background shrinks when collapsed. */
const SEARCH_ROW_SLOT_HEIGHT = SEARCH_ROW_HEIGHT + ROW_GAP;

export function ChannelsHeader({
  searchQuery,
  setSearchQuery,
  onCancel,
  onProfilePress,
  headerProgress,
  headerHeightProgress,
  searchRowExpanded: _searchRowExpanded,
}: ChannelsHeaderProps) {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);

  const isSearchMode = isFocused || searchQuery.length > 0;

  const fullContentWidth = screenWidth - CONTENT_PADDING_HORIZONTAL * 2;
  const searchWidthInitial = fullContentWidth;
  const searchWidthSearchMode =
    fullContentWidth - GAP_SEARCH_CANCEL - CANCEL_BUTTON_LAYOUT_WIDTH;

  const searchWidthAnim = useRef(new Animated.Value(fullContentWidth)).current;
  const cancelOpacityAnim = useRef(new Animated.Value(0)).current;
  const cancelTranslateX = useRef(new Animated.Value(CANCEL_SLIDE_DISTANCE)).current;
  const titleRowOpacityAnim = useRef(new Animated.Value(1)).current;
  const titleRowHeightAnim = useRef(new Animated.Value(TITLE_ROW_HEIGHT)).current;
  const titleRowMarginBottomAnim = useRef(new Animated.Value(ROW_GAP)).current;

  useEffect(() => {
    if (isSearchMode) {
      searchWidthAnim.setValue(fullContentWidth);
      inputRef.current?.focus();
      Animated.parallel([
        Animated.timing(searchWidthAnim, {
          toValue: searchWidthSearchMode,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
        Animated.timing(cancelOpacityAnim, {
          toValue: 1,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
        Animated.timing(cancelTranslateX, {
          toValue: 0,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
        Animated.timing(titleRowOpacityAnim, {
          toValue: 0,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
        Animated.timing(titleRowHeightAnim, {
          toValue: 0,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
        Animated.timing(titleRowMarginBottomAnim, {
          toValue: 0,
          duration: ANIM_DURATION,
          useNativeDriver: false,
        }),
      ]).start();
    }
  }, [
    isSearchMode,
    searchWidthSearchMode,
    searchWidthAnim,
    cancelOpacityAnim,
    cancelTranslateX,
    titleRowOpacityAnim,
    titleRowHeightAnim,
    titleRowMarginBottomAnim,
  ]);

  const runReverseAnimationThenExit = useCallback(() => {
    Keyboard.dismiss();
    Animated.parallel([
      Animated.timing(searchWidthAnim, {
        toValue: searchWidthInitial,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
      Animated.timing(cancelOpacityAnim, {
        toValue: 0,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
      Animated.timing(cancelTranslateX, {
        toValue: CANCEL_SLIDE_DISTANCE,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
      Animated.timing(titleRowOpacityAnim, {
        toValue: 1,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
      Animated.timing(titleRowHeightAnim, {
        toValue: TITLE_ROW_HEIGHT,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
      Animated.timing(titleRowMarginBottomAnim, {
        toValue: ROW_GAP,
        duration: ANIM_DURATION,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        searchWidthAnim.setValue(fullContentWidth);
        cancelOpacityAnim.setValue(0);
        cancelTranslateX.setValue(CANCEL_SLIDE_DISTANCE);
        titleRowOpacityAnim.setValue(1);
        titleRowHeightAnim.setValue(TITLE_ROW_HEIGHT);
        titleRowMarginBottomAnim.setValue(ROW_GAP);
        setIsFocused(false);
        onCancel();
      }
    });
  }, [
    searchWidthInitial,
    fullContentWidth,
    searchWidthAnim,
    cancelOpacityAnim,
    cancelTranslateX,
    titleRowOpacityAnim,
    titleRowHeightAnim,
    titleRowMarginBottomAnim,
    onCancel,
  ]);

  const handleCancel = useCallback(() => {
    runReverseAnimationThenExit();
  }, [runReverseAnimationThenExit]);

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    if (searchQuery.length === 0) {
      runReverseAnimationThenExit();
    }
  }, [searchQuery.length, runReverseAnimationThenExit]);

  const searchRowOpacity = headerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const searchRowTranslateY = headerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [(0 - 1) * SEARCH_ROW_SLOT_HEIGHT, 0],
    extrapolate: 'clamp',
  });
  const searchSlotHeight = headerHeightProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SEARCH_ROW_SLOT_HEIGHT],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.header, { paddingTop: insets.top + spacing['3x'] }]}>
      <Animated.View
        style={[
          styles.titleRow,
          {
            opacity: titleRowOpacityAnim,
            maxHeight: titleRowHeightAnim,
            marginBottom: titleRowMarginBottomAnim,
            overflow: 'hidden',
          },
        ]}
      >
        <View style={styles.titleSpacer} />
        <View style={styles.title}>
          <Text style={styles.pageTitle}>Каналы</Text>
        </View>
        <Pressable style={styles.profileButton} onPress={onProfilePress}>
          <Image
            source={iconCircleUser}
            style={styles.profileIcon}
            resizeMode="contain"
          />
        </Pressable>
      </Animated.View>
      {!isSearchMode ? (
        <Animated.View style={{ height: searchSlotHeight, overflow: 'hidden' }}>
          <Animated.View
            style={[
              styles.searchAnimatedWrap,
              {
                height: SEARCH_ROW_HEIGHT,
                marginTop: ROW_GAP,
                opacity: searchRowOpacity,
                transform: [{ translateY: searchRowTranslateY }],
              },
            ]}
          >
            <Pressable
              style={styles.searchRow}
              onPress={() => setIsFocused(true)}
              accessibilityRole="button"
              accessibilityLabel="Поиск по названию"
              disabled={false}
            >
              <View style={styles.searchPlaceholderWrap}>
                <Image
                  source={iconSearch}
                  style={[styles.searchIcon, { tintColor: SEARCH_PLACEHOLDER_COLOR }]}
                  resizeMode="contain"
                />
                <Text style={styles.searchPlaceholder}>Поиск по названию</Text>
              </View>
            </Pressable>
          </Animated.View>
        </Animated.View>
      ) : (
        <View style={styles.searchCancelRow}>
          <Animated.View
            style={[
              styles.searchInputWrap,
              isFocused && styles.searchInputWrapFocused,
              { width: searchWidthAnim, flexShrink: 0 },
            ]}
          >
            <Image
              source={iconSearch}
              style={[styles.searchIcon, { tintColor: SEARCH_PLACEHOLDER_COLOR }]}
              resizeMode="contain"
            />
            <TextInput
              ref={inputRef}
              style={styles.searchInput}
              placeholder="Поиск по названию"
              placeholderTextColor={SEARCH_PLACEHOLDER_COLOR}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={handleFocus}
              onBlur={handleBlur}
              returnKeyType="search"
              autoCapitalize="none"
              autoCorrect={false}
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
          </Animated.View>
          <View style={styles.searchCancelSpacer} />
          <Animated.View
            style={[
              styles.cancelButtonAbsolute,
              {
                opacity: cancelOpacityAnim,
                transform: [{ translateX: cancelTranslateX }],
              },
            ]}
          >
            <Button
              title="Отмена"
              variant="ghost"
              onPress={handleCancel}
              containerStyle={styles.cancelButton}
              titleStyle={styles.cancelLabel}
            />
          </Animated.View>
        </View>
      )}
    </View>
  );
}
