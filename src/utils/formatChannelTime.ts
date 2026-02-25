import dayjs from 'dayjs';

/**
 * Format channel list time: today → HH:mm, otherwise → 2-letter weekday (locale-aware, e.g. "чт").
 */
export function formatChannelTime(isoDate: string): string {
  if (!isoDate) return '';
  const d = dayjs(isoDate);
  if (!d.isValid()) return '';
  const today = dayjs().startOf('day');
  const dateStart = d.startOf('day');
  if (dateStart.isSame(today)) {
    return d.format('HH:mm');
  }
  return d.format('dd');
}
