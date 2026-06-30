import {
  PlayIcon,
  InstagramIcon,
  YoutubeIcon,
  KakaoIcon,
} from "@/components/ui/Icons";
import { company, footer } from "@/lib/content";

/**
 * 다크 풋터 — mockup 의 슬림 바. 회사정보 전부 유지하되 가로로 촘촘히 배치해
 * 한 화면 레이아웃 높이를 적게 차지한다. (모바일은 자연 줄바꿈)
 * #footer 앵커 = 헤더 "회사소개".
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-ink-line bg-ink text-slate-300"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-3 lg:px-8">
        {/* 상단 줄: 브랜드 · 내비 · SNS */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div className="flex items-center gap-2 text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand">
              <PlayIcon className="h-3.5 w-3.5" />
            </span>
            <span className="text-base font-bold tracking-tight">쇼츠닷컴</span>
            <span className="text-[10px] font-medium tracking-widest text-slate-500">
              {company.brandEn}
            </span>
            <span className="ml-1 hidden text-xs text-slate-400 sm:inline">
              {footer.tagline}
            </span>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-400">
            {footer.nav.map((label) => (
              <a key={label} href="#top" className="hover:text-white">
                {label}
              </a>
            ))}
          </nav>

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

        {/* 하단 줄: 사업자 정보(전부) · 개인정보처리방침 */}
        <div className="mt-2.5 flex flex-col gap-1 border-t border-ink-line pt-2.5 text-[11px] text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="text-slate-300">{company.legalName}</span>
            <span>대표 {company.representatives}</span>
            <span>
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
            </span>
            <span>이메일 {company.email}</span>
            <span>사업자등록번호 {company.bizRegNo}</span>
          </p>
          <p className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} 쇼츠닷컴</span>
            <a href="/privacy" className="hover:text-white">
              개인정보처리방침
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
