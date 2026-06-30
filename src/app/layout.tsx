import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import ContactModal from "@/components/ContactModal";
import FitToScreen from "@/components/FitToScreen";

const SITE_URL = "https://shorts.com";

// 자체 호스팅 Pretendard (외부 CDN 의존 제거 — 무결성/속도)
const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  style: "normal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "쇼츠닷컴 | 조회수가 아닌 문의를 만드는 숏폼 콘텐츠",
    template: "%s | 쇼츠닷컴",
  },
  description:
    "숏폼 제작, 릴스 제작, 유튜브 쇼츠 제작 전문 쇼츠닷컴. 신규 고객을 만드는 숏폼 콘텐츠로 상담 문의와 예약 전환을 높입니다. 무료 샘플 문의하세요.",
  keywords: [
    "숏폼 제작",
    "릴스 제작",
    "유튜브 쇼츠 제작",
    "AI 숏폼 제작",
    "신규 고객 유입 콘텐츠",
    "병원 숏폼 제작",
    "학원 홍보 영상",
    "헬스장 릴스 제작",
  ],
  authors: [{ name: "주식회사 RIA" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: "쇼츠닷컴",
    title: "쇼츠닷컴 | 조회수가 아닌 문의를 만드는 숏폼 콘텐츠",
    description:
      "신규 고객을 만드는 숏폼 콘텐츠. 상담과 예약, 실제 매출로 연결합니다.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-white text-ink lg:h-dvh lg:overflow-hidden">
        <Header />
        <main className="relative flex-1 lg:min-h-0">
          <FitToScreen>{children}</FitToScreen>
        </main>
        <Footer />
        <FloatingCTA />
        <ContactModal />
      </body>
    </html>
  );
}
