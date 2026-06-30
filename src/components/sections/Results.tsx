import { ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";
import { results } from "@/lib/content";

/**
 * Results — 우측 컬럼 중단. 실제 고객 성과 (다크 카드).
 * 한 화면용: bg-ink 둥근 카드 안에 영상 + 카운트 4개 + CTA.
 */
export default function Results() {
  return (
    <section id="results" className="rounded-2xl bg-ink p-4 sm:p-5 lg:p-[clamp(0.9rem,2.3vh,1.5rem)]">
      <h2 className="text-center text-lg font-bold tracking-tight text-white sm:text-xl lg:text-[clamp(1.05rem,2.2vh,1.55rem)]">
        {results.title}
      </h2>

      <div className="mt-3 flex items-center gap-4 lg:mt-[clamp(0.5rem,1.8vh,1.25rem)]">
        {/* 1:1 영상 placeholder */}
        <div className="media-ph aspect-square w-24 shrink-0 rounded-xl sm:w-28 lg:w-[clamp(4.25rem,6.5vh,5.3rem)]">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white shadow-lg lg:h-[clamp(2.25rem,4.6vh,3.25rem)] lg:w-[clamp(2.25rem,4.6vh,3.25rem)]">
            <PlayIcon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        {/* 카운트 4개 — 한 줄 정렬 (기존과 동일) */}
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
          {results.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-[11px] font-semibold tracking-wider text-brand lg:text-[clamp(0.7rem,1.4vh,0.85rem)]">
                {stat.caption}
              </p>
              <p className="mt-0.5 text-xl font-bold text-white sm:text-2xl lg:text-[clamp(1.15rem,2.4vh,1.8rem)]">
                {stat.value}
              </p>
              <p className="text-xs text-slate-400 lg:text-[clamp(0.72rem,1.4vh,0.9rem)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <a
        href={results.moreCta.href}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 lg:mt-[clamp(0.5rem,1.8vh,1.25rem)] lg:py-[clamp(0.55rem,1.5vh,0.9rem)]"
      >
        {results.moreCta.label}
        <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
