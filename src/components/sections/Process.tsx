import Container from "@/components/ui/Container";
import {
  MessageIcon,
  ClipboardIcon,
  VideoIcon,
  RocketIcon,
  TargetIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";
import { process } from "@/lib/content";

// 스텝 순서에 맞춘 아이콘: 1 상담 · 2 기획 · 3 제작 · 4 업로드&운영 · 5 문의 발생
const stepIcons = [
  MessageIcon,
  ClipboardIcon,
  VideoIcon,
  RocketIcon,
  TargetIcon,
];

export default function Process() {
  return (
    <section id="process" className="bg-white py-16 sm:py-24">
      <Container>
        {/* 헤더 */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {process.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {process.title}
            <br />
            <span className="text-brand">{process.titleAccent}</span>
          </h2>
        </div>

        {/* 5단계 프로세스 */}
        <div className="mt-12 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 sm:gap-y-12 lg:mt-16 lg:grid-cols-5 lg:gap-x-4">
          {process.steps.map((step, i) => {
            const Icon = stepIcons[i];
            const isLast = i === process.steps.length - 1;
            return (
              <div
                key={step.no}
                className="relative flex flex-col items-center text-center"
              >
                {/* 원형 아이콘 배지 + 번호 */}
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                    {step.no}
                  </span>
                </div>

                {/* 이름 + 설명 */}
                <h3 className="mt-5 font-semibold text-ink">{step.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{step.desc}</p>

                {/* lg 커넥터 화살표 (모바일·태블릿 숨김) */}
                {!isLast && (
                  <ArrowRightIcon
                    className="absolute right-0 top-8 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 text-slate-300 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
