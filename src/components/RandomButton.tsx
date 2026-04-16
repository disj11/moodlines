import { pickRandomMood } from '../lib/randomMood';
import { useEditorStore } from '../store/useEditorStore';

export function RandomButton() {
  const moodId = useEditorStore((s) => s.moodId);
  const setMood = useEditorStore((s) => s.setMood);
  const shuffleVariant = useEditorStore((s) => s.shuffleVariant);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setMood(pickRandomMood(moodId).id)}
        className="flex items-center gap-2 rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg transition hover:brightness-110"
      >
        <span aria-hidden>🎲</span>
        랜덤으로 골라줘
      </button>
      <button
        type="button"
        onClick={shuffleVariant}
        className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-slate-200 transition hover:border-slate-500"
        title="같은 분위기 안에서 약간의 변주"
      >
        <span aria-hidden>🔀</span>
        이 분위기 변주
      </button>
    </div>
  );
}
