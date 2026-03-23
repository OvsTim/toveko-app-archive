/** Initials from name: pick letter tokens only; ≥2 tokens → first letters, else first two letters from one token. Uppercase, max 2. */
export function getAvatarLetters(name: string): string {
  const trimmed = (name || '').trim();
  if (!trimmed) return '??';
  const letterTokens = trimmed.match(/\p{L}+/gu) ?? [];
  if (letterTokens.length >= 2) {
    const a = letterTokens[0][0] ?? '';
    const b = letterTokens[1][0] ?? '';
    return (a + b).toUpperCase().slice(0, 2);
  }
  if (letterTokens.length === 1) {
    const two = letterTokens[0].slice(0, 2);
    return two.length === 1 ? (two + two).toUpperCase() : two.toUpperCase();
  }
  const two = trimmed.slice(0, 2);
  return two.length === 1 ? (two + two).toUpperCase() : two.toUpperCase();
}
