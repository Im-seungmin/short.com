import {
  PlayIcon,
  InstagramIcon,
  YoutubeIcon,
  KakaoIcon,
} from "@/components/ui/Icons";
import { company, footer } from "@/lib/content";

/**
 * 다크 풋터 — 한 화면 레이아웃의 하단 슬림 바 (mockup 하단 바).
 * lg: 한 줄(브랜드 · 내비 · 연락처 · SNS). 모바일: 줄바꿈 스택.
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-ink-line bg-ink text-slate-300"
    >
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-6 py-3 text-xs lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
        {/* 브랜드 + 태그라인 */}
        <div className="flex items-center gap-2 text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand">
            <PlayIcon className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold tracking-tight">쇼츠닷컴</span>
          <span className="hidden text-slate-400 sm:inline">
            {footer.tagline}
          </span>
        </div>

        {/* 내비 */}
        <nav className="flex flex-wrap gap-x-4 gap-y-1 text-slate-400">
          {footer.nav.map((label) => (
            <a key={label} href="#top" className="hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        {/* 연락처 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400">
          <span className="text-slate-300">{company.legalName}</span>
          {company.phones.map((p) => (
            <a
              key={p}
              href={`tel:${p.replace(/-/g, "")}`}
              className="hover:text-white"
            >
              {p}
            </a>
          ))}
          <a href="/privacy" className="hover:text-white">
            개인정보처리방침
          </a>
        </div>

        {/* SNS (링크 추후 제공) */}
        <div className="flex items-center gap-2">
          {[InstagramIcon, YoutubeIcon, KakaoIcon].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="SNS 링크 (추후 제공)"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
