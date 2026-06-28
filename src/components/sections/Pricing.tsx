import Container from "@/components/ui/Container";
import { CheckIcon } from "@/components/ui/Icons";
import { pricing } from "@/lib/content";

/**
 * 요금제 섹션. 3개 플랜(Starter / Growth / Premium) 카드.
 * 요금제 카피·가격·features 는 src/lib/content.ts 에서만 가져온다.
 * NOTE: 요금제 내용은 추후 Vercel KV 관리자에서 수정·관리된다 (기획서).
 */
export default function Pricing() {
  return (
    <section id="pricing" className="bg-surface py-16 sm:py-24">
      <Container>
        {/* 헤더 */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {pricing.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {pricing.title}
          </h2>
        </div>

        {/* 플랜 카드 */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {pricing.plans.map((plan) => {
            const highlighted = plan.highlight;
            return (
              <div
                key={plan.id}
                className={`relative flex h-full flex-col rounded-2xl bg-white p-8 ${
                  highlighted
                    ? "border border-brand shadow-lg ring-2 ring-brand lg:scale-105"
                    : "border border-line shadow-sm"
                }`}
              >
                {/* 추천 배지 (강조 카드) */}
                {highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-semibold text-white">
                    추천
                  </span>
                )}

                <h3 className="text-lg font-bold text-ink">{plan.name}</h3>

                <p className="mt-4 text-4xl font-bold tracking-tight text-ink">
                  {plan.price}
                </p>
                {plan.priceNote && (
                  <p className="mt-1 text-sm text-slate-500">{plan.priceNote}</p>
                )}

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon
                        className="mt-0.5 h-5 w-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.cta.href}
                  className={`mt-auto inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                    highlighted
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "border border-line bg-white text-ink hover:bg-surface"
                  }`}
                >
                  {plan.cta.label}
                </a>
              </div>
            );
          })}
        </div>

        {/* 맞춤 제안 안내 */}
        <p className="mt-10 text-center text-slate-500">{pricing.note}</p>
      </Container>
    </section>
  );
}
