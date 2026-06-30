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
 * 데스크탑(lg+)은 한 화면에 꽉, 모바일은 좌→우 컬럼이 위→아래로 쌓여 스크롤된다.
 * 좌/우는 색·경계선으로 나누지 않고 동일 흰 배경 + 컬럼 사이 여백으로 자연스럽게 분리.
 */
export default function Home() {
  return (
    <div id="top" className="h-full">
      <div className="mx-auto grid h-full max-w-[1600px] grid-cols-1 lg:grid-cols-2 lg:gap-x-8 xl:gap-x-12">
        {/* 좌단 */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:gap-5 lg:overflow-y-auto lg:px-8 lg:py-6 xl:gap-6">
          <Hero />
          <Portfolio />
        </div>

        {/* 우단 */}
        <div className="flex flex-col gap-6 px-6 py-6 lg:min-h-0 lg:gap-4 lg:overflow-y-auto lg:px-8 lg:py-6 xl:gap-5">
          <Process />
          <Results />
          <Pricing />
        </div>
      </div>
    </div>
  );
}
