"use client";
import { Suspense, useLayoutEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
function ResetOnNavigation() {
  const pathname = usePathname(),
    query = useSearchParams().toString(),
    route = `${pathname}?${query}`;
  const previous = useRef(route);
  useLayoutEffect(() => {
    if (previous.current === route) return;
    previous.current = route;
    if (window.location.hash) return;
    const reset = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
    };
    reset();
    const frame = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(frame);
  }, [route]);
  return null;
}
export function NavigationReset() {
  return (
    <Suspense fallback={null}>
      <ResetOnNavigation />
    </Suspense>
  );
}
