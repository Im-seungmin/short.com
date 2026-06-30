/**
 * 단일 콘텐츠 소스 (Single source of truth)
 *
 * 모든 섹션 카피·통계·요금제·포트폴리오가 여기서 나온다.
 * 추후 Vercel KV 관리자 페이지가 portfolio / pricing 을 이 구조 그대로 덮어쓴다.
 * (TODO: 추후 제공 — 표시는 placeholder 로 둔다)
 */

export const company = {
  name: "쇼츠닷컴",
  legalName: "주식회사 RIA",
  brandEn: "SHORTS.COM",
  representatives: "안상훈, 한준희",
  // 대표 전화 (기획서 주황색 = 실제 적용 값)
  phones: ["010-3973-1081", "010-8074-4590"],
  // 추후 제공 항목 — placeholder
  bizRegNo: "추후 제공",
  address: "추후 제공",
  email: "추후 제공", // 예: contact@shorts.com (확정 시 교체)
  kakaoChannelUrl: "", // 추후 제공
  snsLinks: {
    instagram: "", // 추후 제공
    youtube: "",
    threads: "",
  },
} as const;

export const nav = [
  { label: "서비스", href: "#process" },
  { label: "포트폴리오", href: "#portfolio" },
  { label: "성과 사례", href: "#results" },
  { label: "요금제", href: "#pricing" },
  { label: "회사소개", href: "#footer" },
] as const;

export const hero = {
  headlineTop: "조회수가 아닌",
  headlineBottom: "문의를 만듭니다.",
  subheadStrong: "신규 고객을 만드는 숏폼 콘텐츠",
  subhead:
    "숏폼 콘텐츠 하나로 잠재 고객의 관심을 끌고,\n상담과 예약, 실제 매출로 연결합니다.",
  primaryCta: { label: "무료 샘플 받아보기", href: "#contact" },
  secondaryCta: { label: "상담 문의하기", href: "#contact" },
  // 히어로 하단 통계 바
  stats: [
    { value: "1,250+", unit: "건", label: "누적 제작 영상" },
    { value: "215%", unit: "UP", label: "평균 문의 증가" },
    { value: "92%", unit: "이상", label: "재계약률" },
    { value: "5일", unit: "이내", label: "평균 제작 기간" },
  ],
} as const;

export const portfolioFilters = [
  "전체",
  "병원",
  "학원",
  "뷰티",
  "헬스",
  "기업",
] as const;

export type PortfolioItem = {
  id: string;
  title: string;
  result: string;
  category: (typeof portfolioFilters)[number];
};

// 추후 KV 관리자에서 추가/수정 (기획서: "생성될 때마다 추가할 수 있게")
export const portfolio: PortfolioItem[] = [
  { id: "abc-dental", title: "ABC치과", result: "신규 환자 문의 증가", category: "병원" },
  { id: "thehill-pilates", title: "더힐플스 필라테스", result: "상담 예약 증가", category: "헬스" },
  { id: "brown-cafe", title: "브라운 카페", result: "방문 고객 증가", category: "기업" },
  { id: "ivy-academy", title: "아이비 학원", result: "상담 문의 증가", category: "학원" },
  { id: "startup-brand", title: "스타트럽 브랜드", result: "서비스 문의 증가", category: "기업" },
];

export const portfolioSection = {
  eyebrow: "PORTFOLIO",
  title: "다양한 업종에서 효과를 보고 있습니다",
} as const;

export const process = {
  eyebrow: "PROCESS",
  title: "우리가 만드는 것은 영상이 아닙니다",
  titleAccent: "결과입니다.",
  steps: [
    { no: "1", name: "상담", desc: "고객의 니즈와 목표 분석" },
    { no: "2", name: "기획", desc: "데이터 기반 콘텐츠 전략 수립" },
    { no: "3", name: "제작", desc: "AI + 전문 편집으로 고퀄리티 제작" },
    { no: "4", name: "업로드 & 운영", desc: "최적의 채널에 노출 및 운영" },
    { no: "5", name: "문의 발생", desc: "상담, 예약, 매출로 이어지는 결과" },
  ],
} as const;

export const results = {
  eyebrow: "REAL RESULTS",
  title: "실제 고객 성과",
  stats: [
    { value: "215,000+", label: "누적 조회수", caption: "조회수" },
    { value: "4,350+", label: "누적 문의", caption: "문의 수" },
    { value: "18건", label: "실제 예약", caption: "예약 전환" },
    { value: "5건", label: "실제 방문", caption: "방문 전환" },
  ],
  moreCta: { label: "더 많은 성과 사례 보기", href: "#portfolio" },
} as const;

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  features: string[];
  highlight: boolean;
  cta: { label: string; href: string };
};

// 추후 KV 관리자에서 수정 (기획서: "요금제 수정 필요")
export const pricing = {
  eyebrow: "PRICING",
  title: "합리적인 가격으로 최고의 결과를",
  note: "업종과 목표에 따라 맞춤 제안 가능",
  plans: [
    {
      id: "starter",
      name: "Starter",
      price: "월 50만원",
      priceNote: "",
      features: ["숏폼 영상 4편 / 월", "기본 기획 및 편집", "업로드 가이드 제공"],
      highlight: false,
      cta: { label: "상담 문의", href: "#contact" },
    },
    {
      id: "growth",
      name: "Growth",
      price: "월 80만원",
      priceNote: "",
      features: ["숏폼 영상 8편 / 월", "맞춤 기획 및 편집", "업로드 + 해시태그 전략"],
      highlight: true,
      cta: { label: "상담 문의", href: "#contact" },
    },
    {
      id: "premium",
      name: "Premium",
      price: "별도 문의",
      priceNote: "",
      features: ["맞춤형 영상 무제한", "SNS 운영 대행 포함", "성과 리포트 제공"],
      highlight: false,
      cta: { label: "상담 문의", href: "#contact" },
    },
  ] as PricingPlan[],
} as const;

// 문의 폼 옵션 (기획서 "문의 폼 항목")
export const contactForm = {
  eyebrow: "CONTACT",
  title: "문의하기",
  subtitle: "남겨주시면 영업일 기준 빠르게 회신드립니다.",
  purposeOptions: [
    "신규 문의를 늘리고 싶어요",
    "예약, 방문을 늘리고 싶어요",
    "브랜드 홍보가 필요해요",
    "개원, 오픈 홍보가 필요해요",
    "우리 업종에 맞는 숏폼을 상담받고 싶어요",
    "기타",
  ],
  serviceOptions: [
    "어떤 플랜이 적합한지 상담받고 싶어요",
    "Starter",
    "Growth",
    "Premium",
    "별도 맞춤 견적이 필요해요",
  ],
  privacyHref: "/privacy",
} as const;

export const footer = {
  tagline: "조회수가 아닌 문의를 만듭니다.",
  description: "신규 고객을 만드는 숏폼 콘텐츠 플랫폼",
  nav: ["회사소개", "서비스", "포트폴리오", "성과 사례", "요금제", "고객센터"],
} as const;
