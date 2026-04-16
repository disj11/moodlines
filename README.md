# Moodlines

글을 감성적인 이미지 한 장으로 저장해 공유할 수 있는 웹 애플리케이션.

## 특징

- 당신이 쓴 글이 **서버로 전송되지 않습니다**. 모든 변환은 브라우저 안에서 일어납니다.
- 8종의 분위기 프리셋, 랜덤 선택, 같은 분위기 내 변주
- 1:1, 4:5, 9:16 비율 지원 (피드/세로/스토리)
- PNG 다운로드 + 클립보드 복사
- 작성 중인 글과 설정은 `localStorage` 에 자동 저장되고, 언제든 "초기화" 로 지울 수 있습니다

## 시작하기

```sh
mise install            # Node 22 + pnpm 10
pnpm install
pnpm dev                # http://localhost:5173
```

### 스크립트

| 명령 | 설명 |
|------|------|
| `pnpm dev` | 개발 서버 |
| `pnpm build` | 타입체크 + 프로덕션 빌드 |
| `pnpm preview` | 빌드 결과물 로컬 프리뷰 |
| `pnpm test` | Vitest 단위 테스트 |
| `pnpm lint` | ESLint |

## 기술 스택

- Vite 6 + React 19 + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Zustand (persist middleware)
- html-to-image (클라이언트 PNG 변환)
- `@fontsource` 한국어 폰트 번들 (Gowun Dodum, Nanum Myeongjo, IBM Plex Sans KR, Noto Serif KR)
