import { toPng } from 'html-to-image';

const EXPORT_OPTIONS = {
  pixelRatio: 2,
  cacheBust: true,
} as const;

async function waitForFonts(): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }
}

async function renderPng(node: HTMLElement): Promise<string> {
  await waitForFonts();
  // iOS Safari first-render sometimes drops web fonts; the second call is reliable.
  await toPng(node, EXPORT_OPTIONS);
  return toPng(node, EXPORT_OPTIONS);
}

export async function downloadPng(node: HTMLElement, filename: string): Promise<void> {
  const dataUrl = await renderPng(node);
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function copyPngToClipboard(node: HTMLElement): Promise<void> {
  if (typeof ClipboardItem === 'undefined') {
    throw new Error('이 브라우저에서는 클립보드 복사를 지원하지 않아요.');
  }
  const dataUrl = await renderPng(node);
  const blob = await (await fetch(dataUrl)).blob();
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
}
