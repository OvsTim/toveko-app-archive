import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import dayjs from 'dayjs';
import { CachesDirectoryPath, writeFile } from '@dr.pogodin/react-native-fs';
import { viewDocument } from '@react-native-documents/viewer';
import Share from 'react-native-share';
import { useChannelAccounts, useChannelsList, useReviewsByChannel } from '@query';
import { reportStandardXlsx } from '@api/reports';
import type { ChannelItem } from '@api/types/channel';
import type { RootStackParamList } from '@navigation/types';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function channelFromList(channels: ChannelItem[] | undefined, channelId: string): ChannelItem | null {
  if (!channels?.length) return null;
  return channels.find((c) => String(c.id) === channelId) ?? null;
}

const MONTHS_GENITIVE: Record<number, string> = {
  0: 'января',
  1: 'февраля',
  2: 'марта',
  3: 'апреля',
  4: 'мая',
  5: 'июня',
  6: 'июля',
  7: 'августа',
  8: 'сентября',
  9: 'октября',
  10: 'ноября',
  11: 'декабря',
};

const MONTHS_NOMINATIVE: Record<number, string> = {
  0: 'январь',
  1: 'февраль',
  2: 'март',
  3: 'апрель',
  4: 'май',
  5: 'июнь',
  6: 'июль',
  7: 'август',
  8: 'сентябрь',
  9: 'октябрь',
  10: 'ноябрь',
  11: 'декабрь',
};

function buildReportCopy(now: dayjs.Dayjs): { title: string; caption: string; reportMonth: string; reportYear: number } {
  const prev = now.subtract(1, 'month');
  const prevMonth = MONTHS_NOMINATIVE[prev.month()];
  const prevYear = prev.year();

  const untilMonth = MONTHS_GENITIVE[now.add(1, 'month').month()];
  const until = `1 ${untilMonth}`;

  return {
    title: `Отчёт за ${prevMonth} ${prevYear}`,
    caption: `Доступен для скачивания до ${until}.`,
    reportMonth: prevMonth,
    reportYear: prevYear,
  };
}

function sanitizeFilenamePart(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[\\/:"*?<>|]+/g, '_')
    .replace(/[^\p{L}\p{N}_-]+/gu, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export type ReportsChannelDetailController = {
  channel: ChannelItem | null;
  participantsCount: number;
  avatarBorderRadius?: number;
  onBack: () => void;
  onAvatarPress: () => void;
  reportTitle: string;
  reportCaption: string;
  reportTime: string;
  uploading: boolean;
  onDownload: () => void;
  onShare: () => void;
  noViewerAppModalVisible: boolean;
  hideNoViewerAppModal: () => void;
};

export function useReportsChannelDetailController(): ReportsChannelDetailController {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList, 'ReportsChannelDetail'>>();
  const route = useRoute<RouteProp<RootStackParamList, 'ReportsChannelDetail'>>();
  const channelId = route.params.channelId;
  const channelIdNum = Number(channelId);
  const { data: channels } = useChannelsList();
  const { data: accountsData } = useChannelAccounts(channelIdNum);
  const { refetch: refetchReviews } = useReviewsByChannel(channelIdNum);

  const [uploading, setUploading] = useState(false);
  const [noViewerAppModalVisible, setNoViewerAppModalVisible] = useState(false);

  const channel = useMemo(() => channelFromList(channels, channelId), [channels, channelId]);
  const participantsCount = accountsData?.length ?? 0;

  const reportCopy = useMemo(() => buildReportCopy(dayjs()), []);

  const refetchReviewsRef = useRef(refetchReviews);
  useEffect(() => {
    refetchReviewsRef.current = refetchReviews;
  }, [refetchReviews]);

  useFocusEffect(
    useCallback(() => {
      void refetchReviewsRef.current();
    }, []),
  );

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const onAvatarPress = useCallback(() => {
    navigation.navigate('ChannelInfo', { channelId });
  }, [navigation, channelId]);
  const hideNoViewerAppModal = useCallback(() => setNoViewerAppModalVisible(false), []);

  const produceReportFile = useCallback(async (): Promise<{ uri: string; filename: string }> => {
    const buffer = await reportStandardXlsx();
    const base64 = arrayBufferToBase64(buffer);
    const channelNameRaw = channel?.name ?? 'report';
    const channelName = sanitizeFilenamePart(channelNameRaw) || 'report';
    const month = sanitizeFilenamePart(reportCopy.reportMonth);
    const filename = `${channelName}_${month}_${reportCopy.reportYear}.xlsx`;
    const path = `${CachesDirectoryPath}/${filename}`;
    await writeFile(path, base64, 'base64');
    const uri = (path.startsWith('/') ? 'file://' : 'file:///') + path;
    return { uri, filename };
  }, [channel?.name, reportCopy.reportMonth, reportCopy.reportYear]);

  const onDownload = useCallback(() => {
    if (uploading) return;
    setUploading(true);
    produceReportFile()
      .then(({ uri }) => viewDocument({ uri, mimeType: XLSX_MIME }))
      .catch(() => {
        setNoViewerAppModalVisible(true);
      })
      .finally(() => setUploading(false));
  }, [produceReportFile, uploading]);

  const onShare = useCallback(() => {
    if (uploading) return;
    setUploading(true);
    produceReportFile()
      .then(({ uri, filename }) =>
        Share.open({
          title: 'Поделиться',
          url: uri,
          type: XLSX_MIME,
          filename,
        }),
      )
      .catch(() => {
        // user cancel also lands here; keep screen usable
      })
      .finally(() => setUploading(false));
  }, [produceReportFile, uploading]);

  return {
    channel,
    participantsCount,
    avatarBorderRadius: channel?.channelType === 2 ? 18 : route.params.avatarBorderRadius,
    onBack,
    onAvatarPress,
    reportTitle: reportCopy.title,
    reportCaption: reportCopy.caption,
    reportTime: '14:42',
    uploading,
    onDownload,
    onShare,
    noViewerAppModalVisible,
    hideNoViewerAppModal,
  };
}

