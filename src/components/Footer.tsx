import {
  PlayIcon,
  InstagramIcon,
  YoutubeIcon,
  KakaoIcon,
} from "@/components/ui/Icons";
import { company, footer } from "@/lib/content";

/**
 * 다크 풋터 — 회사소개/연락처. 한 화면 레이아웃 하단에 맞춰 컴팩트하게(정보는 전부 유지).
 * #footer 앵커 = 헤더 "회사소개".
 */
export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-ink-line bg-ink text-slate-300"
    >
      <div className="mx-auto max-w-[1600px] px-6 py-4 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          {/* 브랜드 */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand">
                <PlayIcon className="h-3.5 w-3.5" />
              </span>
              <span className="text-base font-bold tracking-tight">쇼츠닷컴</span>
              <span className="text-[10px] font-medium tracking-widest text-slate-500">
                {company.brandEn}
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-white">
              {footer.tagline}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">{footer.description}</p>

            {/* SNS (링크 추후 제공) */}
            <div className="mt-3 flex items-center gap-2">
              {[InstagramIcon, YoutubeIcon, KakaoIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="SNS 링크 (추후 제공)"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* 내비 */}
          <nav className="grid grid-cols-3 gap-x-8 gap-y-1.5 text-xs sm:grid-cols-3">
            {footer.nav.map((label) => (
              <a
                key={label}
                href="#top"
                className="text-slate-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* 연락처 / 사업자 정보 */}
          <div className="text-xs text-slate-400">
            <p className="text-white">{company.legalName}</p>
            <p className="mt-1">대표 {company.representatives}</p>
            <p className="mt-0.5">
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
            <p className="mt-0.5">이메일 {company.email}</p>
            <p className="mt-0.5">사업자등록번호 {company.bizRegNo}</p>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-1 border-t border-ink-line pt-3 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} 쇼츠닷컴 ({company.legalName}). All
            rights reserved.
          </p>
          <a href="/privacy" className="hover:text-white">
            개인정보처리방침
          </a>
        </div>
      </div>
    </footer>
  );
}
