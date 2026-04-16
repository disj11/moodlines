import {
  forwardRef,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import type {
  Background,
  Density,
  Mood,
  VerticalPosition,
} from '../moods/types';
import type { Ratio } from '../store/useEditorStore';

export interface CanvasProps {
  text: string;
  mood: Mood;
  ratio: Ratio;
  watermark: boolean;
}

const RATIO_DIMENSIONS: Record<Ratio, { w: number; h: number }> = {
  '1:1': { w: 540, h: 540 },
  '4:5': { w: 432, h: 540 },
  '9:16': { w: 304, h: 540 },
};

const FONT_SIZE_RANGE: Record<Ratio, { min: number; max: number }> = {
  '1:1': { min: 12, max: 36 },
  '4:5': { min: 12, max: 34 },
  '9:16': { min: 10, max: 28 },
};

const PADDING_BASE: Record<Ratio, { y: number; x: number }> = {
  '1:1': { y: 56, x: 44 },
  '4:5': { y: 56, x: 40 },
  '9:16': { y: 48, x: 28 },
};

const DENSITY_SCALE: Record<Density, number> = {
  compact: 0.72,
  normal: 1,
  airy: 1.22,
};

const POSITION_TO_ALIGN: Record<VerticalPosition, CSSProperties['alignItems']> = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end',
};

const COMPACT_THRESHOLD = 220;
const COMPACT_LINE_HEIGHT = 1.45;

function backgroundStyle(bg: Background): CSSProperties {
  switch (bg.kind) {
    case 'gradient':
      return {
        backgroundImage: `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})`,
      };
    case 'solid':
      return { background: bg.color };
    case 'textured':
      return {
        backgroundImage: [
          `radial-gradient(${bg.dotColor}40 1.2px, transparent 1.2px)`,
          `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})`,
        ].join(', '),
        backgroundSize: '18px 18px, 100% 100%',
      };
  }
}

export const Canvas = forwardRef<HTMLDivElement, CanvasProps>(function Canvas(
  { text, mood, ratio, watermark },
  ref,
) {
  const dims = RATIO_DIMENSIONS[ratio];
  const { typography, quoteMark, dividerColor, layout } = mood;
  const density = layout?.density ?? 'normal';
  const verticalPosition = layout?.verticalPosition ?? 'center';
  const padBase = PADDING_BASE[ratio];
  const padScale = DENSITY_SCALE[density];
  const padding = `${Math.round(padBase.y * padScale)}px ${Math.round(padBase.x * padScale)}px`;
  const hasText = text.trim().length > 0;
  const displayed = hasText ? text : '여기에 글이 표시됩니다';

  const measureRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number>(FONT_SIZE_RANGE[ratio].max);

  const compact = displayed.length > COMPACT_THRESHOLD;
  const lineHeight = compact
    ? Math.min(typography.lineHeight, COMPACT_LINE_HEIGHT)
    : typography.lineHeight;

  useLayoutEffect(() => {
    const area = measureRef.current;
    const textEl = textRef.current;
    if (!area || !textEl) return;

    const { min, max } = FONT_SIZE_RANGE[ratio];
    let lo = min;
    let hi = max;
    let best = min;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      textEl.style.fontSize = `${mid}px`;
      const fits =
        textEl.scrollHeight <= area.clientHeight &&
        textEl.scrollWidth <= area.clientWidth;
      if (fits) {
        best = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    textEl.style.fontSize = `${best}px`;
    setFontSize(best);
  }, [
    displayed,
    ratio,
    lineHeight,
    typography.fontFamily,
    typography.fontWeight,
    typography.fontStyle,
    typography.letterSpacing,
    typography.align,
    padding,
    verticalPosition,
  ]);

  const containerStyle: CSSProperties = {
    width: dims.w,
    height: dims.h,
    ...backgroundStyle(mood.background),
    color: typography.color,
    fontFamily: typography.fontFamily,
    fontWeight: typography.fontWeight,
    fontStyle: typography.fontStyle ?? 'normal',
    letterSpacing: typography.letterSpacing,
    lineHeight,
    textAlign: typography.align,
    padding,
    borderRadius: 6,
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`${mood.name} 분위기로 그려진 글 이미지`}
      className="relative overflow-hidden shadow-2xl"
      style={containerStyle}
    >
      {quoteMark && (
        <div
          aria-hidden
          className="pointer-events-none absolute"
          style={{
            top: 16,
            left: 20,
            fontSize: 72,
            opacity: 0.16,
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
            color: typography.color,
          }}
        >
          “
        </div>
      )}

      <div className="relative flex h-full w-full flex-col">
        <div
          ref={measureRef}
          className="flex min-h-0 flex-1 justify-center"
          style={{ alignItems: POSITION_TO_ALIGN[verticalPosition] }}
        >
          <span
            ref={textRef}
            className="break-keep"
            style={{
              display: 'block',
              width: '100%',
              whiteSpace: 'pre-wrap',
              opacity: hasText ? 1 : 0.4,
              fontSize,
            }}
          >
            {displayed}
          </span>
        </div>

        {dividerColor && (
          <div
            aria-hidden
            className="mx-auto mt-5 shrink-0"
            style={{
              width: 40,
              height: 1,
              background: dividerColor,
              opacity: 0.55,
            }}
          />
        )}
      </div>

      {watermark && (
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-3 right-4"
          style={{
            fontSize: 11,
            letterSpacing: '0.08em',
            opacity: 0.45,
            fontFamily: 'system-ui, sans-serif',
            color: typography.color,
          }}
        >
          moodlines
        </div>
      )}
    </div>
  );
});
