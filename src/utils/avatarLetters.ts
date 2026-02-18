/** Initials from name: split on space/period; ≥2 segments → first letter of first two, else first two chars. Uppercase, max 2. e.g. Кафе Веранда → КВ, Сыроварня → Сы. */
export function getAvatarLetters(name: string): string {
  const trimmed = (name || '').trim();
  if (!trimmed) return '??';
  const segments = trimmed.split(/[\s.]+/).filter(Boolean);
  if (segments.length >= 2) {
    const a = segments[0][0] ?? '';
    const b = segments[1][0] ?? '';
    return (a + b).toUpperCase().slice(0, 2);
  }
  const two = trimmed.slice(0, 2);
  return two.length === 1 ? (two + two).toUpperCase() : two.toUpperCase();
}
