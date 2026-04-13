import React from 'react';
import { View, Image, Pressable, ActivityIndicator, Text, Modal, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@components/Button';
import { ChannelDetailHeader } from '@screens/ChannelDetail/ChannelDetailHeader';
import { iconArrowUpRight, iconShare, iconAvatarReporting, iconInfo } from '@assets/icons';
import { useReportsChannelDetailController } from './useReportsChannelDetailController';
import { styles } from './ReportsChannelDetailScreen.styles';

export function ReportsChannelDetailScreen() {
  const c = useReportsChannelDetailController();
  const insets = useSafeAreaInsets();
  const safeBottomInset = Platform.OS === 'android' ? Math.max(insets.bottom, 24) : insets.bottom;

  return (
    <View style={styles.root}>
      <Modal
        visible={c.noViewerAppModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={c.hideNoViewerAppModal}
      >
        <Pressable style={styles.modalBackdrop} onPress={c.hideNoViewerAppModal}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalBody}>
              На вашем устройстве отсутствует приложение для открытия данного файла
            </Text>
            <Button
              title="ОК"
              variant="primary"
              onPress={c.hideNoViewerAppModal}
              containerStyle={styles.modalButton}
            />
          </Pressable>
        </Pressable>
      </Modal>
      <ChannelDetailHeader
        channelName={c.channel?.name ?? ''}
        participantsCount={c.participantsCount}
        onBack={c.onBack}
        onAvatarPress={c.onAvatarPress}
        onCenterPress={c.onAvatarPress}
        avatarVariant="reporting"
        avatarBorderRadius={c.avatarBorderRadius}
      />

      <View style={styles.content}>
        <View style={styles.reportWrapper}>
          <View style={styles.reportCardRow}>
            <View style={styles.reportCardWrap}>
              <View style={styles.fileCard}>
                <View style={styles.fileCardContent}>
                  <View style={styles.fileMainRow}>
                    <View style={styles.fileIconWrap}>
                      {c.uploading ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <Image
                          source={iconAvatarReporting}
                          style={styles.fileIconImage}
                          resizeMode="contain"
                        />
                      )}
                    </View>
                    <View style={styles.fileText}>
                      <Text style={styles.fileTitle} numberOfLines={1}>
                        {c.reportTitle}
                      </Text>
                      <Text style={styles.fileCaption} numberOfLines={2}>
                        {c.reportCaption}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.fileTimeRow}>
                    <Text style={styles.fileTime} numberOfLines={1}>
                      {c.reportTime}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <Pressable
              style={styles.shareTouchable}
              onPress={c.onShare}
              disabled={c.uploading}
              accessibilityRole="button"
              accessibilityLabel="Поделиться"
            >
              <Image source={iconShare} style={styles.shareIcon} resizeMode="contain" />
            </Pressable>
          </View>

          <View style={styles.buttonsRow}>
            <View style={styles.buttonsWrap}>
              <Pressable
                style={[styles.downloadButtonFull, c.uploading && styles.downloadButtonDisabled]}
                onPress={c.onDownload}
                disabled={c.uploading}
                accessibilityRole="button"
              >
                <Text style={styles.downloadButtonText}>Скачать</Text>
                <Image
                  source={iconArrowUpRight}
                  style={styles.downloadButtonArrow}
                  resizeMode="contain"
                />
              </Pressable>
            </View>
            <View style={styles.shareSpacer} />
          </View>
        </View>
      </View>

      <View style={[styles.bottomAlertWrap, { bottom: safeBottomInset + 6 }]}>
        <View style={styles.bottomAlert}>
          <View style={styles.bottomAlertIconWrap}>
            <Image source={iconInfo} style={styles.bottomAlertIcon} resizeMode="contain" />
          </View>
          <Text style={styles.bottomAlertText}>
            Отчёт доступен только за прошлый месяц. История скачиваний пока не сохраняется.
          </Text>
        </View>
      </View>
    </View>
  );
}

