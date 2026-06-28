import Container from "@/components/ui/Container";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";
import { results } from "@/lib/content";

/**
 * Results — 실제 고객 성과 (다크 섹션).
 * 1:1 영상 placeholder + 카운트 4개 한 줄 정렬 (mockup 다크 카드).
 */
export default function Results() {
  return (
    <section id="results" className="bg-ink py-16 sm:py-24">
      <Container>
        {/* 헤더 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {results.title}
          </h2>
        </div>

        {/* 다크 카드: 1:1 영상 + 카운트 한 줄 */}
        <div className="mt-12 rounded-2xl border border-ink-line bg-ink-soft p-6 sm:p-8">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-10">
            {/* 1:1 영상 placeholder (height 유지) */}
            <div className="media-ph aspect-square h-44 w-44 shrink-0 rounded-xl sm:h-52 sm:w-52">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                <PlayIcon className="h-6 w-6" aria-hidden="true" />
              </span>
            </div>

            {/* 카운트 4개 한 줄 */}
            <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4">
              {results.stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="text-xs font-semibold tracking-wider text-brand">
                    {stat.caption}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 더 많은 성과 사례 보기 */}
        <div className="mt-10 flex justify-center">
          <a
            href={results.moreCta.href}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {results.moreCta.label}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </section>
  );
}
