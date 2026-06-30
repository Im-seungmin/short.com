import { ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";
import { results } from "@/lib/content";

/**
 * Results — 우측 컬럼 중단. 실제 고객 성과 (다크 카드, 고정 크기·캔버스 scale).
 * 카운트 4개 한 줄 + 흰 외곽선 CTA (기존 디자인).
 */
export default function Results() {
  return (
    <section id="results" className="bg-ink p-4 sm:p-5 lg:p-[clamp(0.65rem,2vh,1rem)]">
      <h2 className="text-center text-lg font-bold tracking-tight text-white sm:text-xl lg:text-[1.2rem]">
        {results.title}
      </h2>

      <div className="mt-3 flex items-center gap-4 lg:mt-3">
        {/* 1:1 영상 placeholder */}
        <div className="media-ph aspect-square w-24 shrink-0 rounded-xl sm:w-28 lg:w-[clamp(3.5rem,7vh,4.75rem)]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lg lg:h-10 lg:w-10">
            <PlayIcon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        {/* 카운트 4개 — 한 줄 정렬 + 사이 세로 구분선 (mockup) */}
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
          {results.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={
                i > 0 ? "sm:border-l sm:border-white/15 sm:pl-4" : "sm:pl-0"
              }
            >
              <p className="text-[11px] font-semibold tracking-wider text-brand lg:text-[0.75rem]">
                {stat.caption}
              </p>
              <p className="mt-0.5 text-xl font-bold text-white sm:text-2xl lg:text-[1.3rem]">
                {stat.value}
              </p>
              <p className="text-xs text-slate-400 lg:text-[0.78rem]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a
        href={results.moreCta.href}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 lg:mt-3 lg:py-2.5"
      >
        {results.moreCta.label}
        <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
