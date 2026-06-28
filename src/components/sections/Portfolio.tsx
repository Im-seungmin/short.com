"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import { PlayIcon } from "@/components/ui/Icons";
import { portfolio, portfolioFilters, portfolioSection } from "@/lib/content";

type Filter = (typeof portfolioFilters)[number];

export default function Portfolio() {
  const [selected, setSelected] = useState<Filter>("전체");

  const items =
    selected === "전체"
      ? portfolio
      : portfolio.filter((item) => item.category === selected);

  return (
    <section id="portfolio" className="bg-surface py-16 sm:py-24">
      <Container>
        {/* 섹션 헤더 */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {portfolioSection.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {portfolioSection.title}
          </h2>
        </div>

        {/* 업종 필터 칩 */}
        <div className="mt-10 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex w-max gap-2 sm:w-full sm:flex-wrap sm:justify-center">
            {portfolioFilters.map((filter) => {
              const active = selected === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelected(filter)}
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

        {/* 카드 그리드 / 빈 결과 안내 */}
        {items.length > 0 ? (
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
            {items.map((item) => (
              <li key={item.id} className="group">
                <div className="media-ph aspect-[9/16] rounded-xl transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <PlayIcon className="h-9 w-9" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.result}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 text-center text-slate-500">
            준비 중입니다. 곧 더 많은 사례를 만나보실 수 있습니다.
          </p>
        )}
      </Container>
    </section>
  );
}
