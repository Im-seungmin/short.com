"use client";

// 문의 폼 — 섹션이 아니라 팝업(모달). "상담 문의하기" 류 CTA 가 ContactTrigger 로 연다.
// TODO: 추후 이메일/문자 알림 API 연동 (현재 UI 전용)

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactForm } from "@/lib/content";
import { CheckIcon, ArrowRightIcon, CloseIcon } from "@/components/ui/Icons";

type ContactFormState = {
  name: string;
  companyName: string;
  industry: string;
  phone: string;
  purpose: string;
  snsLink: string;
  service: string;
  message: string;
  agree: boolean;
};

const initialForm: ContactFormState = {
  name: "",
  companyName: "",
  industry: "",
  phone: "",
  purpose: "",
  snsLink: "",
  service: "",
  message: "",
  agree: false,
};

const inputClass =
  "w-full rounded-lg border border-line px-4 py-2.5 text-ink placeholder:text-slate-400 focus:border-brand focus:ring-1 focus:ring-brand outline-none";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export default function ContactModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [showError, setShowError] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // 전역 이벤트로 열기 (ContactTrigger.openContactModal)
  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-contact", handleOpen);
    return () => window.removeEventListener("open-contact", handleOpen);
  }, []);

  // 열렸을 때: 포커스 이동(진입)·Tab 트랩·Esc 닫기·body 스크롤 잠금, 닫힐 때 포커스 복귀
  useEffect(() => {
    if (!open) return;
    lastFocusedRef.current = document.activeElement as HTMLElement | null;

    const focusables = () => {
      const panel = panelRef.current;
      if (!panel) return [] as HTMLElement[];
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
    };

    // 진입 포커스 — 첫 포커서블 요소로
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      lastFocusedRef.current?.focus();
    };
  }, [open]);

  // 닫힌 뒤 접수 완료 상태 리셋 — Esc·배경·X·닫기 모든 경로 일관 (다음 열 때 깨끗한 폼)
  useEffect(() => {
    if (!open && submitted) {
      setSubmitted(false);
      setForm(initialForm);
      setShowError(false);
    }
  }, [open, submitted]);

  const isValid =
    form.name.trim() !== "" &&
    form.companyName.trim() !== "" &&
    form.industry.trim() !== "" &&
    form.phone.trim() !== "" &&
    form.agree;

  function update<K extends keyof ContactFormState>(
    key: K,
    value: ContactFormState[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function close() {
    // 리셋은 open→false 전이 effect 에서 일괄 처리
    setOpen(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // UI 전용 — 네트워크 호출 없음
    if (!isValid) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setSubmitted(true);
  }

  if (!open) return null;

  const required = <span className="text-brand"> *</span>;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={contactForm.title}
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        // 배경(오버레이) 클릭 시에만 닫기
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={panelRef}
        className="relative my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl"
      >
        {/* 닫기 */}
        <button
          type="button"
          onClick={close}
          aria-label="문의 닫기"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-surface hover:text-ink"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center justify-center p-10 text-center sm:p-14">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
              <CheckIcon className="h-7 w-7" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-ink">접수 완료</h3>
            <p className="mt-2 max-w-sm text-slate-600">
              문의가 정상적으로 접수되었습니다. 영업일 기준 빠르게
              회신드리겠습니다.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              닫기
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
            <div className="pr-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">
                {contactForm.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">
                {contactForm.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {contactForm.subtitle}
              </p>
            </div>

            <div className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  이름 / 담당자명{required}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  aria-required
                  placeholder="홍길동"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="companyName" className={labelClass}>
                  업체명{required}
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={form.companyName}
                  onChange={(e) => update("companyName", e.target.value)}
                  aria-required
                  placeholder="(주)쇼츠닷컴"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="industry" className={labelClass}>
                  업종{required}
                </label>
                <input
                  id="industry"
                  name="industry"
                  type="text"
                  value={form.industry}
                  onChange={(e) => update("industry", e.target.value)}
                  aria-required
                  placeholder="예: 병원, 학원, 뷰티"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  연락처{required}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  aria-required
                  placeholder="010-0000-0000"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="purpose" className={labelClass}>
                  문의 목적
                </label>
                <select
                  id="purpose"
                  name="purpose"
                  value={form.purpose}
                  onChange={(e) => update("purpose", e.target.value)}
                  className={inputClass}
                >
                  <option value="">선택해주세요</option>
                  {contactForm.purposeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="snsLink" className={labelClass}>
                  현재 운영 중인 SNS 링크
                </label>
                <input
                  id="snsLink"
                  name="snsLink"
                  type="url"
                  value={form.snsLink}
                  onChange={(e) => update("snsLink", e.target.value)}
                  placeholder="https://instagram.com/..."
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="service" className={labelClass}>
                  원하는 서비스
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={(e) => update("service", e.target.value)}
                  className={inputClass}
                >
                  <option value="">선택해주세요</option>
                  {contactForm.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelClass}>
                  문의 내용
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  rows={3}
                  placeholder="궁금하신 내용을 자유롭게 남겨주세요."
                  className={`${inputClass} min-h-20 resize-y`}
                />
              </div>

              <div className="sm:col-span-2">
                <div className="flex items-start gap-2.5">
                  <input
                    id="agree"
                    name="agree"
                    type="checkbox"
                    checked={form.agree}
                    onChange={(e) => update("agree", e.target.checked)}
                    aria-required
                    className="mt-0.5 h-4 w-4 rounded border-line text-brand focus:ring-brand"
                  />
                  <p className="text-sm text-slate-600">
                    <label htmlFor="agree">
                      개인정보 수집 및 이용에 동의합니다.
                    </label>{" "}
                    (
                    <a
                      href={contactForm.privacyHref}
                      className="font-medium text-brand underline underline-offset-2 hover:text-brand-dark"
                    >
                      개인정보처리방침
                    </a>
                    ){required}
                  </p>
                </div>
              </div>
            </div>

            {showError && !isValid && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                필수 항목(이름·업체명·업종·연락처)을 입력하고 개인정보 수집에
                동의해주세요.
              </p>
            )}

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              상담 문의 보내기
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
