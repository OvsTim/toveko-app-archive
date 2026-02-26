/** Figma 9812-3681 (Участники), 9831-2178 (Локации). Tab bar stays visible during scroll. */
import React, { useCallback, useEffect, useMemo } from 'react';
import { View } from 'react-native';
import type { RouteProp } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import type { RootStackParamList } from '@navigation/types';
import { TabBarIndicator } from 'react-native-tab-view';
import type { TabNavigationState } from '@react-navigation/native';
import type { ParamListBase } from '@react-navigation/native';
import { ChannelInfoHeader } from './header/ChannelInfoHeader';
import { ChannelInfoProvider, useChannelInfoData } from './ChannelInfoContext';
import { ChannelInfoScrollProvider, useChannelInfoScroll } from './scroll/ChannelInfoScrollContext';
import { useChannelInfoController } from './useChannelInfoController';
import { ParticipantsTabScreen } from './tabs/ParticipantsTabScreen';
import { PlacesTabScreen } from './tabs/PlacesTabScreen';
import { styles } from './ChannelInfoScreen.styles';
import { neutral } from '../../types/theme';

const TAB_BAR_PADDING_H = 16;
const TAB_BAR_GAP = 20;

/** Matches channel list: type 1 = light, type 2 = dark, type 3 = reporting (same icon as list). */
function avatarVariantForChannelType(
  channelType: number | string | undefined
): 'simple' | 'multi' | 'reporting' {
  if (channelType == null) return 'multi';
  const t = Number(channelType);
  if (t === 1) return 'simple';
  if (t === 3) return 'reporting';
  return 'multi';
}

/** Type 1 & 3 = circle; type 2 = borderRadius 18. */
function avatarBorderRadiusForChannelType(channelType: number | string | undefined): number | undefined {
  if (channelType == null) return undefined;
  return Number(channelType) === 2 ? 18 : undefined;
}

/** Wraps getTabWidth with fallback and adds centering offset so indicator aligns under centered tabs. */
function renderChannelInfoIndicator(
  props: React.ComponentProps<typeof TabBarIndicator> & { state: TabNavigationState<ParamListBase> }
) {
  const { getTabWidth, layout, gap = TAB_BAR_GAP, state, style, ...rest } = props;
  const navigationState = state;
  const n = navigationState?.routes?.length ?? 0;
  const paddingTotal = TAB_BAR_PADDING_H * 2;
  const gapTotal = (gap ?? 0) * Math.max(0, n - 1);
  const fallbackWidth =
    layout?.width && n > 0 ? (layout.width - paddingTotal - gapTotal) / n : 0;

  const wrappedGetTabWidth = useMemo(
    () => (index: number) => {
      const w = getTabWidth(index);
      return w > 0 ? w : fallbackWidth;
    },
    [getTabWidth, fallbackWidth]
  );

  const contentOffset = useMemo(() => {
    if (!layout?.width || n < 2) return 0;
    const totalTabsWidth = Array.from({ length: n }, (_, i) => wrappedGetTabWidth(i)).reduce(
      (sum, w, i) => sum + w + (i < n - 1 ? gap ?? 0 : 0),
      0
    );
    return Math.max(0, (layout.width - paddingTotal - totalTabsWidth) / 2);
  }, [layout?.width, n, gap, wrappedGetTabWidth]);

  if (!layout?.width || !navigationState) {
    return null;
  }
  if (!navigationState.routes?.length) {
    return (
      <TabBarIndicator
        {...rest}
        style={style}
        layout={layout}
        navigationState={navigationState}
        getTabWidth={getTabWidth}
        gap={gap}
      />
    );
  }

  return (
    <TabBarIndicator
      {...rest}
      style={[style, { marginStart: contentOffset }]}
      layout={layout}
      navigationState={navigationState}
      getTabWidth={wrappedGetTabWidth}
      gap={gap}
    />
  );
}

const Tab = createMaterialTopTabNavigator();

type ChannelInfoRouteProp = RouteProp<RootStackParamList, 'ChannelInfo'>;

type Props = {
  route: ChannelInfoRouteProp;
};

/** Figma 9821-2038: tab bar and header; 2px indicator; tabs hug content, 20px gap, centered. */
const tabBarOptions = {
  tabBarActiveTintColor: neutral[950],
  tabBarInactiveTintColor: neutral[400],
  tabBarIndicatorStyle: { backgroundColor: neutral[950], height: 2 },
  tabBarLabelStyle: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 18,
    margin: 0,
    textAlign: 'center' as const,
  },
  tabBarStyle: { backgroundColor: '#F5F5F5' },
  tabBarItemStyle: {
    width: 'auto' as const,
    flex: 0,
    paddingTop: 8,
    paddingBottom: 12,
    paddingHorizontal: 0,
    minHeight: 44,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  tabBarGap: TAB_BAR_GAP,
  tabBarContentContainerStyle: {
    paddingHorizontal: TAB_BAR_PADDING_H,
    justifyContent: 'center' as const,
  },
  tabBarIndicator: renderChannelInfoIndicator,
};

function ChannelInfoTabsContent() {
  const navigation = useNavigation();
  const { channel, accounts } = useChannelInfoData();
  const { headerState } = useChannelInfoScroll();
  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const channelType = channel?.channelType;
  const avatarVariant = avatarVariantForChannelType(channelType);
  const avatarBorderRadius = avatarBorderRadiusForChannelType(channelType);
  const showTwoTabs = Number(channelType) === 2;

  return (
    <View style={styles.container}>
      <ChannelInfoHeader
        channel={channel}
        participantsCount={accounts.length}
        onBack={onBack}
        headerState={headerState}
        avatarVariant={avatarVariant}
        avatarBorderRadius={avatarBorderRadius}
      />
      {showTwoTabs ? (
        <Tab.Navigator
          screenOptions={{
            tabBarScrollEnabled: false,
            ...tabBarOptions,
            sceneContainerStyle: { backgroundColor: '#FFFFFF' },
          }}
        >
          <Tab.Screen
            name="Participants"
            component={ParticipantsTabScreen}
            options={{ tabBarLabel: 'Участники' }}
          />
          <Tab.Screen
            name="Places"
            component={PlacesTabScreen}
            options={{ tabBarLabel: 'Локации' }}
          />
        </Tab.Navigator>
      ) : (
        <View style={styles.singleTabContainer}>
          <ParticipantsTabScreen />
        </View>
      )}
    </View>
  );
}

function ChannelInfoTabs() {
  return (
    <ChannelInfoScrollProvider>
      <ChannelInfoTabsContent />
    </ChannelInfoScrollProvider>
  );
}

export function ChannelInfoScreen({ route }: Props) {
  const channelId = route.params?.channelId;
  const controller = useChannelInfoController(channelId);
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  return (
    <ChannelInfoProvider value={controller}>
      <ChannelInfoTabs />
    </ChannelInfoProvider>
  );
}
