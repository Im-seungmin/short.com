import Container from "@/components/ui/Container";
import { pricing } from "@/lib/content";

/**
 * 요금제 섹션. 3개 플랜(Starter / Growth / Premium) — 동일 카드.
 * NOTE: 요금제 내용은 추후 Vercel KV 관리자에서 수정·관리된다 (기획서).
 */
export default function Pricing() {
  return (
    <section id="pricing" className="bg-surface py-16 sm:py-24">
      <Container>
        {/* 헤더 */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {pricing.title}
          </h2>
        </div>

        {/* 플랜 카드 (동일 스타일) */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {pricing.plans.map((plan) => (
            <div
              key={plan.id}
              className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 shadow-sm"
            >
              <h3 className="text-lg font-bold text-ink">{plan.name}</h3>

              <p className="mt-4 text-4xl font-bold tracking-tight text-ink">
                {plan.price}
              </p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-brand"
                      aria-hidden="true"
                    />
                    <span className="text-slate-600">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.cta.href}
                className="mt-auto inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                {plan.cta.label}
              </a>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
