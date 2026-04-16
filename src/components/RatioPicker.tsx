import { useEditorStore, type Ratio } from '../store/useEditorStore';

const OPTIONS: { value: Ratio; label: string; hint: string }[] = [
  { value: '1:1', label: '1:1', hint: '피드' },
  { value: '4:5', label: '4:5', hint: '세로' },
  { value: '9:16', label: '9:16', hint: '스토리' },
];

export function RatioPicker() {
  const ratio = useEditorStore((s) => s.ratio);
  const setRatio = useEditorStore((s) => s.setRatio);

  return (
    <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/50 p-1">
      {OPTIONS.map((opt) => {
        const active = opt.value === ratio;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRatio(opt.value)}
            aria-pressed={active}
            className={[
              'rounded-md px-3 py-1.5 text-xs transition',
              active
                ? 'bg-indigo-500 text-white'
                : 'text-slate-400 hover:text-slate-100',
            ].join(' ')}
          >
            <span className="font-semibold">{opt.label}</span>
            <span className="ml-1 text-[10px] opacity-70">{opt.hint}</span>
          </button>
        );
      })}
    </div>
  );
}
