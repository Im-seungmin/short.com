"use client";

import { useEffect, useState, type ReactNode } from "react";

// 고정 디자인 캔버스 (16:9). 이 크기로 한 화면을 설계하고, 창에 맞춰 통째로 scale 한다.
const DESIGN_W = 1600;
const DESIGN_H = 900;
// 이 폭 미만(모바일/좁은 화면)은 스케일 끄고 자연 세로 스크롤
const MIN_DESKTOP_W = 1024;

/**
 * Scale-to-fit — 데스크탑에서 1600×900 디자인 캔버스를 창 크기에 맞춰 transform:scale 로
 * 통째 축소/확대해 항상 한 화면(무스크롤·무잘림). 16:9 화면은 꽉 차고, 비율이 다르면
 * 가장자리에 약간의 여백(레터박스). 모바일은 스케일 없이 기존처럼 세로 스택 스크롤.
 */
export default function FitToScreen({ children }: { children: ReactNode }) {
  // null = 모바일/측정 전(자연 흐름), number = 데스크탑 스케일 값
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const compute = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw < MIN_DESKTOP_W) {
        setScale(null);
        return;
      }
      setScale(Math.min(vw / DESIGN_W, vh / DESIGN_H));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  // 모바일(또는 SSR 초기 렌더): 고정 캔버스 없이 자연 흐름 + 세로 스크롤
  if (scale === null) {
    return <div className="flex min-h-dvh flex-col">{children}</div>;
  }

  // 데스크탑: 1600×900 캔버스를 화면 가운데서 scale
  return (
    <div className="fixed inset-0 overflow-hidden bg-white">
      <div
        className="absolute left-1/2 top-1/2 flex flex-col overflow-hidden"
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </div>
    </div>
  );
}
