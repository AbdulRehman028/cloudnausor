"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

/** Upper lobes of the logo's cloud: centre x, centre y, radius. */
const lobes = [
  [-1.06, 0.3, 0.6],
  [0, 0.52, 1],
  [1.06, 0.3, 0.6],
];
/** Signed distance to the cloud, with a small fillet where lobes meet. */
function distance(x: number, y: number) {
  // The base: a rounded bar whose ends are the two outer lobes.
  let result = Math.hypot(Math.max(Math.abs(x) - 1.62, 0), y + 0.28) - 0.8;
  for (const [cx, cy, radius] of lobes) {
    const lobe = Math.hypot(x - cx, y - cy) - radius;
    const blend = Math.max(0.32 - Math.abs(result - lobe), 0) / 0.32;
    result = Math.min(result, lobe) - blend * blend * 0.08;
  }
  return result;
}
/** Closed outline of the cloud, inset evenly by `inset`. */
function outline(inset: number) {
  const points: THREE.Vector2[] = [];
  const steps = 260;
  for (let i = 0; i < steps; i++) {
    const angle = Math.PI - (i / steps) * Math.PI * 2;
    const dx = Math.cos(angle),
      dy = Math.sin(angle);
    let near = 0,
      far = 3.2;
    for (let pass = 0; pass < 26; pass++) {
      const middle = (near + far) / 2;
      if (distance(dx * middle, dy * middle - 0.2) < -inset) near = middle;
      else far = middle;
    }
    const x = dx * near;
    // Points along the straight base would leave hairline gaps in the mesh.
    if (dy < 0 && Math.abs(x) < 1.6) continue;
    points.push(new THREE.Vector2(x, dy * near - 0.2));
  }
  return points;
}

