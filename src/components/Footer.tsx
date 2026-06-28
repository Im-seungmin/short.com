import Container from "@/components/ui/Container";
import {
  PlayIcon,
  InstagramIcon,
  YoutubeIcon,
  KakaoIcon,
} from "@/components/ui/Icons";
import { company, footer } from "@/lib/content";

/**
 * 다크 풋터. 단일 컬럼 스크롤의 마지막 섹션 = 회사소개/연락처 영역.
 * #footer 앵커 = 헤더 "회사소개".
 */
export default function Footer() {
  return (
    <footer id="footer" className="bg-ink text-slate-300">
      <Container className="py-12">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* 브랜드 */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand">
                <PlayIcon className="h-4 w-4" />
              </span>
              <span className="text-lg font-bold tracking-tight">쇼츠닷컴</span>
              <span className="text-xs font-medium tracking-widest text-slate-500">
                {company.brandEn}
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold text-white">
              {footer.tagline}
            </p>
            <p className="mt-1 text-sm text-slate-400">{footer.description}</p>

            {/* SNS (링크 추후 제공) */}
            <div className="mt-5 flex items-center gap-3">
              {[InstagramIcon, YoutubeIcon, KakaoIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="SNS 링크 (추후 제공)"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* 내비 */}
          <nav className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
            {footer.nav.map((label) => (
              <a
                key={label}
                href="#top"
                className="text-sm text-slate-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* 연락처 / 사업자 정보 */}
          <div className="text-sm text-slate-400">
            <p className="text-white">{company.legalName}</p>
            <p className="mt-2">대표 {company.representatives}</p>
            <p className="mt-1">
              {company.phones.map((p, i) => (
                <span key={p}>
                  <a href={`tel:${p.replace(/-/g, "")}`} className="hover:text-white">
                    {p}
                  </a>
                  {i < company.phones.length - 1 && " / "}
                </span>
              ))}
            </p>
            <p className="mt-1">이메일 {company.email}</p>
            <p className="mt-1">사업자등록번호 {company.bizRegNo}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink-line pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} 쇼츠닷컴 ({company.legalName}). All rights reserved.</p>
          <a href="/privacy" className="hover:text-white">
            개인정보처리방침
          </a>
        </div>
      </Container>
    </footer>
  );
}
