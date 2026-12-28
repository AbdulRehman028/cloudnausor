"use client";
import Image from "next/image";
import still from "../../public/images/cloud-still.webp";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Scene = lazy(() => import("./LogoCloudScene"));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Page motion boundary: every loop stops when the visitor prefers reduced motion. */
export function MotionStage({
  children,
  className = "cn-home",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div className={className} data-motion={reduced ? "paused" : "playing"}>
      {children}
    </div>
  );
}

/** True when a graphics card can draw the scene without slowing the page. */
function canRender3D() {
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const name = String(
    gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER),
  );
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name);
}

/** The logo's cloud in 3D, loaded near the viewport, over a still image of itself. */
export function LogoCloud({ priority = false }: { priority?: boolean }) {
  const paused = useReducedMotion();
  const host = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(canRender3D());
      },
      { rootMargin: "200px" },
    );
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="cloud3d" ref={host} aria-hidden="true">
      <Image
        className="cloud3d-still"
        src={still}
        alt=""
        sizes="(max-width: 860px) 100vw, 800px"
        priority={priority}
      />
      {near && (
        <Suspense fallback={null}>
          <Scene paused={paused} />
        </Suspense>
      )}
    </div>
  );
}
