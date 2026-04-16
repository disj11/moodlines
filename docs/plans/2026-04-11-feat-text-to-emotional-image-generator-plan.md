---
title: 글을 감성 이미지로 변환해 저장하는 웹 서비스
type: feat
status: completed
date: 2026-04-11
---

# ✨ 글을 감성 이미지로 변환해 저장하는 웹 서비스

## Overview

사용자가 작성한 짧은 글(인용구, 일기, 생각, 감정 기록)을 입력하면, 글의 분위기에 어울리는 배경·타이포그래피·색감이 적용된 이미지로 즉시 변환하고 PNG로 저장할 수 있는 싱글 페이지 웹 애플리케이션. SNS(인스타그램, 스레드, X)에 자신의 글을 공유하고 싶지만 "텍스트만으로는 밋밋하다"고 느끼는 사용자를 타겟으로 한다.

핵심 경험은 **"글을 쓰면 즉시 한 장의 작품이 된다"** 이다. 복잡한 편집기가 아닌, 몇 번의 선택만으로 감성적인 결과물이 나오도록 설계한다.

## Problem Statement / Motivation

**현재 사용자가 겪는 불편**

- 잘 쓴 문장을 공유하고 싶지만 SNS에 그냥 텍스트로 올리면 피드에서 눈에 띄지 않는다.
- Canva, Adobe Express 같은 도구는 학습 곡선이 높고, 감성 이미지용으로는 과하게 무겁다.
- 인스타그램 스토리 기본 텍스트 모드는 커스터마이징이 제한적이고 정사각형 피드 이미지를 만들 수 없다.
- 글쓴이는 "이 문장에 어울리는 분위기"를 언어로 설명하기 어렵다 → 시각적 샘플을 보고 고르거나, "랜덤"으로 영감을 얻고 싶다.

**왜 지금인가**

- 숏폼·이미지 중심 피드에서 텍스트 콘텐츠의 도달률이 낮아지고 있다.
- "글귀 이미지" 포맷은 이미 인기가 있으나, 대부분 템플릿 장사에 그쳐 개인의 문장을 자연스럽게 담지 못한다.

## Proposed Solution

한 화면에서 완결되는 플로우:

1. **입력** — 중앙의 큰 텍스트 영역에 글을 쓴다(플레이스홀더로 예시 문장 제공).
2. **분위기 선택** — 화면 하단에 "분위기 프리셋 카드" 리스트가 있다(잔잔함, 따뜻함, 몽환, 우울, 설렘, 사색, 밤, 햇살 등). 카드 자체가 미니 프리뷰 역할을 한다.
3. **랜덤 버튼** — "🎲 랜덤으로 골라줘" 버튼 한 번으로 분위기·폰트·배경이 조합되어 바뀐다. 계속 누르면 새로운 조합이 나온다.
4. **실시간 프리뷰** — 입력과 선택이 즉시 중앙 캔버스에 반영된다.
5. **비율 선택** — 1:1(피드), 4:5(세로 피드), 9:16(스토리), 3:4 등.
6. **저장** — "이미지로 저장" 버튼 → PNG 다운로드. "클립보드로 복사"도 함께 제공.

**디자인 철학: "제약을 통한 감성"**

- 사용자가 폰트 크기·색상·위치를 직접 조정하지 않는다. 분위기 프리셋에 모든 결정이 포장되어 있다.
- 선택지는 적지만, 각 선택지의 품질은 높게.
- Figma 같은 자유도가 아니라, 즉석카메라의 필터처럼 "고르고 찍으면 끝".

## Multi-Perspective Analysis

요청하신 "여러 관점" 반영:

### 1. 사용자 관점 (UX)

- **신규 사용자**: 가입/튜토리얼 없이 3초 안에 첫 이미지가 나와야 한다.
- **재방문 사용자**: 마지막에 쓴 글·분위기를 `localStorage`에 보관해 복귀 시 편집 가능.
- **접근성**: 프리셋 카드에 이름(잔잔함, 밤 등)을 시각과 텍스트로 함께 제공. 프리뷰 영역에 alt-text 설명(분위기 + 첫 문장 요약).

### 2. 크리에이터 관점 (표현력)

- **분위기 프리셋은 3층 구조**로 조합된다:
  - 배경 레이어: 그라디언트 / 단색 / 그레인 텍스처 / 은은한 패턴
  - 타이포 레이어: 한국어 감성 폰트(Pretendard, Gowun Dodum, Nanum Myeongjo, IBM Plex Sans KR 등)
  - 악센트 레이어: 구두점, 인용부호, 작은 장식 요소(이모지·심볼 금지, 오직 타이포그래픽)
