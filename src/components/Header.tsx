"use client";

import { useState } from "react";
import { MenuIcon, CloseIcon, PlayIcon } from "@/components/ui/Icons";
import ContactTrigger from "@/components/ContactTrigger";
import { nav } from "@/lib/content";

/**
 * 상단 고정 헤더 (높이 64px). 좌/우 2단 본문·풋터와 동일 폭(max-w-[1600px])으로 정렬.
 * 데스크탑: 로고 + 중앙 내비 + 상담 문의 버튼. 모바일: 햄버거 토글.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-4 px-6 lg:px-8">
        {/* 로고 */}
        <a href="#top" className="flex items-center gap-2 font-bold text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
            <PlayIcon className="h-4 w-4" />
          </span>
          <span className="text-lg tracking-tight">쇼츠닷컴</span>
        </a>

        {/* 데스크탑 내비 */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* 데스크탑 CTA */}
        <ContactTrigger className="hidden rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark md:inline-flex">
          상담 문의하기
        </ContactTrigger>

        {/* 모바일 토글 */}
        <button
          type="button"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* 모바일 메뉴 */}
      {open && (
        <div className="border-t border-line bg-white md:hidden">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col px-6 py-3 lg:px-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-slate-700 hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
            <ContactTrigger
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-brand px-4 py-3 text-center text-base font-semibold text-white"
            >
              상담 문의하기
            </ContactTrigger>
          </div>
        </div>
      )}
    </header>
  );
}
