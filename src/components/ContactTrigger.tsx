"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

/** 문의 팝업 열기 — 어디서든 호출 (서버 컴포넌트 버튼은 이 클라이언트 래퍼를 쓴다). */
export function openContactModal() {
  window.dispatchEvent(new CustomEvent("open-contact"));
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

/**
 * 상담/문의 CTA 버튼. 클릭 시 전역 ContactModal 을 연다 (앵커 #contact 대체).
 * className 으로 기존 버튼 스타일 그대로 받는다.
 */
export default function ContactTrigger({ children, onClick, ...rest }: Props) {
  return (
    <button
      type="button"
      onClick={(e) => {
        openContactModal();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
