import type { ReactNode } from "react";

/**
 * 페이지 가로폭 컨테이너. 모든 섹션이 동일한 좌우 정렬을 갖도록 공유.
 * 단일 컬럼(세로 스크롤) 레이아웃의 기준 폭.
 */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
