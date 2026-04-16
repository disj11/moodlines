import { useEditorStore } from '../store/useEditorStore';

const PLACEHOLDER = `오늘 떠오른 문장을 적어보세요.
아주 짧아도 괜찮습니다.`;

export function TextInput() {
  const text = useEditorStore((s) => s.text);
  const setText = useEditorStore((s) => s.setText);

  return (
    <div className="flex flex-col">
      <label htmlFor="moodline-text" className="mb-2 text-sm text-slate-400">
        당신의 글
      </label>
      <textarea
        id="moodline-text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={PLACEHOLDER}
        maxLength={500}
        rows={6}
        className="w-full resize-y rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-base leading-relaxed text-slate-100 outline-none placeholder:text-slate-600 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/30"
      />
      <div className="mt-1 text-right text-xs text-slate-500">
        {text.length} / 500
      </div>
    </div>
  );
}
