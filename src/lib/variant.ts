import type {
  Density,
  Mood,
  TextAlign,
  VerticalPosition,
} from '../moods/types';
import { shiftHex } from './color';

const ALIGN_CYCLE: TextAlign[] = ['center', 'left', 'right'];
const POSITION_CYCLE: VerticalPosition[] = ['center', 'top', 'bottom'];
const DENSITY_CYCLE: Density[] = ['normal', 'compact', 'airy'];
const HUE_SHIFTS = [0, 12, -12, 6, -6];
const SPACING_DELTAS_EM = [0, 0.015, -0.005];

function pick<T>(table: readonly T[], index: number, fallback: T): T {
  if (table.length === 0) return fallback;
  const i = ((index % table.length) + table.length) % table.length;
  return table[i] ?? fallback;
}

function nudgeLetterSpacing(spacing: string, deltaEm: number): string {
  if (deltaEm === 0) return spacing;
  const match = /^(-?\d+(?:\.\d+)?)(em|rem|px)?$/.exec(spacing.trim());
  if (!match) return spacing;
  const value = Number.parseFloat(match[1]!);
  const unit = match[2] ?? 'em';
  if (unit !== 'em') return spacing;
  const next = Math.max(-0.05, value + deltaEm);
  return `${next.toFixed(3)}em`;
}

export function applyVariant(mood: Mood, variant: number): Mood {
  if (variant === 0) return mood;

  const align = pick(ALIGN_CYCLE, variant, 'center');
  const verticalPosition = pick(
    POSITION_CYCLE,
    Math.floor(variant / 3),
    'center',
  );
  const density = pick(DENSITY_CYCLE, Math.floor(variant / 9), 'normal');
  const hueShift = pick(HUE_SHIFTS, Math.floor(variant / 5), 0);
  const spacingDelta = pick(
    SPACING_DELTAS_EM,
    Math.floor(variant / 13),
    0,
  );
  const flipQuote = Math.floor(variant / 7) % 2 === 1;
  const flipDivider = Math.floor(variant / 11) % 2 === 1;

  const bg = mood.background;
  const angleStep = variant * 23;
  let nextBg = bg;
  if (bg.kind === 'gradient') {
    nextBg = {
      ...bg,
      angle: (bg.angle + angleStep) % 360,
      from: shiftHex(bg.from, hueShift),
      to: shiftHex(bg.to, hueShift),
    };
  } else if (bg.kind === 'textured') {
    nextBg = {
      ...bg,
      angle: (bg.angle + angleStep) % 360,
      from: shiftHex(bg.from, hueShift),
      to: shiftHex(bg.to, hueShift),
    };
  } else {
    nextBg = { ...bg, color: shiftHex(bg.color, hueShift) };
  }

  const nextDivider = flipDivider
    ? mood.dividerColor
      ? undefined
      : mood.typography.color
    : mood.dividerColor;

  return {
    ...mood,
    background: nextBg,
    typography: {
      ...mood.typography,
      align,
      letterSpacing: nudgeLetterSpacing(
        mood.typography.letterSpacing,
        spacingDelta,
      ),
    },
    quoteMark: flipQuote ? !mood.quoteMark : mood.quoteMark,
    dividerColor: nextDivider,
    layout: { density, verticalPosition },
  };
}
