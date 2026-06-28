import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "쇼츠닷컴 개인정보처리방침",
  robots: { index: false, follow: true },
};

/**
 * 개인정보처리방침 — 문의 폼(리드 수집) 운영을 위한 기본 페이지.
 * 정식 법무 검토본은 추후 교체 (사업자등록번호/주소/이메일 확정 후).
 */
export default function PrivacyPage() {
  return (
    <Container className="py-16">
      <article className="prose prose-slate mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-ink">개인정보처리방침</h1>
        <p className="mt-2 text-sm text-slate-500">
          본 방침은 초안이며, 사업자 정보 확정 후 정식본으로 교체됩니다.
        </p>

        <div className="mt-8 space-y-8 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-base font-semibold text-ink">1. 수집하는 개인정보 항목</h2>
            <p className="mt-2">
              {company.legalName}(이하 &ldquo;회사&rdquo;)는 상담 문의 처리를 위해 아래 항목을
              수집합니다. <br />
              - 필수: 이름/담당자명, 업체명, 업종, 연락처 <br />
              - 선택: 문의 목적, 운영 중인 SNS 링크, 원하는 서비스, 문의 내용
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">2. 개인정보의 수집 및 이용 목적</h2>
            <p className="mt-2">
              수집한 개인정보는 상담 문의 응대, 서비스 안내, 견적 제안 목적으로만 이용합니다.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">3. 개인정보의 보유 및 이용 기간</h2>
            <p className="mt-2">
              수집 목적 달성 후 지체 없이 파기하며, 관련 법령에 따라 보존이 필요한 경우 해당 기간
              동안 보관합니다.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">4. 동의를 거부할 권리</h2>
            <p className="mt-2">
              이용자는 개인정보 수집·이용 동의를 거부할 수 있으며, 다만 필수 항목 동의 거부 시 상담
              문의 접수가 제한될 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-ink">5. 문의처</h2>
            <p className="mt-2">
              {company.legalName} <br />
              대표: {company.representatives} <br />
              연락처: {company.phones.join(" / ")} <br />
              이메일: {company.email}
            </p>
          </section>
        </div>
      </article>
    </Container>
  );
}
