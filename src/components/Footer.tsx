import {
  PlayIcon,
  InstagramIcon,
  YoutubeIcon,
  KakaoIcon,
} from "@/components/ui/Icons";
import { company, footer } from "@/lib/content";

/**
 * 다크 풋터 — 기획서 mockup 그대로: 둥근 다크 바 1줄.
 * [로고 + 태그라인] · [내비] · [전화 + 이메일] · [SNS 아이콘]
 * (대표명/사업자등록번호/copyright/개인정보처리방침 등은 mockup 에 없음 → 미표시)
 */
export default function Footer() {
  return (
    <footer id="footer" className="px-4 pb-4 lg:px-5 lg:pb-5">
      <div className="flex flex-col gap-4 rounded-2xl bg-ink px-6 py-4 text-slate-300 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
        {/* 로고 + 태그라인 */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
              <PlayIcon className="h-4 w-4" />
            </span>
            <span className="text-base font-bold tracking-tight">쇼츠닷컴</span>
            <span className="text-[10px] font-medium tracking-widest text-slate-500">
              {company.brandEn}
            </span>
          </div>
          <div className="text-xs leading-relaxed text-slate-400">
            <p className="font-semibold text-white">{footer.tagline}</p>
            <p>{footer.description}</p>
          </div>
        </div>

        {/* 내비 */}
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-slate-300">
          {footer.nav.map((label) => (
            <a key={label} href="#top" className="hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        {/* 연락처 */}
        <div className="text-xs leading-relaxed text-slate-400">
          <p>
            {company.phones.map((p, i) => (
              <span key={p}>
                <a
                  href={`tel:${p.replace(/-/g, "")}`}
                  className="hover:text-white"
                >
                  {p}
                </a>
                {i < company.phones.length - 1 && " / "}
              </span>
            ))}
          </p>
          <p>이메일 {company.email}</p>
        </div>

        {/* SNS (링크 추후 제공) */}
        <div className="flex items-center gap-3">
          {[InstagramIcon, YoutubeIcon, KakaoIcon].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="SNS 링크 (추후 제공)"
              className="text-slate-300 transition-colors hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
