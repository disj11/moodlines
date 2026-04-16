import { presets } from '../moods';
import type { Background } from '../moods/types';
import { useEditorStore } from '../store/useEditorStore';

function swatchStyle(bg: Background) {
  switch (bg.kind) {
    case 'gradient':
      return { backgroundImage: `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})` };
    case 'solid':
      return { background: bg.color };
    case 'textured':
      return { backgroundImage: `linear-gradient(${bg.angle}deg, ${bg.from}, ${bg.to})` };
  }
}

export function MoodPicker() {
  const moodId = useEditorStore((s) => s.moodId);
  const setMood = useEditorStore((s) => s.setMood);

  return (
    <div>
      <div className="mb-3 text-sm text-slate-400">분위기</div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {presets.map((m) => {
          const active = m.id === moodId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMood(m.id)}
              aria-pressed={active}
              className={[
                'group rounded-xl border p-3 text-left transition',
                active
                  ? 'border-indigo-400 ring-2 ring-indigo-400/50'
                  : 'border-slate-800 hover:border-slate-600',
              ].join(' ')}
            >
              <div
                aria-hidden
                className="mb-2 h-14 w-full rounded-md"
                style={swatchStyle(m.background)}
              />
              <div className="text-sm font-medium text-slate-100">{m.name}</div>
              <div className="text-xs text-slate-500">{m.description}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
