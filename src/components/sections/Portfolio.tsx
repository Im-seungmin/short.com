"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import {
  PlayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";
import { portfolio, portfolioFilters, portfolioSection } from "@/lib/content";

type Filter = (typeof portfolioFilters)[number];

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
    <section id="portfolio" className="bg-surface py-16 sm:py-24">
      <Container>
        {/* 헤더 (좌측 정렬, mockup 준수) */}
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {portfolioSection.title}
        </h2>

        {/* 업종 필터 칩 */}
        <div className="mt-6 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2">
            {portfolioFilters.map((filter) => {
              const active = selected === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => selectFilter(filter)}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-brand text-white"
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
          <div className="relative mt-8">
            <button
              type="button"
              onClick={() => slide(-1)}
              aria-label="이전 사례"
              className="absolute -left-3 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:bg-surface sm:-left-5"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => slide(1)}
              aria-label="다음 사례"
              className="absolute -right-3 top-[40%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-ink shadow-md transition-colors hover:bg-surface sm:-right-5"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>

            <ul
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item) => (
                <li
                  key={item.id}
                  className="group w-40 shrink-0 snap-start sm:w-48 lg:w-56"
                >
                  {/* 3:4 비율 영상 placeholder */}
                  <div className="media-ph aspect-[3/4] rounded-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                    <PlayIcon className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-semibold text-ink">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.result}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-12 text-center text-slate-500">
            준비 중입니다. 곧 더 많은 사례를 만나보실 수 있습니다.
          </p>
        )}
      </Container>
    </section>
  );
}
