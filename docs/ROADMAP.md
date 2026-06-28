# ROADMAP — 쇼츠닷컴 랜딩

## Phase 1 — UI/UX (랜딩페이지) ✅ 완료
- [x] Next.js 16 App Router + TS + Tailwind v4 스캐폴드
- [x] 디자인 토큰 + Pretendard 자체호스팅 + ko 로케일
- [x] 단일 콘텐츠 소스 (`src/lib/content.ts`)
- [x] Header (컴팩트 64px) / Footer (다크) / FloatingCTA (카톡·전화)
- [x] Hero (헤드라인·CTA·통계 바)
- [x] Portfolio (업종 필터 + 영상 placeholder 그리드)
- [x] Process (5단계 프로세스)
- [x] Results (다크 성과 섹션)
- [x] Pricing (Starter/Growth/Premium, Growth 강조)
- [x] Contact (문의 폼 — UI 전용, 검증/성공 상태)
- [x] 세로 1단 스크롤 레이아웃 (mockup 좌/우 2단 재배치)
- [x] 이미지/영상 회색 박스 placeholder
- [x] SEO 기본: metadata, sitemap.ts, robots.ts / 개인정보처리방침 페이지
- [x] 빌드·린트 통과, 브라우저 시각 검증

## Phase 2 — 관리자 페이지 (Vercel KV)
- [ ] Vercel KV 연동 (포트폴리오 CRUD)
- [ ] 요금제 수정 기능
- [ ] 관리자 인증
- [ ] content.ts → KV 데이터 소스 전환

## Phase 3 — API / 외부 연동 (정보 확정 후)
- [ ] 문의 폼 제출 → 이메일/문자 알림 (현재 UI 전용)
- [ ] GA4 / 네이버 애널리틱스 (measurement ID 필요)
- [ ] 카카오톡 채널 연결 (채널 URL 필요)
- [ ] 구글 서치콘솔 / 네이버 서치어드바이저 등록
- [ ] 사업자 정보 확정 반영 (사업자번호·주소·이메일)
- [ ] 개인정보처리방침 정식본 (법무 검토)
