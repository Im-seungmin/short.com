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
const stepIcons = [MessageIcon, ClipboardIcon, VideoIcon, RocketIcon, TargetIcon];

/**
 * Process — 우측 컬럼 최상단. "우리가 만드는 것은 결과입니다" + 5단계 (고정 크기, 캔버스 scale).
 */
export default function Process() {
  return (
    <section id="process" className="px-6 lg:px-8">
      <h2 className="text-center text-xl font-bold tracking-tight text-ink sm:text-2xl lg:text-[1.35rem]">
        {process.title}
        <br />
        {process.titleAccent}
      </h2>

      <div className="mt-5 grid grid-cols-5 gap-x-2 lg:mt-4">
        {process.steps.map((step, i) => {
          const Icon = stepIcons[i];
          const isLast = i === process.steps.length - 1;
          return (
            <div
              key={step.no}
              className="relative flex flex-col items-center text-center"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-brand lg:h-[clamp(2.4rem,4.8vh,3rem)] lg:w-[clamp(2.4rem,4.8vh,3rem)]">
                <Icon className="h-5 w-5 lg:h-5 lg:w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-2 text-xs font-semibold text-ink sm:text-sm lg:text-[0.85rem]">
                {step.name}
              </h3>
              <p className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs lg:text-[0.75rem]">
                {step.desc}
              </p>

              {!isLast && (
                <ArrowRightIcon
                  className="absolute right-0 top-[22px] h-4 w-4 -translate-y-1/2 translate-x-1/2 text-slate-300 lg:top-6"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
