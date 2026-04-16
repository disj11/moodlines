import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Ratio = '1:1' | '4:5' | '9:16';

export interface EditorState {
  text: string;
  moodId: string;
  ratio: Ratio;
  variant: number;
  watermark: boolean;
  setText: (text: string) => void;
  setMood: (moodId: string) => void;
  setRatio: (ratio: Ratio) => void;
  shuffleVariant: () => void;
  toggleWatermark: () => void;
  reset: () => void;
}

const INITIAL: Omit<
  EditorState,
  'setText' | 'setMood' | 'setRatio' | 'shuffleVariant' | 'toggleWatermark' | 'reset'
> = {
  text: '',
  moodId: 'calm',
  ratio: '1:1',
  variant: 0,
  watermark: false,
};

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      ...INITIAL,
      setText: (text) => set({ text }),
      setMood: (moodId) => set({ moodId, variant: 0 }),
      setRatio: (ratio) => set({ ratio }),
      shuffleVariant: () => set((s) => ({ variant: s.variant + 1 })),
      toggleWatermark: () => set((s) => ({ watermark: !s.watermark })),
      reset: () => set({ ...INITIAL }),
    }),
    {
      name: 'moodlines-draft-v1',
      partialize: (state) => ({
        text: state.text,
        moodId: state.moodId,
        ratio: state.ratio,
        watermark: state.watermark,
      }),
    },
  ),
);
