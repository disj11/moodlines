import { describe, expect, it } from 'vitest';
import { presets, presetsById } from '../moods';
import { applyVariant } from './variant';

describe('applyVariant', () => {
  it('returns the same mood for variant 0', () => {
    const mood = presets[0]!;
    expect(applyVariant(mood, 0)).toBe(mood);
  });

  it('cycles alignment for non-zero variants', () => {
    const mood = presets[0]!;
    const first = applyVariant(mood, 1);
    expect(first.typography.align).not.toBe(mood.typography.align);
  });

  it('preserves id and name', () => {
    const mood = presets[2]!;
    const shuffled = applyVariant(mood, 5);
    expect(shuffled.id).toBe(mood.id);
    expect(shuffled.name).toBe(mood.name);
  });

  it('attaches a layout (density + verticalPosition) for non-zero variants', () => {
    const mood = presets[0]!;
    const shuffled = applyVariant(mood, 1);
    expect(shuffled.layout?.density).toBeDefined();
    expect(shuffled.layout?.verticalPosition).toBeDefined();
  });

  it('shifts gradient hue when the hue axis is active', () => {
    const mood = presetsById['calm']!;
    const baseFrom = mood.background.kind === 'gradient' ? mood.background.from : '';
    const shifted = applyVariant(mood, 5);
    if (shifted.background.kind !== 'gradient') {
      throw new Error('expected gradient background');
    }
    expect(shifted.background.from).not.toBe(baseFrom);
  });

  it('produces deterministic results for the same variant', () => {
    const mood = presets[1]!;
    const a = applyVariant(mood, 17);
    const b = applyVariant(mood, 17);
    expect(a).toEqual(b);
  });

  it('walks through many distinct combinations', () => {
    const mood = presets[0]!;
    const seen = new Set<string>();
    for (let v = 1; v <= 60; v++) {
      const r = applyVariant(mood, v);
      seen.add(
        [
          r.typography.align,
          r.typography.letterSpacing,
          r.layout?.density,
          r.layout?.verticalPosition,
          r.quoteMark ? 'q' : '-',
          r.dividerColor ?? '-',
          r.background.kind === 'gradient' ? r.background.from : '',
        ].join('|'),
      );
    }
    expect(seen.size).toBeGreaterThan(20);
  });
});
