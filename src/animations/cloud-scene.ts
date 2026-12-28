import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { SculptureKind } from "./CloudSculpture";

/** Procedural, locally rendered brand sculptures. No image, model or texture downloads. */
export function createCloudScene(
  host: HTMLDivElement,
  kind: SculptureKind,
  paused: () => boolean,
) {
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0xffffff, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(environment, 0.04);
  scene.environment = env.texture;
  environment.dispose();
  pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 60);
  camera.position.set(5.2, 3.6, 9.8);
  camera.lookAt(0, -0.15, 0);
  scene.add(new THREE.HemisphereLight(0xeef9ff, 0x5c7a9e, 1.55));
  const light = new THREE.DirectionalLight(0xffffff, 2.55);
  light.position.set(-3.5, 7.5, 5.5);
  light.castShadow = true;
  light.shadow.mapSize.set(1024, 1024);
  light.shadow.camera.left = -6;
  light.shadow.camera.right = 6;
  light.shadow.camera.top = 6;
  light.shadow.camera.bottom = -6;
  light.shadow.normalBias = 0.025;
  light.shadow.blurSamples = 8;
  scene.add(light);
  const rim = new THREE.DirectionalLight(0x52c4f0, 2.2);
  rim.position.set(4.5, 2, -4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xcbeeff, 0.85);
  fill.position.set(5, -1, 5);
  scene.add(fill);
  const pearl = new THREE.MeshPhysicalMaterial({
    color: 0xf4f9fd,
    roughness: 0.28,
    metalness: 0.05,
    clearcoat: 0.85,
  });
  const cyan = new THREE.MeshPhysicalMaterial({
    color: 0x0f8bc2,
    roughness: 0.2,
    metalness: 0.16,
    clearcoat: 1,
  });
  const navy = new THREE.MeshPhysicalMaterial({
    color: 0x162440,
    roughness: 0.24,
    metalness: 0.26,
    clearcoat: 0.75,
  });
  const ice = new THREE.MeshPhysicalMaterial({
    color: 0x9cd8ee,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 0.9,
  });
  const wire = new THREE.MeshStandardMaterial({
    color: 0x1e9ec9,
    roughness: 0.3,
    metalness: 0.25,
  });
  const root = new THREE.Group();
  scene.add(root);
  const moving: { object: THREE.Object3D; y: number; phase: number }[] = [];
  function mesh(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    parent: THREE.Object3D,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  function box(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    x = 0,
    y = 0,
    z = 0,
    r = 0.12,
  ) {
    return mesh(
      new RoundedBoxGeometry(w, h, d, 4, r),
      material,
      parent,
      x,
      y,
      z,
    );
  }
  function connect(
    a: THREE.Vector3,
    b: THREE.Vector3,
    parent: THREE.Object3D = root,
  ) {
    const middle = a.clone().lerp(b, 0.5);
    middle.y += 0.2;
    const path = new THREE.QuadraticBezierCurve3(a, middle, b);
    mesh(new THREE.TubeGeometry(path, 32, 0.023, 8, false), wire, parent);
  }
  function person(
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    material: THREE.Material,
    scale = 1,
  ) {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    group.scale.setScalar(scale);
    parent.add(group);
    mesh(new THREE.SphereGeometry(0.21, 24, 20), material, group, 0, 0.47);
    mesh(new THREE.CapsuleGeometry(0.27, 0.2, 8, 20), material, group, 0, 0.03);
    return group;
  }
  function platform(parent: THREE.Object3D, width = 3.5, y = -1.4) {
    box(parent, width, 0.22, width * 0.65, ice, 0, y - 0.15, 0, 0.15);
    box(parent, width, 0.22, width * 0.65, pearl, 0, y + 0.03, 0, 0.15);
  }
  if (kind === "cloud") {
    const sculpture = new THREE.Group();
    sculpture.rotation.y = -0.15;
    root.add(sculpture);
    const shape = new THREE.Shape();
    shape.moveTo(-1.45, -0.52);
    shape.bezierCurveTo(-2.35, -0.52, -2.4, 0.75, -1.45, 0.78);
    shape.bezierCurveTo(-1.4, 2.0, 0.5, 2.15, 0.86, 1.1);
    shape.bezierCurveTo(1.85, 1.55, 2.55, 0.16, 1.7, -0.31);
    shape.bezierCurveTo(1.6, -0.56, 1.3, -0.52, 0.95, -0.52);
    shape.lineTo(-1.45, -0.52);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.11,
      bevelThickness: 0.11,
      curveSegments: 36,
    });
    const cloud = new THREE.Group();
    cloud.position.set(0, -0.3, 0);
    sculpture.add(cloud);
    mesh(geo, pearl, cloud);
    const core = mesh(geo.clone(), cyan, cloud, 0, 0.12, 0.43);
    core.scale.set(0.82, 0.79, 0.34);
    moving.push({ object: cloud, y: cloud.position.y, phase: 0 });
    platform(root, 3.8, -1.55);
    for (const [i, x, z] of [
      [0, -2.65, 1.35],
      [1, 2.4, 0.6],
      [2, 0.9, 2.3],
    ]) {
      const satellite = new THREE.Group();
      satellite.position.set(x, -1.15, z);
      root.add(satellite);
      box(satellite, 1.1, 0.18, 0.94, pearl, 0, -0.16);
      if (i === 0) {
        box(satellite, 0.66, 0.62, 0.18, navy, 0, 0.27);
        for (let n = 0; n < 3; n++)
          box(
            satellite,
            0.36 - n * 0.06,
            0.035,
            0.025,
            ice,
            -0.02,
            0.12 + n * 0.12,
            0.11,
            0.01,
          );
      } else if (i === 1) {
        for (let n = 0; n < 3; n++)
          box(
            satellite,
            0.62,
            0.17,
            0.58,
            n === 1 ? cyan : ice,
            0,
            0.04 + n * 0.21,
            0,
          );
      } else {
        person(satellite, -0.18, 0.18, 0, cyan, 0.64);
        person(satellite, 0.22, 0.2, 0, navy, 0.74);
      }
      connect(new THREE.Vector3(x, -1.3, z), new THREE.Vector3(0, -1.3, 0));
      moving.push({ object: satellite, y: satellite.position.y, phase: i + 2 });
    }
    root.position.set(0, 0.18, 0);
    root.scale.setScalar(1.02);
  } else if (kind === "network") {
    const globe = new THREE.Group();
    root.add(globe);
    mesh(
      new THREE.SphereGeometry(1.65, 48, 40),
      new THREE.MeshPhysicalMaterial({
        color: 0xd7f0f7,
        roughness: 0.35,
        metalness: 0.08,
        transparent: true,
        opacity: 0.45,
        clearcoat: 1,
      }),
      globe,
    );
    for (let i = 0; i < 7; i++) {
      const ring = mesh(
        new THREE.TorusGeometry(1.66, 0.009, 6, 100),
        ice,
        globe,
      );
      ring.rotation.y = (Math.PI * i) / 7;
    }
    for (const y of [-0.8, 0, 0.8]) {
      const r = Math.sqrt(1.66 ** 2 - y ** 2);
      const ring = mesh(
        new THREE.TorusGeometry(r, 0.009, 6, 100),
        ice,
        globe,
        0,
        y,
      );
      ring.rotation.x = Math.PI / 2;
    }
    const nodes = [
      new THREE.Vector3(-1.65, 0.25, 0.95),
      new THREE.Vector3(0, 1.45, 0.86),
      new THREE.Vector3(1.55, -0.2, 1.1),
    ];
    nodes.forEach((position, i) => {
      mesh(
        new THREE.SphereGeometry(i === 2 ? 0.17 : 0.12, 24, 20),
        i === 2 ? navy : cyan,
        globe,
        ...position.toArray(),
      );
    });
    nodes.slice(1).forEach((point, i) => {
      const curve = new THREE.QuadraticBezierCurve3(
        nodes[i],
        new THREE.Vector3(0, 2.6, 2.2),
        point,
      );
      mesh(new THREE.TubeGeometry(curve, 60, 0.021, 8, false), cyan, globe);
    });
    moving.push({ object: globe, y: 0, phase: 0 });
  } else if (kind === "talent") {
    platform(root, 3, -1.3);
    person(root, 0, -0.3, 0, navy, 1.4);
    const positions = [
      [-1.65, -0.75, 0.8],
      [1.5, -0.75, 0.6],
      [0.2, -0.75, -1.55],
    ];
    positions.forEach(([x, y, z], i) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      root.add(group);
      mesh(
        new THREE.CylinderGeometry(0.58, 0.58, 0.13, 40),
        pearl,
        group,
        0,
        -0.32,
      );
      person(group, 0, 0.1, 0, i === 1 ? ice : cyan);
      connect(new THREE.Vector3(x, -1.1, z), new THREE.Vector3(0, -1.1, 0));
      moving.push({ object: group, y, phase: i * 1.6 });
    });
  } else {
    platform(root, 3.4, -1.35);
    for (let i = 0; i < 3; i++) {
      const layer = new THREE.Group();
      layer.position.y = -0.78 + i * 0.65;
      root.add(layer);
      const tile = box(layer, 2.1, 0.24, 1.65, i === 1 ? cyan : pearl);
      tile.rotation.y = i === 1 ? -0.15 : 0.06;
      for (let n = 0; n < 3; n++)
        box(layer, 0.08, 0.05, 0.08, navy, -0.7 + n * 0.19, 0, 0.84, 0.02);
      moving.push({ object: layer, y: layer.position.y, phase: i });
    }
    const core = mesh(
      kind === "ai"
        ? new THREE.OctahedronGeometry(0.44, 0)
        : new RoundedBoxGeometry(0.7, 0.7, 0.7, 4, 0.08),
      cyan,
      root,
      0,
      1.45,
    );
    moving.push({ object: core, y: core.position.y, phase: 2 });
    for (let i = 0; i < 2; i++) {
      const ring = mesh(
        new THREE.TorusGeometry(0.85 + i * 0.22, 0.012, 8, 80),
        ice,
        root,
        0,
        1.45,
      );
      ring.rotation.x = 0.9 + i;
    }
  }
  const floor = mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.ShadowMaterial({ color: 0x2c4d6e, opacity: 0.17 }),
    scene,
    0,
    -1.83,
  );
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;
  let visible = true,
    disposed = false,
    time = 0,
    previous = 0,
    frame = 0;
  let pointerX = 0,
    pointerY = 0;
  const move = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.18;
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.08;
  };
  const leave = () => {
    pointerX = 0;
    pointerY = 0;
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(5.2, 3.6, width < height ? 12.2 : 9.8);
    camera.lookAt(0, -0.15, 0);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  });
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(host);
  let lastPaused = true;
  const animate = (now: number) => {
    if (disposed) return;
    frame = requestAnimationFrame(animate);
    const delta = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    const stopped =
      paused() || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!visible || document.hidden || (stopped && lastPaused)) return;
    if (!stopped) {
      time += delta;
      moving.forEach(({ object, y, phase }) => {
        object.position.y = y + Math.sin(time * 0.85 + phase) * 0.08;
      });
      root.rotation.y +=
        (Math.sin(time * 0.28) * 0.09 + pointerX - root.rotation.y) * 0.04;
      root.rotation.x += (pointerY - root.rotation.x) * 0.04;
    }
    renderer.render(scene, camera);
    lastPaused = stopped;
  };
  lastPaused = false;
  frame = requestAnimationFrame(animate);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    const materials = new Set<THREE.Material>();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose();
        (Array.isArray(object.material)
          ? object.material
          : [object.material]
        ).forEach((material) => materials.add(material));
      }
    });
    materials.forEach((material) => material.dispose());
    env.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
