import type { Mood } from '../moods/types';
import { presets } from '../moods';

export function pickRandomMood(excludeId?: string): Mood {
  const pool = excludeId ? presets.filter((m) => m.id !== excludeId) : presets;
  const fallback = presets[0];
  if (pool.length === 0) {
    if (!fallback) throw new Error('No mood presets available');
    return fallback;
  }
  const picked = pool[Math.floor(Math.random() * pool.length)];
  return picked ?? fallback!;
}