export default function LogoCloudScene({ paused }: { paused: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
        // Without a graphics card the scene would slow the whole page.
        failIfMajorPerformanceCaveat: true,
      });
    } catch {
      return; // The still image underneath stays visible.
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, 0.03);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.62;
    room.dispose();
    pmrem.dispose();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
    camera.position.set(0.1, 0.12, 12.9);
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-3, 5, 6);
    const rim = new THREE.PointLight(0x4cc4ff, 60);
    rim.position.set(3.4, -1.4, 3);
    const back = new THREE.PointLight(0x2f7dff, 70);
    back.position.set(-3, 1.5, -3);
    scene.add(key, rim, back);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const material = (options: THREE.MeshPhysicalMaterialParameters) => {
      const item = new THREE.MeshPhysicalMaterial(options);
      materials.push(item);
      return item;
    };
    const pearl = material({
      color: 0xf6fbff,
      roughness: 0.2,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });
    const sky = material({
      color: 0x2ba3e6,
      roughness: 0.14,
      metalness: 0.15,
      clearcoat: 1,
      emissive: 0x0a5fa8,
      emissiveIntensity: 0.35,
    });
    const deep = material({
      color: 0x1466b8,
      roughness: 0.2,
      metalness: 0.25,
      clearcoat: 1,
      emissive: 0x083a7a,
      emissiveIntensity: 0.4,
    });
    const night = material({
      color: 0x0c1b3f,
      roughness: 0.35,
      metalness: 0.4,
      clearcoat: 0.6,
    });
    const satin = material({ color: 0xf2f9ff, roughness: 0.45 });
    const glossy = material({
      color: 0x2ba3e6,
      roughness: 0.42,
      emissive: 0x0a5fa8,
      emissiveIntensity: 0.4,
    });
    const group = new THREE.Group();
    scene.add(group);
    const add = (
      geometry: THREE.BufferGeometry,
      surface: THREE.Material,
      parent: THREE.Object3D = group,
    ) => {
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, surface);
      parent.add(mesh);
      return mesh;
    };
    const extrude = (shape: THREE.Shape, depth: number, bevel: number) => {
      const raw = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelOffset: -bevel,
        bevelSegments: 8,
      });
      const smooth = toCreasedNormals(raw, 0.7);
      raw.dispose();
      return smooth;
    };

    // The white frame, the night sky inside it and two swells of blue.
    const frame = new THREE.Shape(outline(0));
    frame.holes.push(new THREE.Path(outline(0.3).reverse()));
    add(extrude(frame, 0.52, 0.14), pearl).position.z = -0.26;
    add(extrude(new THREE.Shape(outline(0.24)), 0.05, 0.02), night).position.z =
      -0.24;
    const swell = (level: number, height: number, phase: number) => {
      const edge = outline(0.27);
      const points = edge.map((point) => {
        const wave =
          level + Math.cos(point.x * 2.35 + phase) * -height * 0.5 + height / 2;
        return new THREE.Vector2(point.x, Math.min(point.y, wave));
      });
      return new THREE.Shape(points);
    };
    add(extrude(swell(-0.28, 0.42, 0.5), 0.1, 0.03), deep).position.z = -0.14;
    add(extrude(swell(-0.5, 0.36, 0), 0.14, 0.045), sky).position.z = 0.02;

    // The connected nodes from the logo.
    const nodeGeometry = new THREE.SphereGeometry(0.115, 28, 20);
    const nodes = [
      [-0.52, 0.42, 0.62],
      [0, 0.78, 1.18],
      [0.52, 0.42, 0.62],
    ].map(([x, y, length]) => {
      const node = new THREE.Group();
      node.position.set(x, y, 0.06);
      const stem = add(
        new THREE.CylinderGeometry(0.022, 0.022, length, 12),
        pearl,
        node,
      );
      stem.position.y = -length / 2;
      add(nodeGeometry, x === 0 ? glossy : satin, node);
      group.add(node);
      return node;
    });

    // Small companions that give the cloud depth as it turns.
    const beadGeometry = new THREE.SphereGeometry(1, 32, 24);
    const beads = [
      { size: 0.19, x: 2.05, y: 0.95, z: 0.7, surface: glossy },
      { size: 0.13, x: -2.3, y: 0.75, z: -0.4, surface: satin },
      { size: 0.1, x: 1.05, y: 1.75, z: -0.6, surface: satin },
      { size: 0.15, x: -1.75, y: -1.55, z: 0.9, surface: glossy },
    ].map((bead) => {
      const mesh = add(beadGeometry, bead.surface, scene);
      mesh.scale.setScalar(bead.size);
      return { ...bead, mesh };
    });

    let time = 0,
      previous = 0,
      frameId = 0,
      visible = false,
      drawnPaused = false,
      slowFrames = 0,
      shown = 0,
      ease = 0,
      targetX = 0,
      targetY = 0,
      leanX = 0,
      leanY = 0;
    const draw = () => {
      leanX += (targetX - leanX) * 0.05 * ease;
      leanY += (targetY - leanY) * 0.05 * ease;
      group.rotation.y = -0.34 + Math.sin(time * 0.45) * 0.2 + leanX * 0.25;
      group.rotation.x = 0.1 + Math.sin(time * 0.33) * 0.05 + leanY * 0.14;
      group.position.y = Math.sin(time * 0.8) * 0.07;
      nodes.forEach((node, index) => {
        node.position.y =
          [0.42, 0.78, 0.42][index] + Math.sin(time * 1.3 + index * 1.7) * 0.04;
      });
      beads.forEach((bead, index) => {
        bead.mesh.position.set(
          bead.x + Math.cos(time * 0.4 + index) * 0.1,
          bead.y + Math.sin(time * 0.6 + index * 2) * 0.16,
          bead.z,
        );
      });
      renderer.render(scene, camera);
    };
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      draw();
    };
    const loop = (stamp: number) => {
      frameId = requestAnimationFrame(loop);
      const elapsed = stamp - previous;
      const delta = Math.min(elapsed / 1000, 0.04);
      previous = stamp;
      if (!visible || document.hidden) return;
      if (pausedRef.current && drawnPaused) return;
      drawnPaused = pausedRef.current;
      if (!pausedRef.current) {
        // Hold the still image's pose while the scene fades in, then set off gently.
        shown += delta;
        ease = Math.min(1, Math.max(0, (shown - 0.7) / 1.6));
        time += delta * ease;
      }
      draw();
      // Hold the scene still on devices that cannot keep up with it.
      slowFrames = elapsed > 45 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 45) cancelAnimationFrame(frameId);
    };
    const lean = (event: PointerEvent) => {
      if (pausedRef.current || event.pointerType !== "mouse") return;
      targetX = (event.clientX / innerWidth) * 2 - 1;
      targetY = (event.clientY / innerHeight) * 2 - 1;
    };
    const lost = (event: Event) => {
      event.preventDefault();
      element.parentElement?.classList.remove("is-live");
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(element);
    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    sight.observe(element);
    addEventListener("pointermove", lean, { passive: true });
    renderer.domElement.addEventListener("webglcontextlost", lost);
    resize();
    element.parentElement?.classList.add("is-live");
    frameId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frameId);
      sizes.disconnect();
      sight.disconnect();
      removeEventListener("pointermove", lean);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="cloud3d-canvas" ref={host} />;
}
