"use client";

import { useEffect, useState, type ReactNode } from "react";

// 헤더+콘텐츠+푸터 전체를 담는 고정 디자인 캔버스(16:9). 창에 맞춰 통째 scale →
// 어느 해상도서든 폰트·간격·레이아웃 비율이 100% 동일(노트북은 작게 축소될 뿐).
const DESIGN_W = 1600;
const DESIGN_H = 820;
// 이 폭 미만(폰)만 스케일 끄고 세로 스택. 노트북(>=768)은 전부 동일 비율 스케일.
const MIN_DESKTOP_W = 768;

/**
 * Scale-to-fit — 1600×900 디자인(헤더+2단 콘텐츠+푸터)을 transform:scale 로 창에 맞춘다.
 * 16:9/16:10 노트북은 가로 꽉 채우며 통째 축소 → 데스크탑과 비율 완전 동일.
 * MIN_DESKTOP_W 미만(폰)은 스케일 없이 세로 스택 스크롤.
 */
export default function FitToScreen({ children }: { children: ReactNode }) {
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

  // 폰(또는 SSR 초기): 자연 세로 스택
  if (scale === null) {
    return <div className="flex min-h-dvh flex-col">{children}</div>;
  }

  // 데스크탑/노트북: 1600×900 캔버스를 가운데서 통째 scale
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
