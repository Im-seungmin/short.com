import ContactTrigger from "@/components/ContactTrigger";
import { pricing } from "@/lib/content";

/**
 * Pricing — 우측 컬럼 하단. 3개 플랜(Starter / Growth / Premium) — 동일 카드(고정 크기·캔버스 scale).
 * CTA 는 문의 팝업을 연다.
 * NOTE: 요금제 내용은 추후 Vercel KV 관리자에서 수정·관리된다 (기획서).
 */
export default function Pricing() {
  return (
    <section id="pricing" className="px-6 lg:px-8">
      <h2 className="text-center text-lg font-bold tracking-tight text-ink sm:text-xl lg:text-[1.2rem]">
        {pricing.title}
      </h2>

      <div className="mt-4 grid grid-cols-3 items-stretch gap-3 lg:mt-3">
        {pricing.plans.map((plan) => (
          <div
            key={plan.id}
            className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 text-center shadow-sm lg:p-[clamp(0.6rem,1.9vh,0.9rem)]"
          >
            <h3 className="text-sm font-bold text-ink lg:text-sm">{plan.name}</h3>

            <p className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl lg:text-[1.5rem]">
              {plan.price.startsWith("월 ") && (
                <span className="mr-0.5 text-sm">월</span>
              )}
              {plan.price.replace(/^월 /, "")}
            </p>

            <ul className="mx-auto mt-3 mb-4 space-y-1.5 text-left lg:mt-3 lg:mb-3 lg:space-y-1.5">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink"
                    aria-hidden="true"
                  />
                  <span className="text-xs text-slate-600 lg:text-[0.8rem]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <ContactTrigger className="mt-auto inline-flex w-full items-center justify-center rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-ink-soft lg:py-2 lg:text-xs">
              {plan.cta.label}
            </ContactTrigger>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-xs text-slate-500 lg:mt-3 lg:text-xs">
        {pricing.note}
      </p>
    </section>
  );
}
