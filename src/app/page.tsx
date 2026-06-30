import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import Pricing from "@/components/sections/Pricing";

/**
 * 쇼츠닷컴 랜딩 — 기획서 mockup 그대로 좌/우 2단, 한 화면(스크롤 없음).
 *   좌단: Hero + 통계바 + Portfolio
 *   우단: Process(Why) + Results(성과) + Pricing
 * 문의 폼은 섹션이 아니라 팝업(ContactModal) — 상담/문의 CTA 가 연다.
 * 반응형 2단 — 좌/우 각 뷰포트 50% 폭으로 가로 꽉 채움(스케일 캔버스 없음).
 * 데스크탑(lg+)은 한 화면(lg:h-dvh, 컬럼 overflow-hidden), 모바일은 위→아래 스택 스크롤.
 */
export default function Home() {
  return (
    <div id="top" className="h-full">
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        {/* 좌단 — 위→아래 꽉 채움. 좌우 패딩은 각 섹션이 가짐(컬럼엔 없음) */}
        <div className="flex flex-col gap-6 py-6 lg:min-h-0 lg:justify-between lg:gap-4 lg:overflow-hidden lg:py-[clamp(0.5rem,2vh,1.5rem)]">
          <Hero />
          <Portfolio />
        </div>

        {/* 우단 — Results 다크밴드는 full-bleed(컬럼 끝까지), 나머지는 섹션 패딩 */}
        <div className="flex flex-col gap-6 py-6 lg:min-h-0 lg:justify-between lg:gap-3 lg:overflow-hidden lg:py-[clamp(0.5rem,2vh,1.5rem)]">
          <Process />
          <Results />
          <Pricing />
        </div>
      </div>
    </div>
  );
}
