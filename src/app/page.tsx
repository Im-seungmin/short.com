import Hero from "@/components/sections/Hero";
import Portfolio from "@/components/sections/Portfolio";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";

/**
 * 쇼츠닷컴 랜딩 — 단일 컬럼(세로 1단) 스크롤.
 * 순서: Hero → Portfolio → Process(Why) → Results → Pricing → Contact
 * (기존 mockup 의 좌/우 2단을 위→아래 한 줄로 재배치)
 */
export default function Home() {
  return (
    <div id="top">
      <Hero />
      <Portfolio />
      <Process />
      <Results />
      <Pricing />
      <Contact />
    </div>
  );
}
