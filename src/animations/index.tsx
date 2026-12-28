"use client";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const NetworkScene = lazy(() => import("./NetworkScene"));

export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? undefined : { y: [12, 0] }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

export function DeliveryNetwork({ color }: { color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="network-art" ref={ref}>
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      {ready && (
        <Suspense fallback={null}>
          <NetworkScene color={color} />
        </Suspense>
      )}
      <span className="network-node node-fr">
        FR<span>France</span>
      </span>
      <span className="network-node node-us">
        US<span>USA</span>
      </span>
      <span className="network-node node-in">
        IN<span>India</span>
      </span>
      <span className="network-core">
        A connected
        <br />
        perspective
      </span>
    </div>
  );
}
