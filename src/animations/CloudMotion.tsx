"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/cloudnausor/Icon";
const MotionContext = createContext({
  paused: false,
  reduced: false,
  toggle: () => {},
});
export function useSceneMotion() {
  return useContext(MotionContext);
}
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false),
    [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <MotionContext.Provider
      value={{
        paused: paused || reduced,
        reduced,
        toggle: () => setPaused((value) => !value),
      }}
    >
      <div
        className="cn-site"
        data-motion={paused || reduced ? "paused" : "playing"}
      >
        {children}
      </div>
    </MotionContext.Provider>
  );
}
export function MotionToggle() {
  const { paused, reduced, toggle } = useContext(MotionContext);
  return (
    <button
      className="motion-toggle"
      type="button"
      aria-label={
        reduced
          ? "Reduced motion enabled"
          : paused
            ? "Resume animations"
            : "Pause animations"
      }
      title={
        reduced
          ? "Reduced motion enabled"
          : paused
            ? "Resume animations"
            : "Pause animations"
      }
      aria-pressed={paused}
      disabled={reduced}
      onClick={toggle}
    >
      <Icon name={paused ? "play" : "pause"} />
    </button>
  );
}
export function MotionRegion({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`cn-motion-region ${className}`}
      data-visible={visible}
    >
      {children}
    </div>
  );
}
