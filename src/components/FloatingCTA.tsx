import { KakaoIcon, PhoneIcon } from "@/components/ui/Icons";
import ContactTrigger from "@/components/ContactTrigger";
import { company } from "@/lib/content";

/**
 * 우하단 고정 플로팅 버튼 — 카카오톡 문의 + 전화 클릭.
 * 모바일 즉시 연결 / 빠른 상담 유도 (기획서 "기술적으로 요청할 기능").
 * 카카오 채널 URL 은 추후 제공 → 임시로 문의 팝업(ContactModal)을 연다.
 */
export default function FloatingCTA() {
  const tel = company.phones[0].replace(/-/g, "");
  const kakaoClass =
    "flex h-14 w-14 items-center justify-center rounded-full bg-[#FEE500] text-[#3C1E1E] shadow-lg shadow-black/20 transition-transform hover:scale-105";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      {company.kakaoChannelUrl ? (
        <a
          href={company.kakaoChannelUrl}
          aria-label="카카오톡 문의"
          className={kakaoClass}
        >
          <KakaoIcon className="h-7 w-7" />
        </a>
      ) : (
        <ContactTrigger aria-label="카카오톡 문의" className={kakaoClass}>
          <KakaoIcon className="h-7 w-7" />
        </ContactTrigger>
      )}
      <a
        href={`tel:${tel}`}
        aria-label="전화 문의"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/30 transition-transform hover:scale-105"
      >
        <PhoneIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
