# PROGRESS

## 2026-06-30 (레이아웃 환원 — 2단 한 화면 + 문의 팝업)
### Completed
- **문의 폼 → 팝업(모달)**: `ContactModal`(신규, client) 로 이전, `Contact.tsx` 섹션 삭제. 상담/문의 CTA 전부 `ContactTrigger`(신규, client) 가 전역 `open-contact` 이벤트로 연다(헤더 데스크탑/모바일, Hero ×2, Pricing ×3, FloatingCTA 카톡). X·Esc·배경클릭 닫기, 포커스 진입·Tab 트랩·복귀, body 스크롤 잠금. 의존성 추가 없음.
- **레이아웃 mockup 환원**: 세로 1단 스크롤 → 기획서 좌/우 2단 **한 화면(스크롤 없음, lg+)**. page.tsx `lg:grid-cols-2` (좌: Hero+통계바+Portfolio / 우: Process+Results+Pricing). layout.tsx `lg:h-dvh lg:overflow-hidden`. 6개 섹션 전부 컴팩트 변형. Footer 슬림 1행 바. Header/columns/footer 폭 `max-w-[1600px]` 정렬.
- 모바일은 좌→우 컬럼이 위→아래로 쌓여 스크롤(한 화면은 lg+ 한정).
- DESIGN-SPEC §1/§5/§6 새 방향으로 갱신.
- 멀티에이전트 리뷰(18 agents, 4축×검증) → 확정 5건 전부 수정: 모달 포커스 관리, Esc 성공상태 리셋 누락, Header 폭 불일치, DESIGN-SPEC §5/WAITING 문서 표류.
- 검증: `tsc --noEmit` ✓, 브라우저 시각 확인(1440×900, 1366×768) ✓ — 한 화면·2단·모달·포커스·헤더 정렬 ✓.
### Next session
- 사용자 확인: 매우 낮은 뷰포트(<~750px 높이)에서 우측 컬럼 내부 스크롤 허용 여부(현재 `lg:overflow-y-auto` graceful fallback).
- (선택) FloatingCTA 와 풋터 우하단 겹침 `lg:hidden` 정리 검토.
- Phase 2 — Vercel KV 관리자 페이지.
### Blockers / Notes
- 콘솔 hydration 경고 1건은 브라우저 확장(`data-yd-*` 주입) 탓 — 코드 무관.

## 2026-06-28 (디자인 수정 2차)
### Completed
- 색상 pdf 준수: Hero 헤드라인 검정·서브헤드 파랑·통계 검정 / Process 제목 검정
- 모든 섹션 eyebrow(PORTFOLIO/PROCESS/REAL RESULTS/PRICING) 제거
- Portfolio: prev/next 캐러셀 슬라이더 + 이미지 3:4 비율 + 제목 좌측정렬
- Process: 아이콘 위 번호(1~4) 배지 제거
- Results: 영상 1:1 비율 + 카운트 4개 한 줄 정렬
- Pricing: 카드 동일화(추천 배지·하이라이트 제거) + 체크→동그라미 불릿 + "맞춤 제안" 문구 제거 + CTA 전부 파랑
- 문의하기(Contact) 섹션 제거(우선) → 상담/문의 CTA는 #footer, "더 많은 성과"는 #portfolio 로 연결. Contact.tsx 파일은 유지(추후 복구)
- 검증: build ✓ / lint ✓ / 브라우저 전 섹션 시각 확인 ✓
### Next session
- 사용자 결정: 문의하기(Contact) 섹션 복구 여부 / 복구 시 위치
- (선택) Portfolio 캐러셀 카드 폭 확대 검토
- Phase 2 — Vercel KV 관리자 페이지 착수
### Blockers / Notes
- 현재 상담/문의 CTA → #footer 임시 연결 (Contact 폼 복구 시 #contact 로 환원)
- 커밋: 9ef6b61 (디자인 수정 2차)

## 2026-06-28
### Completed
- 기획서.pdf 분석 (CID 폰트 → PNG 렌더 후 판독)
- Next.js 16 App Router + TS + Tailwind v4 프로젝트 스캐폴드
- 디자인 시스템: 브랜드 토큰(blue SaaS), Pretendard 자체호스팅, ko 로케일
- 단일 콘텐츠 소스 `src/lib/content.ts` (추후 Vercel KV 가 덮어쓸 구조)
- 공유 레이어: Container, Icons(인라인 SVG), Header(64px), Footer(다크), FloatingCTA(카톡·전화)
- 랜딩 6개 섹션 병렬 구현(에이전트): Hero / Portfolio / Process / Results / Pricing / Contact
- 레이아웃: mockup 좌/우 2단 → **세로 1단 스크롤**로 재배치 (사용자 지시)
- 이미지/영상 전부 회색 박스 placeholder
- 문의 폼 UI 전용(검증+성공 상태, 네트워크 호출 없음 — 이메일/문자 API 제외)
- SEO: metadata/sitemap/robots, /privacy 페이지
- 보안 리뷰 대응: 폰트 CDN→자체호스팅(next/font/local)
- 검증: `npm run build` ✓, `npm run lint` ✓, 브라우저 전 섹션 시각 확인 ✓

### Next session
- Phase 2 시작: Vercel KV 관리자 페이지 (포트폴리오 CRUD + 요금제 수정)
- 사용자에게 추후 제공 항목 수집 (docs/WAITING.md 참고)
- 도메인 확정 시 SITE_URL 교체

### Blockers / Notes
- 대부분의 외부 연동(이메일/문자/GA4/카톡 채널)은 키·정보 대기 (docs/WAITING.md)
- 개발 서버: `npm run dev` → http://localhost:3000
- 콘솔의 hydration 경고는 네이버 브라우저 확장(data-yd-*) 주입 때문 — 코드 이슈 아님
