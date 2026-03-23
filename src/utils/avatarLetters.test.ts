import { getAvatarLetters } from './avatarLetters';

describe('getAvatarLetters', () => {
  it('two plain words', () => {
    expect(getAvatarLetters('Кафе Веранда')).toBe('КВ');
  });

  it('dash-separated words skip the dash segment', () => {
    expect(getAvatarLetters('Товеко - генератор отзывов')).toBe('ТГ');
  });

  it('multiple consecutive symbol segments', () => {
    expect(getAvatarLetters('Alpha — | — Beta')).toBe('AB');
  });

  it('single word uses first two chars', () => {
    expect(getAvatarLetters('Сыроварня')).toBe('СЫ');
  });

  it('single-char word doubles the char', () => {
    expect(getAvatarLetters('A')).toBe('AA');
  });

  it('empty string returns ??', () => {
    expect(getAvatarLetters('')).toBe('??');
  });

  it('whitespace-only returns ??', () => {
    expect(getAvatarLetters('   ')).toBe('??');
  });

  it('leading and trailing spaces are trimmed', () => {
    expect(getAvatarLetters('  My Channel  ')).toBe('MC');
  });

  it('period separator', () => {
    expect(getAvatarLetters('A.B')).toBe('AB');
  });

  it('parenthetical surname contributes letter, not bracket', () => {
    expect(getAvatarLetters('Ресторан (Лифшиц)')).toBe('РЛ');
  });

  it('mixed punctuation still resolves to first two letter tokens', () => {
    expect(getAvatarLetters('Test _ (Name)')).toBe('TN');
  });

  it('name is all symbols falls back to first two chars', () => {
    expect(getAvatarLetters('- -')).toBe('- ');
  });
});
