import ContactTrigger from "@/components/ContactTrigger";
import { pricing } from "@/lib/content";

/**
 * Pricing — 우측 컬럼 하단. 3개 플랜(Starter / Growth / Premium).
 * 한 화면용 컴팩트 카드. CTA 는 문의 팝업을 연다.
 * NOTE: 요금제 내용은 추후 Vercel KV 관리자에서 수정·관리된다 (기획서).
 */
export default function Pricing() {
  return (
    <section id="pricing">
      <h2 className="text-center text-lg font-bold tracking-tight text-ink sm:text-xl lg:text-[clamp(1.05rem,2.2vh,1.55rem)]">
        {pricing.title}
      </h2>

      <div className="mt-4 grid grid-cols-3 items-stretch gap-3 lg:mt-[clamp(0.6rem,1.8vh,1.25rem)]">
        {pricing.plans.map((plan) => (
          <div
            key={plan.id}
            className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 text-center shadow-sm lg:p-[clamp(0.78rem,1.5vh,1.05rem)]"
          >
            <h3 className="text-sm font-bold text-ink lg:text-[clamp(0.85rem,1.7vh,1.1rem)]">
              {plan.name}
            </h3>

            <p className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl lg:text-[clamp(1.3rem,2.8vh,2rem)]">
              {plan.price.startsWith("월 ") && (
                <span className="mr-0.5 text-sm lg:text-[clamp(0.8rem,1.5vh,1rem)]">
                  월
                </span>
              )}
              {plan.price.replace(/^월 /, "")}
            </p>

            <ul className="mx-auto mt-3 mb-4 space-y-1.5 text-left lg:mt-[clamp(0.4rem,1.2vh,0.85rem)] lg:mb-[clamp(0.45rem,1.3vh,1rem)] lg:space-y-[clamp(0.28rem,0.7vh,0.42rem)]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                    aria-hidden="true"
                  />
                  <span className="text-xs text-slate-600 lg:text-[clamp(0.72rem,1.4vh,0.92rem)]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <ContactTrigger className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink-soft lg:py-[clamp(0.45rem,1.3vh,0.75rem)] lg:text-[clamp(0.72rem,1.4vh,0.92rem)]">
              {plan.cta.label}
            </ContactTrigger>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-slate-500 lg:mt-[clamp(0.4rem,1.3vh,1rem)] lg:text-[clamp(0.72rem,1.3vh,0.88rem)]">
        {pricing.note}
      </p>
    </section>
  );
}
