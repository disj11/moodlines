import { useMemo, useRef } from 'react';
import { Canvas } from './components/Canvas';
import { MoodPicker } from './components/MoodPicker';
import { RandomButton } from './components/RandomButton';
import { RatioPicker } from './components/RatioPicker';
import { SaveButton } from './components/SaveButton';
import { TextInput } from './components/TextInput';
import { applyVariant } from './lib/variant';
import { presets, presetsById } from './moods';
import { useEditorStore } from './store/useEditorStore';

export function App() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const text = useEditorStore((s) => s.text);
  const moodId = useEditorStore((s) => s.moodId);
  const ratio = useEditorStore((s) => s.ratio);
  const variant = useEditorStore((s) => s.variant);
  const watermark = useEditorStore((s) => s.watermark);
  const toggleWatermark = useEditorStore((s) => s.toggleWatermark);
  const reset = useEditorStore((s) => s.reset);

  const baseMood = presetsById[moodId] ?? presets[0]!;
  const mood = useMemo(() => applyVariant(baseMood, variant), [baseMood, variant]);

  const handleReset = () => {
    if (window.confirm('작성 중인 글과 설정이 모두 지워져요. 초기화할까요?')) {
      reset();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-900 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Moodlines</h1>
            <p className="text-sm text-slate-500">글에 분위기를 입히다</p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-slate-500 transition hover:text-slate-300"
          >
            초기화
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-[1fr_auto]">
        <section className="flex flex-col gap-5">
          <TextInput />
          <MoodPicker />
          <RandomButton />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <RatioPicker />
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-400">
              <input
                type="checkbox"
                checked={watermark}
                onChange={toggleWatermark}
                className="h-3.5 w-3.5 accent-indigo-400"
              />
              워터마크
            </label>
          </div>
        </section>

        <section className="flex flex-col items-center gap-4 lg:items-start">
          <div className="text-sm text-slate-400">미리보기</div>
          <Canvas
            ref={canvasRef}
            text={text}
            mood={mood}
            ratio={ratio}
            watermark={watermark}
          />
          <SaveButton canvasRef={canvasRef} />
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-10 pt-4 text-xs text-slate-600">
        <p>
          당신이 쓴 글은{' '}
          <strong className="text-slate-400">서버로 전송되지 않아요</strong>.
          모든 변환은 브라우저 안에서 일어납니다.
        </p>
      </footer>
    </div>
  );
}
