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
 * 헤더+2단 콘텐츠+푸터 전체가 FitToScreen 의 1600×900 캔버스 안에 있고, 창 크기에 맞춰
 * 통째 scale 된다 → 노트북이든 모니터든 폰트·간격·레이아웃 비율 100% 동일(작게 축소될 뿐).
 * 좌/우는 각 50% 폭, 좌우 패딩(px-8) 유지. 폰(<768px)은 컬럼이 위→아래로 쌓여 스크롤.
 */
export default function Home() {
  return (
    <div id="top" className="h-full">
      <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 lg:grid-cols-2">
        {/* 좌단 — 위→아래 꽉 채움(justify-between) */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:justify-between lg:gap-4 lg:overflow-hidden lg:px-8 lg:py-3">
          <Hero />
          <Portfolio />
        </div>

        {/* 우단 — 위→아래 꽉 채움 */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:justify-between lg:gap-3 lg:overflow-hidden lg:px-8 lg:py-3">
          <Process />
          <Results />
          <Pricing />
        </div>
      </div>
    </div>
  );
}
