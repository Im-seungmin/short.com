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
 * 데스크탑(lg+)은 1600×780 콘텐츠 캔버스 안에서 좌/우 2단을 고정 크기로 배치하고,
 * FitToScreen 이 헤더·푸터 사이 영역에 맞춰 통째 scale 한다(한 화면·무스크롤·무잘림).
 * 헤더·푸터는 캔버스 밖 full-width 실제 크기. 모바일은 컬럼이 위→아래로 쌓여 자연 스크롤.
 * 좌/우는 색·경계선으로 나누지 않고 동일 흰 배경 + 컬럼 사이 여백으로 자연스럽게 분리.
 */
export default function Home() {
  return (
    <div id="top" className="h-full">
      <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 lg:grid-cols-2 lg:gap-x-10 xl:gap-x-12">
        {/* 좌단 — 위→아래 꽉 채움(justify-between) */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:justify-between lg:gap-4 lg:overflow-hidden lg:px-8 lg:py-5">
          <Hero />
          <Portfolio />
        </div>

        {/* 우단 — 위→아래 꽉 채움 */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:justify-between lg:gap-3 lg:overflow-hidden lg:px-8 lg:py-5">
          <Process />
          <Results />
          <Pricing />
        </div>
      </div>
    </div>
  );
}
