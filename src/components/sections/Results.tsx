import Container from "@/components/ui/Container";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";
import { results } from "@/lib/content";

/**
 * Results — 실제 고객 성과 (다크 섹션).
 * lg: 좌측 영상 placeholder + 우측 통계 / 모바일: 위→아래 stacked.
 */
export default function Results() {
  return (
    <section id="results" className="bg-ink py-16 sm:py-24">
      <Container>
        {/* 헤더 */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {results.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {results.title}
          </h2>
        </div>

        {/* 영상 + 통계 */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* 영상 placeholder (다크 위에서도 보이도록 카드로 감쌈) */}
          <div className="rounded-2xl border border-ink-line bg-ink-soft p-2 shadow-lg">
            <div className="media-ph aspect-video rounded-xl">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-lg">
                <PlayIcon className="h-7 w-7" aria-hidden="true" />
              </span>
            </div>
          </div>

          {/* 통계 4개 */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {results.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-ink-line bg-ink-soft p-5 text-center sm:p-6 sm:text-left"
              >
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

        {/* 더 많은 성과 사례 보기 (다크용 외곽 버튼) */}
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
