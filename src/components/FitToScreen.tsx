"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// 가운데 콘텐츠(좌/우 2단)의 고정 디자인 크기. 헤더·푸터는 이 캔버스 밖(full-width 실제 크기).
const DESIGN_W = 1600;
const DESIGN_H = 780;
const MIN_DESKTOP_W = 1024;

/**
 * Scale-to-fit — 헤더/푸터 사이의 콘텐츠 영역(부모 컨테이너)에 맞춰 1600×780 디자인을
 * transform:scale 로 통째 맞춘다(한 화면·무스크롤·무잘림). 헤더·푸터는 이 컴포넌트 밖에서
 * full-width 실제 크기로 렌더되므로 가장자리까지 꽉 차고 잘리지 않는다.
 * 모바일(<1024px)은 스케일 없이 children 을 자연 흐름으로(세로 스택 스크롤).
 */
export default function FitToScreen({ children }: { children: ReactNode }) {
  const [desktop, setDesktop] = useState(false);
  const [scale, setScale] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // 데스크탑 여부 (SSR/첫 렌더는 false → 모바일 자연 흐름, 하이드레이션 안전)
  useEffect(() => {
    const check = () => setDesktop(window.innerWidth >= MIN_DESKTOP_W);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // 데스크탑: 컨테이너 크기에 맞춰 scale 계산 (ResizeObserver 로 부모 크기 추적)
  useEffect(() => {
    if (!desktop) {
      setScale(null);
      return;
    }
    const el = rootRef.current;
    if (!el) return;
    const compute = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w && h) setScale(Math.min(w / DESIGN_W, h / DESIGN_H));
    };
    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktop]);

  // 모바일/초기: 자연 흐름
  if (!desktop) {
    return <>{children}</>;
  }

  // 데스크탑: 콘텐츠 영역을 채우는 박스 안에서 1600×780 디자인을 가운데 scale
  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `translate(-50%, -50%) scale(${scale ?? 1})`,
          transformOrigin: "center center",
          visibility: scale == null ? "hidden" : "visible",
        }}
      >
        {children}
      </div>
    </div>
  );
}
