export function makeFilename(text: string): string {
  const trimmed = text.trim();
  const rawSlug = trimmed
    .replace(/\s+/g, '-')
    .replace(/[^\w가-힣-]/gu, '')
    .slice(0, 12);
  const slug = rawSlug || 'moodline';
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  return `${slug}-${stamp}.png`;
}
