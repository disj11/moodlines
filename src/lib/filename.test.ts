import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeFilename } from './filename';

describe('makeFilename', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-04-11T09:30:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('uses first words of the text as the slug', () => {
    expect(makeFilename('오늘 참 좋은 날')).toMatch(/^오늘-참-좋은-/);
  });

  it('appends a timestamp component', () => {
    expect(makeFilename('hello')).toContain('2026-04-11T09-30-00');
  });

  it('falls back to moodline when text is empty', () => {
    expect(makeFilename('   ')).toMatch(/^moodline-/);
  });

  it('always ends with .png', () => {
    expect(makeFilename('hi')).toMatch(/\.png$/);
  });

  it('strips punctuation and shell metacharacters', () => {
    const name = makeFilename('wow!!! <script>');
    expect(name).not.toMatch(/[<>!]/);
  });
});
