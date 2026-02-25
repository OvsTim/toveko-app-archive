import { filterChannels } from './channelList';

const channels = [
  { id: '1', channelName: 'Хинкали СПб', locationName: 'Галерея', previewText: 'Вкусные хинкали', time: '14:00', variant: 'simple' as const },
  { id: '2', channelName: 'Кафе Веранда', locationName: 'Центр', previewText: 'Кофе и десерты', time: '13:00', variant: 'simple' as const },
  { id: '3', channelName: 'Сыроварня', locationName: undefined, previewText: 'Сырная тарелка', time: '12:00', variant: 'multi' as const },
];

describe('filterChannels', () => {
  it('returns all channels when query is empty', () => {
    expect(filterChannels(channels, '')).toEqual(channels);
    expect(filterChannels(channels, '   ')).toEqual(channels);
  });

  it('matches case-insensitively on channel name', () => {
    expect(filterChannels(channels, 'хинкали')).toHaveLength(1);
    expect(filterChannels(channels, 'Хинкали')).toHaveLength(1);
    expect(filterChannels(channels, 'ХИНКАЛИ')).toHaveLength(1);
    expect(filterChannels(channels, 'хинкали')[0].id).toBe('1');
  });

  it('matches case-insensitively on location name', () => {
    expect(filterChannels(channels, 'галерея')).toHaveLength(1);
    expect(filterChannels(channels, 'Галерея')[0].id).toBe('1');
    expect(filterChannels(channels, 'центр')).toHaveLength(1);
    expect(filterChannels(channels, 'Центр')[0].id).toBe('2');
  });

  it('matches case-insensitively on preview text', () => {
    expect(filterChannels(channels, 'вкусные')).toHaveLength(1);
    expect(filterChannels(channels, 'кофе')).toHaveLength(1);
    expect(filterChannels(channels, 'сырная')[0].id).toBe('3');
  });

  it('trims the query', () => {
    expect(filterChannels(channels, '  хинкали  ')).toHaveLength(1);
    expect(filterChannels(channels, '\tкафе\n')).toHaveLength(1);
  });

  it('returns empty array when no channel matches', () => {
    expect(filterChannels(channels, 'zzz')).toEqual([]);
  });

  it('handles optional locationName and previewText', () => {
    const withMissing = [
      ...channels,
      { id: '4', channelName: 'Only Name', locationName: undefined, previewText: undefined, time: '11:00', variant: 'simple' as const },
    ];
    expect(filterChannels(withMissing, 'only')).toHaveLength(1);
    expect(filterChannels(withMissing, 'name')[0].id).toBe('4');
  });
});
