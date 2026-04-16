export type Background =
  | { kind: 'gradient'; from: string; to: string; angle: number }
  | { kind: 'solid'; color: string }
  | { kind: 'textured'; from: string; to: string; angle: number; dotColor: string };

export type TextAlign = 'left' | 'center' | 'right';
export type VerticalPosition = 'top' | 'center' | 'bottom';
export type Density = 'compact' | 'normal' | 'airy';

export interface Typography {
  fontFamily: string;
  fontWeight: number;
  fontStyle?: 'normal' | 'italic';
  letterSpacing: string;
  lineHeight: number;
  color: string;
  align: TextAlign;
}

export interface Layout {
  density: Density;
  verticalPosition: VerticalPosition;
}

export interface Mood {
  id: string;
  name: string;
  description: string;
  background: Background;
  typography: Typography;
  quoteMark?: boolean;
  dividerColor?: string;
  layout?: Layout;
}
