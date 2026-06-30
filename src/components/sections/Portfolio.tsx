"use client";

import { useRef, useState } from "react";
import {
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";
import { portfolio, portfolioFilters, portfolioSection } from "@/lib/content";

type Filter = (typeof portfolioFilters)[number];

/**
 * Portfolio — 좌측 컬럼 하단. 업종 필터 + 가로 카드 슬라이더.
 * 한 화면 레이아웃에 맞춰 컴팩트 (작은 4:3 카드).
 */
export default function Portfolio() {
  const [selected, setSelected] = useState<Filter>("전체");
  const trackRef = useRef<HTMLUListElement>(null);

  const items =
    selected === "전체"
      ? portfolio
      : portfolio.filter((item) => item.category === selected);

  function slide(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  function selectFilter(f: Filter) {
    setSelected(f);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }

  return (
    <section id="portfolio">
      <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl lg:text-[clamp(1.25rem,2.7vh,1.9rem)]">
        {portfolioSection.title}
      </h2>

      {/* 업종 필터 칩 */}
      <div className="mt-4 -mx-1 overflow-x-auto px-1 lg:mt-[clamp(0.6rem,1.8vh,1.25rem)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2">
          {portfolioFilters.map((filter) => {
            const active = selected === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => selectFilter(filter)}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-4 py-1.5 text-center text-sm font-semibold transition-colors ${
                  active
                    ? "border border-brand bg-white text-brand"
                    : "border border-line bg-white text-slate-600 hover:bg-surface"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* 갤러리 슬라이더 (prev/next) */}
      {items.length > 0 ? (
        <div className="relative mt-4 lg:mt-[clamp(0.6rem,1.8vh,1.25rem)]">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="이전 사례"
            className="absolute -left-3 top-[38%] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:bg-surface"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="다음 사례"
            className="absolute -right-3 top-[38%] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:bg-surface"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          <ul
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item) => (
              <li
                key={item.id}
                className="group w-40 shrink-0 snap-start sm:w-44 lg:w-[clamp(9.5rem,18vh,12.5rem)]"
              >
                {/* 4:3 비율 영상 placeholder */}
                <div className="media-ph aspect-[4/3] rounded-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <PlayIcon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-sm font-semibold text-ink lg:text-[clamp(0.85rem,1.7vh,1.05rem)]">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 lg:text-[clamp(0.75rem,1.4vh,0.9rem)]">
                  {item.result}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-8 text-center text-sm text-slate-500">
          준비 중입니다. 곧 더 많은 사례를 만나보실 수 있습니다.
        </p>
      )}
    </section>
  );
}
