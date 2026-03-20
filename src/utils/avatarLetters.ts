/** Initials from name: split on space/period; skip symbol-only segments; ≥2 letter-bearing segments → first letter of each, else first two chars. Uppercase, max 2. e.g. Кафе Веранда → КВ, Товеко - генератор → ТГ, Сыроварня → СЫ. */
export function getAvatarLetters(name: string): string {
  const trimmed = (name || '').trim();
  if (!trimmed) return '??';
  const allSegments = trimmed.split(/[\s.]+/).filter(Boolean);
  const letterSegments = allSegments.filter(s => /\p{L}/u.test(s));
  if (letterSegments.length >= 2) {
    const a = letterSegments[0][0] ?? '';
    const b = letterSegments[1][0] ?? '';
    return (a + b).toUpperCase().slice(0, 2);
  }
  if (letterSegments.length === 1) {
    const two = letterSegments[0].slice(0, 2);
    return two.length === 1 ? (two + two).toUpperCase() : two.toUpperCase();
  }
  const two = trimmed.slice(0, 2);
  return two.length === 1 ? (two + two).toUpperCase() : two.toUpperCase();
}