- "같은 분위기 안에서 색/폰트 살짝 변주" 기능(🔀 Shuffle within mood) — 완전히 랜덤이 아닌 부분 랜덤.

### 3. 공유 관점 (소셜)

- SNS별 권장 비율 프리셋(인스타그램 피드/스토리/스레드 등).
- 저장 파일명은 글의 첫 10글자 + 타임스탬프로 자동 생성 → 갤러리에서 찾기 쉽다.
- 우하단에 선택 가능한 소형 워터마크(또는 OFF).

### 4. 개발자 관점 (아키텍처)

- **렌더링 전략**: HTML/CSS로 프리뷰를 그리고, 저장 시 [`html-to-image`](https://github.com/bubkoo/html-to-image) 로 PNG 변환. `canvas` 직접 드로잉 대비 폰트/레이아웃/한글 처리에서 유리.
- **상태 관리**: Zustand 한 개의 store로 충분(과도한 redux/context 금지).
- **스타일링**: Tailwind CSS. 프리셋은 TS 객체로 선언 → 타입 안전.
- **폰트 로딩**: `@fontsource` 혹은 Google Fonts CSS import. 초기 로드 시 필수 폰트만, 나머지는 분위기 선택 시 lazy load.

### 5. 성능 관점

- 이미지 변환은 클라이언트에서 수행(서버 비용 0). 백엔드 불필요.
- 한글 폰트는 용량이 크므로 `font-display: swap` + subset(필요 시 한글 서브셋 별도 제공).
- 프리뷰는 CSS로만 렌더, 저장 시점에만 `html-to-image` 호출.

### 6. 프라이버시 관점

- 사용자가 쓴 글은 **네트워크로 나가지 않는다**(클라이언트 완결형). CLAUDE.md 스타일로 README에 명시.
- localStorage 내용은 사용자가 언제든 "초기화" 버튼으로 지울 수 있다.

### 7. 확장 관점 (미래)

- v2에서 추가 여지: 배경 이미지 업로드, 여러 문장 슬라이드, 템플릿 공유 URL(클립보드 상태 직렬화), 다크/라이트 토글, PWA 설치.
- 지금은 v1에 포함하지 않는다. YAGNI.

## Technical Considerations

### Technology Stack

| 영역 | 선택 | 이유 |
|------|------|------|
| 런타임 버전 관리 | **mise** | 요청 사항. Node 버전 고정 |
| 패키지 매니저 | **pnpm** | 요청 사항. 빠른 설치 + 엄격한 의존성 |
| 빌드 | **Vite** | 요청 사항. HMR 속도 |
| UI | **React 19 + TypeScript** | 요청 사항 |
| 스타일링 | **Tailwind CSS v4** | 빠른 반복, 프리셋과 궁합 좋음 |
| 상태 | **Zustand** | 최소 보일러플레이트 |
| 이미지 변환 | **html-to-image** | HTML 그대로 PNG 변환, 한글·웹폰트 지원 |
| 폰트 | **@fontsource-variable** 한국어 | 로컬 번들로 프라이버시 보장 |
| 테스트 | **Vitest + React Testing Library** | Vite 기본 궁합 |
| 린트/포맷 | **ESLint + Prettier** | 관례 |

### 프로젝트 구조 (제안)

```
emotion/
├── .mise.toml                    # node 20.x lock
├── package.json                  # pnpm + vite
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── index.html
├── public/
│   └── favicon.svg
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── components/
    │   ├── TextInput.tsx         # 글 입력 영역
    │   ├── Canvas.tsx             # 프리뷰/저장 타겟 div
    │   ├── MoodPicker.tsx         # 프리셋 카드 리스트
    │   ├── RandomButton.tsx       # 🎲 랜덤
    │   ├── RatioPicker.tsx        # 1:1, 4:5, 9:16
    │   ├── SaveButton.tsx         # 저장/복사
    │   └── Watermark.tsx          # 옵셔널
    ├── moods/
    │   ├── index.ts               # Mood[] export
    │   ├── types.ts               # Mood, Background, Typography types
    │   └── presets/
    │       ├── calm.ts
    │       ├── warm.ts
    │       ├── dreamy.ts
    │       ├── melancholy.ts
    │       ├── butterfly.ts
    │       ├── reflective.ts
    │       ├── night.ts
    │       └── sunshine.ts
    ├── store/
    │   └── useEditorStore.ts     # zustand
    ├── lib/
    │   ├── exportImage.ts        # html-to-image wrapper
    │   ├── randomMood.ts         # 랜덤 선택 로직
    │   └── filename.ts           # 파일명 생성
    ├── hooks/
    │   └── usePersistDraft.ts    # localStorage sync
    └── styles/
        └── globals.css
```

### Mood 프리셋 데이터 모델 (예시)

```ts
// src/moods/types.ts
export type Background =
  | { kind: 'gradient'; from: string; to: string; angle?: number }
  | { kind: 'solid'; color: string }
  | { kind: 'textured'; color: string; texture: 'grain' | 'paper' };

export interface Typography {
  fontFamily: string;       // e.g. "'Gowun Dodum', serif"
  fontWeight: number;
  letterSpacing: string;
  lineHeight: number;
  textColor: string;
  align: 'left' | 'center' | 'right';
}

export interface Mood {
  id: string;               // 'calm'
  name: string;             // '잔잔함'
  description: string;      // '차분한 호숫가 같은'
  background: Background;
  typography: Typography;
  accent?: { quoteMark?: boolean; divider?: boolean };
}
```

```ts
// src/moods/presets/calm.ts
import type { Mood } from '../types';

export const calm: Mood = {
  id: 'calm',
  name: '잔잔함',
  description: '차분한 호숫가의 아침',
  background: {
    kind: 'gradient',
    from: '#E6F0F5',
    to: '#C9DCE7',
    angle: 160,
  },
  typography: {
    fontFamily: "'Gowun Dodum', sans-serif",
    fontWeight: 400,
    letterSpacing: '0.02em',
    lineHeight: 1.8,
    textColor: '#2B3A43',
    align: 'center',
  },
  accent: { quoteMark: true },
};
```

### 랜덤 로직

```ts
// src/lib/randomMood.ts
import { moods } from '../moods';

export function pickRandomMood(exclude?: string) {
  const pool = exclude ? moods.filter(m => m.id !== exclude) : moods;
  return pool[Math.floor(Math.random() * pool.length)];
}

// "같은 무드 내에서 변주" — 배경 angle, 폰트 서브 variant 등을 살짝 흔든다
export function shuffleWithinMood(mood: Mood): Mood { /* ... */ }
```

### 이미지 저장 흐름

```ts
// src/lib/exportImage.ts
import { toPng } from 'html-to-image';

export async function exportCanvasAsPng(
  node: HTMLElement,
  filename: string,
) {
  const dataUrl = await toPng(node, {
    pixelRatio: 2,              // @2x retina
    cacheBust: true,
    backgroundColor: undefined, // 배경은 div가 들고 있음
  });
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}
```

### mise + pnpm + vite 초기 세팅 명령(참고용)

```bash
# .mise.toml
# [tools]
# node = "20.18.0"
# pnpm = "9.12.0"

mise trust && mise install
pnpm create vite@latest . --template react-ts
pnpm install
pnpm add zustand html-to-image
pnpm add -D tailwindcss@next @tailwindcss/vite
pnpm add @fontsource/gowun-dodum @fontsource/nanum-myeongjo @fontsource-variable/pretendard
```

## System-Wide Impact

신규 프로젝트이므로 시스템 파급은 프로젝트 내부로 한정된다.

- **Interaction graph**: `TextInput`의 onChange → `useEditorStore.setText` → `Canvas` 리렌더. `MoodPicker` 선택 → `setMood` → `Canvas` 리렌더. `SaveButton` 클릭 → `Canvas` ref → `html-to-image`.
- **Error propagation**: 이미지 변환 실패(폰트 로드 실패 등) → `SaveButton`에서 try/catch, 사용자에게 "다시 시도" 토스트. 그 외 경로는 순수 렌더.
- **State lifecycle risks**: localStorage 저장은 draft 단위. 여러 탭에서 열 경우 `storage` 이벤트는 무시(마지막 쓰기 우선) — v1 범위에서 허용.
- **API surface parity**: 외부 API 없음.
- **Integration test scenarios**:
  1. 긴 한글 문장 입력 시 줄바꿈·폰트 렌더가 저장 이미지에 동일하게 나오는지
  2. 저장 시 커스텀 폰트가 완전히 로드된 상태에서 캡처되는지(race 방지)
  3. 9:16 비율에서 overflow 텍스트가 잘리지 않는지(자동 폰트 크기 감소)
  4. 랜덤 버튼 반복 클릭 시 이전과 같은 무드가 연속으로 선택되지 않는지

## Acceptance Criteria

### Functional

- [x] 텍스트 영역에 한글/영문/이모지를 입력할 수 있다.
- [x] 분위기 프리셋이 최소 **8종** 제공되고 각각 명확히 구분된다.
- [x] 프리셋 카드를 클릭하면 즉시(200ms 이내) 프리뷰가 업데이트된다.
- [x] "🎲 랜덤" 버튼은 매번 다른 분위기를 선택한다(직전과 동일하지 않음).
- [x] "🔀 Shuffle within mood" 로 같은 분위기 내 변주가 가능하다.
- [x] 이미지 비율은 1:1, 4:5, 9:16 세 가지 중 선택할 수 있다.
- [x] "이미지로 저장" 클릭 시 PNG 파일이 다운로드된다.
- [x] "클립보드로 복사"가 지원되는 브라우저에서 동작한다.
- [x] 페이지를 새로고침해도 직전 작성 중이던 글과 분위기가 복원된다.
- [x] "초기화" 버튼으로 localStorage 내용을 삭제할 수 있다.
- [x] 워터마크를 on/off 할 수 있다.

### Non-Functional

- [x] 첫 의미있는 페인트(FCP) 1.5s 이하(로컬 기준).
- [x] 저장 시 생성되는 PNG는 retina(2x) 품질이다.
- [x] 모든 UI가 모바일(375px 폭)에서 스크롤 없이 정상 동작한다.
- [x] 키보드만으로 전 플로우 이용 가능(포커스 트랩 없음).
- [x] 외부 네트워크로 글 내용이 전송되지 않는다(요청 0건).

### Quality Gates

- [x] `pnpm build` 경고 없이 통과.
- [x] `pnpm lint` 에러 0.
- [x] `pnpm test` 주요 유틸(`randomMood`, `filename`, `variant`) 단위 테스트 존재.
- [x] README 에 실행 방법·프라이버시 정책 명시.

## Implementation Phases

### Phase 1 — Scaffolding (0.5일)

- `.mise.toml` 작성(Node 20, pnpm 9)
- `pnpm create vite` react-ts 템플릿
- Tailwind v4 설치 및 `@tailwindcss/vite` 플러그인 연결
- ESLint/Prettier 기본 설정
- 디렉터리 구조 생성(위 트리)
- **Deliverable**: `pnpm dev` 로 빈 "Hello, Emotion" 화면 렌더

### Phase 2 — Core UI & State (1일)

- `useEditorStore` (Zustand): `text`, `moodId`, `ratio`, setter 들
- `TextInput` 컴포넌트(placeholder: "오늘 떠오른 문장을 적어보세요")
- `Canvas` 컴포넌트: 선택된 mood 기반 스타일 렌더, ref 노출
- `RatioPicker` 컴포넌트
- **Deliverable**: 텍스트 치면 프리뷰에 실시간 반영

### Phase 3 — Mood Presets (1일)

- `Mood` 타입 정의
- 8종 프리셋 작성(calm, warm, dreamy, melancholy, butterfly, reflective, night, sunshine)
- `MoodPicker` 카드 UI (카드가 자기 프리셋의 축소 샘플)
- 폰트 번들 설치 및 `main.tsx`에서 import
- **Deliverable**: 분위기를 바꾸면 프리뷰가 달라진다

### Phase 4 — Random & Shuffle (0.5일)

- `pickRandomMood`, `shuffleWithinMood` 구현 + 단위 테스트
- `RandomButton` 컴포넌트
- 같은 무드 내에서 작은 변주(배경 각도, 텍스트 정렬)
- **Deliverable**: 🎲 / 🔀 버튼 동작

### Phase 5 — Image Export (1일)

- `exportImage.ts` 구현
- 폰트 로드 완료 대기(`document.fonts.ready`) 후 캡처
- `SaveButton` + toast 피드백
- 클립보드 복사 (`ClipboardItem` API)
- 파일명 생성기 (첫 10자 + ISO 타임스탬프)
- **Deliverable**: 고해상도 PNG 다운로드

### Phase 6 — Polish & Persistence (0.5일)

- `usePersistDraft` 훅으로 localStorage 동기화
- 초기화 버튼
- 워터마크 토글
- 모바일 반응형 점검
- README 작성(프라이버시 명시)
- **Deliverable**: v1 완성, 배포 가능 상태

**총 예상: 약 4.5일 (1인 기준)**

## Alternative Approaches Considered

| 대안 | 장점 | 기각 이유 |
|------|------|-----------|
| `<canvas>` 직접 드로잉 | 완전한 제어, 폰트 렌더 이슈 없음 | 한글 줄바꿈·자동 줄맞춤·레이아웃 구현 비용 폭증 |
| 서버 사이드 이미지 생성(`node-canvas`, `satori`) | 일관된 결과 | 서버·비용 필요, 사용자의 글이 네트워크로 나감(프라이버시) |
| Fabric.js / Konva | 자유로운 편집 | "제약으로 감성"이라는 철학과 반대, 과잉 스펙 |
| SVG → PNG 변환 | 벡터 선명도 | SVG 폰트 임베드·한글 이슈, html-to-image가 이미 충분 |
| Redux/Jotai | 복잡한 상태 대응 | 이 규모에는 과잉, Zustand면 충분 |

## Success Metrics

v1 런칭 후 측정 가능한 지표(클라이언트 내 익명 카운터, 외부 전송 없음):

- **첫 이미지까지의 시간(TTF Image)**: 첫 방문 → 첫 저장 클릭까지 중앙값 60초 이하
- **랜덤 버튼 사용률**: 전체 저장의 30% 이상이 랜덤 경로에서 나오면 "영감" 가치 입증
- **저장 완료율**: 분위기 선택 이벤트 대비 저장 버튼 클릭 비율 50% 이상
- **재방문 시 draft 복원 사용률**: localStorage draft 로드 후 저장까지 이어지는 비율

(지표는 로컬에서만 집계. 외부 분석 도구 연동은 v2에서 검토.)

## Dependencies & Risks

### Dependencies

- `html-to-image` 의 웹폰트 캡처 정확도에 의존. 폰트 로드 타이밍 race가 핵심 리스크.
- 한글 폰트 파일 용량(보통 1–3MB/폰트). 초기 번들 크기 주의.

### Risks & Mitigation

| 리스크 | 심각도 | 대응 |
|--------|--------|------|
| `html-to-image` 가 로드되지 않은 폰트를 캡처 → 결과가 시스템 폰트로 나옴 | **High** | `document.fonts.ready` await + 캡처 직전 강제 pre-paint |
| 긴 글 입력 시 9:16 비율에서 텍스트가 넘침 | High | 글자 수에 따라 `fontSize` 자동 축소 함수 (`clamp`) |
| iOS Safari에서 `toPng` 최초 호출이 실패(알려진 이슈) | Medium | 2회 재시도, 실패 시 `toJpeg` fallback |
| Tailwind v4가 2026-04 기준 아직 RC/일부 플러그인 미지원 | Medium | 초기 설치 시 안정 채널 확인, 문제 시 v3.4로 다운그레이드 |
| 한글 폰트 번들 크기로 초기 로딩 느림 | Medium | 기본 1개 폰트만 즉시 로드, 나머지는 `import()` 지연 로딩 |
| 사용자가 이모지 입력 시 일부 폰트가 tofu(□) 표시 | Low | 이모지 fallback 폰트 체인(`Apple Color Emoji, Segoe UI Emoji`) |

## References & Research

### 로컬 학습 사항

- 신규 프로젝트라 `docs/solutions/` 또는 기존 패턴 없음. 본 계획이 첫 baseline.

### 외부 참고(계획 단계 메모 — 구현 시 최신 버전 확인 필요)

- `html-to-image` github 리포 — 폰트/CORS/픽셀 비율 옵션 문서
- Vite 5+ + Tailwind v4 통합 가이드 (`@tailwindcss/vite`)
- Zustand 최소 사용 패턴 (single store, selectors)
- `document.fonts.ready` MDN — 폰트 로드 보장
- Pretendard / Gowun Dodum / Nanum Myeongjo — 한국어 감성 타이포 레퍼런스
- Clipboard API `ClipboardItem` 브라우저 지원 현황

### 영감

- 인스타그램 스토리 텍스트 모드의 프리셋 개념
- Threads 텍스트 카드 공유 스타일
- "요즘 마음" 같은 감성 글귀 공유 서비스의 포맷

## Out of Scope (v1)

명시적으로 제외 — 구현하지 않는다:

- 회원 가입 / 로그인
- 서버 저장, 갤러리 공유 피드
- 배경 이미지 업로드
- 여러 문장 슬라이드(캐러셀)
- 커스텀 폰트 업로드
- 템플릿 공유 URL
- 다국어 UI(한국어만)
- PWA / 오프라인
- 분석 도구 연동

필요해지면 v2 계획을 별도로 작성한다.
