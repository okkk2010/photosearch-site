import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  return reduced;
}

// [단계, 머무는 시간(ms)] 목록을 끝없이 반복합니다.
// 움직임 줄이기 설정이면 staticStep에 멈춰 있습니다.
export function useLoop<T extends string>(steps: readonly (readonly [T, number])[], staticStep: T) {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => setI((i + 1) % steps.length), steps[i][1]);
    return () => window.clearTimeout(t);
  }, [i, reduced, steps]);

  return { step: reduced ? staticStep : steps[i][0], round: i, reduced };
}
