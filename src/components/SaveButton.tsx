import { useState, type RefObject } from 'react';
import { copyPngToClipboard, downloadPng } from '../lib/exportImage';
import { makeFilename } from '../lib/filename';
import { useEditorStore } from '../store/useEditorStore';

interface Props {
  canvasRef: RefObject<HTMLDivElement | null>;
}

type Status =
  | { kind: 'idle' }
  | { kind: 'busy'; message: string }
  | { kind: 'done'; message: string }
  | { kind: 'error'; message: string };

export function SaveButton({ canvasRef }: Props) {
  const text = useEditorStore((s) => s.text);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const run = async (
    action: (node: HTMLElement) => Promise<void>,
    busyMessage: string,
    doneMessage: string,
  ) => {
    const node = canvasRef.current;
    if (!node) return;
    if (!text.trim()) {
      setStatus({ kind: 'error', message: '글을 먼저 써주세요.' });
      window.setTimeout(() => setStatus({ kind: 'idle' }), 2200);
      return;
    }
    setStatus({ kind: 'busy', message: busyMessage });
    try {
      await action(node);
      setStatus({ kind: 'done', message: doneMessage });
    } catch (e) {
      const message = e instanceof Error ? e.message : '저장에 실패했어요.';
      setStatus({ kind: 'error', message });
    } finally {
      window.setTimeout(() => setStatus({ kind: 'idle' }), 2200);
    }
  };

  const busy = status.kind === 'busy';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            run(
              (node) => downloadPng(node, makeFilename(text)),
              '이미지 만드는 중…',
              '저장했어요 ✓',
            )
          }
          className="rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          이미지로 저장
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            run(
              (node) => copyPngToClipboard(node),
              '복사 중…',
              '클립보드에 복사했어요 ✓',
            )
          }
          className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-2.5 text-sm text-slate-200 transition hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          복사
        </button>
      </div>
      {status.kind !== 'idle' && (
        <div
          role="status"
          className={[
            'text-xs',
            status.kind === 'error' ? 'text-rose-400' : 'text-slate-400',
          ].join(' ')}
        >
          {status.message}
        </div>
      )}
    </div>
  );
}
