import ContactTrigger from "@/components/ContactTrigger";
import { hero } from "@/lib/content";

/**
 * Hero — 좌측 컬럼 최상단. 1600×900 캔버스 기준 고정 크기(FitToScreen 이 통째 scale).
 * CTA 는 문의 팝업(ContactTrigger)을 연다.
 */
export default function Hero() {
  return (
    <section id="hero" className="px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[clamp(2rem,4.6vh,2.9rem)]">
        {hero.headlineTop}
        <br />
        {hero.headlineBottom}
      </h1>

      <p className="mt-4 text-lg font-bold text-ink sm:text-xl lg:text-[1.3rem]">
        {hero.subheadStrong}
      </p>
      <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600 sm:text-base lg:text-[1rem]">
        {hero.subhead}
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-5">
        {/* 무료 샘플 받아보기 — 모달 미연결(사용자 지시: 폼은 "상담 문의하기"에서만) */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:w-44 lg:py-3"
        >
          {hero.primaryCta.label}
        </button>
        <ContactTrigger className="inline-flex items-center justify-center rounded-lg border border-ink bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface sm:w-44 lg:py-3">
          {hero.secondaryCta.label}
        </ContactTrigger>
      </div>

      {/* 통계 바 */}
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-sm sm:grid-cols-4 lg:mt-5">
        {hero.stats.map((stat) => (
          <div key={stat.label} className="bg-white px-3 py-4 text-center lg:py-[clamp(0.45rem,1.7vh,0.95rem)]">
            <p className="text-xs font-medium text-slate-500 sm:text-sm lg:text-[0.85rem]">
              {stat.label}
            </p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl lg:text-[clamp(1.35rem,3.2vh,1.9rem)]">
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
