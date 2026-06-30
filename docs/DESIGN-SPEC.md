# DESIGN-SPEC — 쇼츠닷컴 랜딩 (섹션 빌드 계약)

섹션 컴포넌트를 만드는 모든 에이전트가 **반드시** 따르는 공유 규칙. 이걸 어기면 섹션 간 톤이 깨진다.

## 0. 먼저 읽을 것
- `src/lib/content.ts` — 모든 카피·통계·요금제·포트폴리오. **하드코딩 금지, 여기서 import.**
- `src/components/ui/Container.tsx` — 가로폭 컨테이너. 섹션 본문은 `<Container>` 로 감싼다.
- `src/components/ui/Icons.tsx` — 인라인 SVG 아이콘. **아이콘은 여기서만 가져온다 (새 의존성 금지).**
- `src/app/globals.css` — 디자인 토큰 + `media-ph` 유틸.
- mockup 원본 이미지 2장 (참고용, 톤 매칭):
  - `<SCRATCH>/page1.png` (Hero·통계·포트폴리오 캐러셀)
  - `<SCRATCH>/page2.png` (Why 프로세스·실제 성과 다크카드·요금제)

## 1. 레이아웃 원칙 (가장 중요)
- **좌/우 2단, 한 화면(스크롤 없음).** mockup 그대로 데스크탑(lg+)은 한 뷰포트에 전부 들어간다. 좌단 = Hero+통계바+Portfolio, 우단 = Process+Results+Pricing. 페이지 컴포지션은 `src/app/page.tsx` 의 `lg:grid-cols-2`.
  - (히스토리: 한때 단일 컬럼 세로 스크롤로 평탄화했으나, 사용자 요청으로 mockup 의 2단 한 화면으로 환원함.)
- **한 화면 = 컴팩트.** 섹션은 full-bleed bg/`py-24` 를 쓰지 않고 컬럼이 패딩·배경을 준다. 섹션 컴포넌트는 `<section id="...">` + 컴팩트 콘텐츠만 반환. 폰트/여백을 줄여 컬럼 높이에 맞춘다.
- 문의 폼은 섹션이 아니라 **팝업(`ContactModal`)**. 상담/문의 CTA 는 `ContactTrigger` 로 연다 (`#contact` 앵커 없음).
- 완전 반응형. 모바일 우선 (숏폼 고객은 모바일에서 많이 봄). **모바일은 좌→우 컬럼이 위→아래로 쌓여 스크롤**(한 화면은 lg+ 한정, 모바일은 전부 못 담음).

## 2. 디자인 토큰 (Tailwind v4 — 클래스로 사용)
- 브랜드 블루: `bg-brand` `text-brand` `border-brand` (#2563eb), hover `bg-brand-dark`. 연한 배경 `bg-brand-light`.
- 다크 면(성과 카드 등): `bg-ink` (#0f172a) / `bg-ink-soft` / 경계 `border-ink-line`. 다크 위 텍스트 `text-white` / `text-slate-300/400`.
- 중립: 본문 텍스트 `text-slate-600`, 제목 `text-ink`, 옅은 배경 `bg-surface` (#f8fafc), 경계선 `border-line`.
- 폰트는 전역 Pretendard 적용됨 — 따로 지정 불필요.
- 둥근모서리: 카드 `rounded-2xl`, 버튼/칩 `rounded-lg`/`rounded-full`. 그림자 절제 (`shadow-sm`, 강조 카드만 `shadow-lg`).

## 3. 섹션 헤더 패턴 (통일)
```tsx
<div className="text-center"> {/* 또는 좌측정렬 — 섹션 지시 따름 */}
  <p className="text-sm font-semibold uppercase tracking-wider text-brand">{eyebrow}</p>
  <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{title}</h2>
</div>
```
- 페이지 H1 은 Hero 에만 (SEO). 나머지 섹션 제목은 `<h2>`.

## 4. 이미지/영상 placeholder (요청: 비워둠)
실제 이미지/영상 대신 회색 박스 + 아이콘. 비율 유지.
```tsx
import { VideoIcon } from "@/components/ui/Icons";
<div className="media-ph aspect-video rounded-xl">
  <VideoIcon className="h-10 w-10" />
</div>
```
- 영상 썸네일 = `aspect-video` 또는 세로 숏폼이면 `aspect-[9/16]`, 가운데 `PlayIcon`.
- 인물/일반 이미지 = `ImageIcon`.
- placeholder 에 `aria-hidden` 또는 의미 있는 라벨. 절대 외부 URL/실제 파일 넣지 말 것.

## 5. 버튼
- 1차(채움): `inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark`
- 2차(외곽): `... border border-line bg-white text-ink hover:bg-surface`
- **상담/문의 CTA** 는 `<ContactTrigger>` 버튼 — `cta.label` 만 쓰고 클릭 시 `ContactModal` 팝업을 연다 (href 없음, `#contact` 앵커 금지). 길안내용 앵커(예: `results.moreCta` → `#portfolio`)만 content.ts 의 href 값을 쓴다.

## 6. 클라이언트 vs 서버
- 기본 **서버 컴포넌트** (`"use client"` 쓰지 말 것).
- 상태/이벤트 필요할 때만 client: **ContactModal**(폼 팝업), **ContactTrigger**(CTA 버튼), **Portfolio**(업종 필터 토글), **Header**(모바일 토글)만 `"use client"`.

## 7. 산출물 규칙
- 파일 1개만 작성 (지정된 경로). default export 함수명·section id 는 stub 과 동일하게 유지.
- import 는 `@/...` 별칭. 타입 안전 (any 금지).
- 새 npm 패키지 금지. 텍스트는 전부 한국어, content.ts 에서.
- 자기 파일만 수정. 다른 파일 건드리지 말 것.
