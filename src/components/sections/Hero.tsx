import Container from "@/components/ui/Container";
import { PlayIcon } from "@/components/ui/Icons";
import { hero } from "@/lib/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="bg-gradient-to-b from-white via-white to-brand-light pt-16 pb-16 sm:pt-24 sm:pb-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* 텍스트 (모바일 상단 / lg 좌측) */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {hero.headlineTop}
              <br />
              <span className="text-brand">{hero.headlineBottom}</span>
            </h1>

            <p className="mt-6 text-lg font-bold text-ink sm:text-xl">
              {hero.subheadStrong}
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.subhead}
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-lg border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* 비주얼: 세로 숏폼 폰 placeholder (모바일 하단 중앙 / lg 우측) */}
          <div className="flex justify-center lg:justify-end">
            <div className="media-ph aspect-[9/16] w-full max-w-[280px] rounded-2xl shadow-lg">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-brand shadow-md">
                <PlayIcon className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="sr-only">숏폼 영상 미리보기</span>
            </div>
          </div>
        </div>

        {/* 전체폭 통계 바 */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-sm sm:mt-20 sm:grid-cols-4">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="bg-white px-4 py-7 text-center">
              <p className="text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
                {stat.value}
                <span className="ml-1 text-base font-semibold text-ink">
                  {stat.unit}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
