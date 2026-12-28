"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NetworkScene({ color }: { color: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.z = 7;
    const group = new THREE.Group();
    scene.add(group);
    const material = new THREE.MeshBasicMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const geometry = new THREE.IcosahedronGeometry(1.8, 2);
    const mesh = new THREE.Mesh(geometry, material);
    group.add(mesh);
    const orbitGeometry = new THREE.TorusGeometry(2.25, 0.009, 4, 120);
    const orbitMaterial = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.5,
    });
    const rings = [0.5, 1.5, 2.5].map((angle) => {
      const ring = new THREE.Mesh(orbitGeometry, orbitMaterial);
      ring.rotation.set(angle, angle / 2, 0);
      group.add(ring);
      return ring;
    });
    void rings;
    const resize = () => {
      const w = element.clientWidth,
        h = element.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    let frame = 0;
    let visible = true;
    let targetX = 0,
      targetY = 0;
    const pointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      targetY = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
      targetX = ((event.clientY - rect.top) / rect.height - 0.5) * 0.3;
    };
    element.addEventListener("pointermove", pointer);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(element);
    const render = () => {
      frame = requestAnimationFrame(render);
      if (!visible || document.hidden) return;
      group.rotation.y += (targetY - group.rotation.y) * 0.025;
      group.rotation.x += (targetX - group.rotation.x) * 0.025;
      mesh.rotation.y += 0.001;
      renderer.render(scene, camera);
    };
    render();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      element.removeEventListener("pointermove", pointer);
      geometry.dispose();
      orbitGeometry.dispose();
      material.dispose();
      orbitMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [color]);
  return <div className="network-canvas" ref={host} aria-hidden="true" />;
}
