import ContactTrigger from "@/components/ContactTrigger";
import { hero } from "@/lib/content";

/**
 * Hero — 좌측 컬럼 최상단 (기획서 좌/우 2단 중 좌단 머리).
 * 한 화면 안에 들어가도록 컴팩트. CTA 는 문의 팝업(ContactTrigger)을 연다.
 */
export default function Hero() {
  return (
    <section id="hero">
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[clamp(2.1rem,4.6vh,3.9rem)]">
        {hero.headlineTop}
        <br />
        {hero.headlineBottom}
      </h1>

      <p className="mt-4 text-lg font-bold text-ink sm:text-xl lg:mt-[clamp(0.5rem,1.6vh,1.25rem)] lg:text-[clamp(1.1rem,2.2vh,1.65rem)]">
        {hero.subheadStrong}
      </p>
      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[clamp(0.9rem,1.7vh,1.2rem)]">
        {hero.subhead}
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-[clamp(0.75rem,2.2vh,1.75rem)]">
        <ContactTrigger className="inline-flex items-center justify-center rounded-lg bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:w-44 lg:py-[clamp(0.7rem,1.7vh,1.05rem)]">
          {hero.primaryCta.label}
        </ContactTrigger>
        <ContactTrigger className="inline-flex items-center justify-center rounded-lg border border-ink bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface sm:w-44 lg:py-[clamp(0.7rem,1.7vh,1.05rem)]">
          {hero.secondaryCta.label}
        </ContactTrigger>
      </div>

      {/* 통계 바 */}
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-sm sm:grid-cols-4 lg:mt-[clamp(0.75rem,2.4vh,1.75rem)]">
        {hero.stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white px-3 py-4 text-center lg:py-[clamp(0.7rem,2vh,1.4rem)]"
          >
            <p className="text-xs font-medium text-slate-500 sm:text-sm lg:text-[clamp(0.75rem,1.5vh,0.95rem)]">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[clamp(1.6rem,3.4vh,2.6rem)]">
              {stat.value}
              <span className="ml-1 text-sm font-semibold text-slate-500">
                {stat.unit}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
