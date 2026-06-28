"use client";

// TODO: 추후 이메일/문자 알림 API 연동 (현재 UI 전용)

import { useState, type FormEvent } from "react";
import Container from "@/components/ui/Container";
import { company, contactForm } from "@/lib/content";
import { PhoneIcon, KakaoIcon, CheckIcon, ArrowRightIcon } from "@/components/ui/Icons";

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
  "w-full rounded-lg border border-line px-4 py-3 text-ink placeholder:text-slate-400 focus:border-brand focus:ring-1 focus:ring-brand outline-none";
const labelClass = "mb-1.5 block text-sm font-medium text-ink";

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [showError, setShowError] = useState(false);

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

  const required = <span className="text-brand"> *</span>;

  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <Container>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            {contactForm.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {contactForm.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-600">
            {contactForm.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3 lg:items-start">
          {/* 좌측: 문의 폼 (lg 2/3) */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface p-10 text-center sm:p-14">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white">
                  <CheckIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">접수 완료</h3>
                <p className="mt-2 max-w-sm text-slate-600">
                  문의가 정상적으로 접수되었습니다. 영업일 기준 빠르게
                  회신드리겠습니다.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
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
                      rows={4}
                      placeholder="궁금하신 내용을 자유롭게 남겨주세요."
                      className={`${inputClass} min-h-28 resize-y`}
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
                  <p role="alert" className="mt-4 text-sm font-medium text-red-600">
                    필수 항목(이름·업체명·업종·연락처)을 입력하고 개인정보 수집에
                    동의해주세요.
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  상담 문의 보내기
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* 우측: 빠른 상담 패널 */}
          <aside className="rounded-2xl bg-ink p-7 text-white sm:p-8 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold">빠른 상담</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              지금 바로 전화 또는 카카오톡으로 문의하세요. 영업일 기준 빠르게
              안내해드립니다.
            </p>

            <div className="mt-6 space-y-3">
              {company.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/-/g, "")}`}
                  className="flex items-center gap-3 rounded-lg border border-ink-line bg-ink-soft px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-line"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-brand" />
                  {phone}
                </a>
              ))}

              {/* 카카오톡 채널 URL 추후 제공 → 현재 비활성 표기 */}
              <span
                aria-disabled="true"
                className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-dashed border-ink-line bg-ink-soft/50 px-4 py-3 text-sm font-semibold text-slate-400"
              >
                <KakaoIcon className="h-5 w-5 shrink-0" />
                카카오톡 채널 (추후 제공)
              </span>
            </div>

            <p className="mt-6 border-t border-ink-line pt-5 text-xs leading-relaxed text-slate-400">
              운영시간 평일 09:00 – 18:00 · 평균 1영업일 이내 회신 · 평균 제작
              기간 5일 이내
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
