import { describe, expect, it } from 'vitest';
import { presets } from '../moods';
import { pickRandomMood } from './randomMood';

describe('pickRandomMood', () => {
  it('returns one of the registered presets', () => {
    const mood = pickRandomMood();
    expect(presets).toContain(mood);
  });

  it('never returns the excluded mood', () => {
    const excluded = 'calm';
    for (let i = 0; i < 100; i++) {
      expect(pickRandomMood(excluded).id).not.toBe(excluded);
    }
  });
});
