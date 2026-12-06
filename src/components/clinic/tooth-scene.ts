/**
 * The 3D dental arch behind the clinic's tooth chart.
 *
 * Plain three.js (no React renderer): 32 procedurally modelled teeth on two
 * arches, studio lighting with soft bloom, orbit controls, and per-tooth
 * visuals for every chart condition. React talks to it through the small
 * `ToothScene` API returned by `createToothScene`.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

import type { ToothCondition } from "@/db/schema";
import { FDI_TEETH, TOOTH_CONDITIONS } from "@/lib/dental";

export type ViewName = "overview" | "upper" | "lower";

export type ToothScene = {
  setConditions: (byTooth: Record<string, ToothCondition[]>) => void;
  select: (tooth: string | null) => void;
  setView: (view: ViewName) => void;
  setLabels: (visible: boolean) => void;
  dispose: () => void;
};

type ToothKind = "incisor" | "lateral" | "canine" | "premolar" | "molar";

type ToothEntry = {
  id: string;
  upper: boolean;
  root: THREE.Group;
  pivot: THREE.Group;
  crown: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  roots: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  deco: THREE.Group;
  halo: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial> | null;
  pulse: boolean;
  /** Animated 0→1 values. */
  lift: number;
  glow: number;
  outward: THREE.Vector3;
  label: HTMLSpanElement;
};

const ENAMEL = new THREE.Color("#e4dccb");
const DENTIN = new THREE.Color("#c9b38e");
const GOLD = new THREE.Color("#d8b56a");
const HOVER = new THREE.Color("#f2c27a");

function kindOf(tooth: string): ToothKind {
  const position = Number(tooth[1]);
  if (position === 1) return "incisor";
  if (position === 2) return "lateral";
  if (position === 3) return "canine";
  if (position <= 5) return "premolar";
  return "molar";
}

const WIDTH: Record<ToothKind, number> = { incisor: 0.95, lateral: 0.78, canine: 0.86, premolar: 0.8, molar: 1.12 };

const NAMES = ["", "central incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar", "second molar", "third molar (wisdom)"];
const QUADRANTS = ["", "Upper right", "Upper left", "Lower left", "Lower right"];

export function toothName(tooth: string): string {
  return `${QUADRANTS[Number(tooth[0])]} ${NAMES[Number(tooth[1])]}`;
}

/* ── Geometry ─────────────────────────────────────────────────────────── */

function crownGeometry(kind: ToothKind, upper: boolean): THREE.BufferGeometry {
  const profile: [number, number][] =
    kind === "canine"
      ? [[0.36, 0], [0.44, 0.18], [0.47, 0.5], [0.4, 0.85], [0.22, 1.12], [0.05, 1.28], [0, 1.3]]
      : kind === "molar"
        ? [[0.42, 0], [0.5, 0.14], [0.53, 0.42], [0.51, 0.7], [0.44, 0.86], [0.2, 0.9], [0, 0.88]]
        : kind === "premolar"
          ? [[0.38, 0], [0.46, 0.16], [0.49, 0.48], [0.45, 0.78], [0.3, 0.94], [0.12, 0.98], [0, 0.96]]
          : [[0.36, 0], [0.43, 0.2], [0.46, 0.55], [0.44, 0.9], [0.38, 1.1], [0.2, 1.16], [0, 1.16]];

  const lathe = new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    40,
  );

  // Shape the round lathe into each tooth type.
  const position = lathe.attributes.position;
  const scaleX = { incisor: 1.05, lateral: 0.88, canine: 0.92, premolar: 0.86, molar: 1.18 }[kind];
  const scaleZ = { incisor: 0.62, lateral: 0.58, canine: 0.8, premolar: 0.95, molar: 1.08 }[kind];
  const height = profile.at(-1)![1];
  for (let i = 0; i < position.count; i++) {
    const t = position.getY(i) / height;
    let x = position.getX(i) * scaleX;
    let z = position.getZ(i) * scaleZ;
    if (kind === "incisor" || kind === "lateral") {
      // Thin to a chisel-like incisal edge.
      z *= 1 - 0.62 * Math.pow(t, 1.4);
      x *= 1 + 0.08 * t;
    }
    if (kind === "molar") {
      // Squarer occlusal table.
      const k = 1 + 0.12 * Math.sin(t * Math.PI);
      x *= k;
      z *= k;
    }
    position.setXYZ(i, x, position.getY(i), z);
  }

  const parts: THREE.BufferGeometry[] = [lathe];
  const cusps: [number, number][] =
    kind === "molar"
      ? [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.24], [0.24, 0.24], ...(upper ? [] : ([[0, 0.02]] as [number, number][]))]
      : kind === "premolar"
        ? [[0, -0.2], [0, 0.22]]
        : [];
  for (const [cx, cz] of cusps) {
    const cusp = new THREE.SphereGeometry(kind === "molar" ? 0.2 : 0.22, 16, 12);
    cusp.scale(1, 0.55, 1);
    cusp.translate(cx, height - 0.04, cz);
    parts.push(cusp);
  }

  const merged = parts.length > 1 ? (mergeGeometries(parts) ?? lathe) : lathe;
  merged.computeVertexNormals();
  return merged;
}

function rootGeometry(kind: ToothKind, upper: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const add = (radius: number, length: number, x: number, z: number, tilt: number, tiltZ = 0) => {
    const cone = new THREE.CylinderGeometry(radius, radius * 0.18, length, 20, 4);
    cone.translate(0, -length / 2, 0);
    cone.rotateZ(tilt);
    cone.rotateX(tiltZ);
    cone.translate(x, 0.04, z);
    parts.push(cone);
  };

  if (kind === "molar") {
    add(0.2, 1.35, -0.2, -0.05, 0.16);
    add(0.2, 1.35, 0.2, -0.05, -0.16);
    if (upper) add(0.18, 1.3, 0, 0.18, 0, 0.18);
  } else if (kind === "premolar") {
    add(0.26, 1.5, 0, 0, 0);
  } else if (kind === "canine") {
    add(0.3, 2.0, 0, 0, 0);
  } else {
    add(kind === "incisor" ? 0.29 : 0.25, 1.65, 0, 0, 0);
  }

  const merged = mergeGeometries(parts) ?? parts[0];
  merged.computeVertexNormals();
  return merged;
}

/* ── Arch layout ──────────────────────────────────────────────────────── */

type Placement = { x: number; z: number; rotY: number };

function layoutSide(teeth: string[], rx: number, rz: number, side: 1 | -1): Placement[] {
  const result: Placement[] = [];
  let phi = 0;
  let previousHalf = 0;
  teeth.forEach((tooth, index) => {
    const half = WIDTH[kindOf(tooth)] / 2;
    const speed = Math.hypot(rx * Math.cos(phi), rz * Math.sin(phi)) || 1;
    phi += (index === 0 ? half + 0.03 : previousHalf + half + 0.06) / speed;
    previousHalf = half;
    const x = side * rx * Math.sin(phi);
    const z = rz * Math.cos(phi);
    // Outward normal of the ellipse.
    const nx = (side * Math.sin(phi)) / rx;
    const nz = Math.cos(phi) / rz;
    result.push({ x, z, rotY: Math.atan2(nx, nz) });
  });
  return result;
}

/* ── Scene ────────────────────────────────────────────────────────────── */

function gradientTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(256, 210, 20, 256, 256, 380);
  gradient.addColorStop(0, "#1f4a3a");
  gradient.addColorStop(0.45, "#0f2a21");
  gradient.addColorStop(1, "#040907");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createToothScene(
  container: HTMLElement,
  labelLayer: HTMLElement,
  callbacks: { onSelect: (tooth: string | null) => void; onHover: (tooth: string | null) => void },
): ToothScene {
  // The composer renders off-screen, so canvas antialiasing would be wasted work;
  // the composer's own multisampled target smooths the edges instead.
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
  const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4 || window.matchMedia("(pointer: coarse)").matches;
  /** Quality tier: 2 = bloom + sharp, 1 = no bloom, 0 = lowest resolution. Drops automatically if frames are slow. */
  let tier = lowPower ? 1 : 2;
  const pixelRatioFor = (level: number) =>
    Math.min(window.devicePixelRatio, level === 2 ? 1.75 : level === 1 ? 1.25 : 1);
  renderer.setPixelRatio(pixelRatioFor(tier));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";
  renderer.domElement.style.touchAction = "none";

  const scene = new THREE.Scene();
  const background = gradientTexture();
  scene.background = background;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  scene.environmentIntensity = 0.32;

  // Render-loop state (declared early: resize and input handlers wake the loop).
  const timer = new THREE.Timer();
  let frame = 0;
  let disposed = false;
  let running = false;
  let onScreen = true;
  let idleFrames = 0;

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  camera.position.set(0, 9, 30);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 4;
  controls.maxDistance = 34;
  controls.enablePan = false;
  controls.rotateSpeed = 0.7;
  controls.target.set(0, 0, 0);

  // Lighting: warm key, cool rim, soft fill.
  scene.add(new THREE.HemisphereLight("#fff6e8", "#0b1d17", 0.35));
  const key = new THREE.DirectionalLight("#fff1dc", 1.5);
  key.position.set(6, 10, 12);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#7fe0c0", 1.9);
  rim.position.set(-8, 4, -10);
  scene.add(rim);
  const under = new THREE.PointLight("#c59057", 18, 30, 2);
  under.position.set(0, -6, 6);
  scene.add(under);

  // Floating dust for depth.
  const dustCount = 260;
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 34;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 30;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dustMaterial = new THREE.PointsMaterial({
    color: "#e9c88f",
    size: 0.06,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  // Post-processing: gentle bloom for highlights and condition halos.
  const composer = new EffectComposer(
    renderer,
    new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: lowPower ? 0 : 4 }),
  );
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.32, 0.5, 0.97);
  bloom.enabled = tier === 2;
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* Teeth */
  const arch = new THREE.Group();
  // The arches curve back from the incisors; centre the model on the origin.
  arch.position.z = -3.9;
  scene.add(arch);
  const upperArch = new THREE.Group();
  upperArch.position.y = 1.45;
  const lowerArch = new THREE.Group();
  lowerArch.position.y = -1.45;
  arch.add(upperArch, lowerArch);

  const disposables: { dispose: () => void }[] = [background, envTexture, pmrem, dustGeometry, dustMaterial];
  const teeth = new Map<string, ToothEntry>();
  const pickables: THREE.Object3D[] = [];

  const sides: { ids: string[]; upper: boolean; side: 1 | -1 }[] = [
    { ids: ["11", "12", "13", "14", "15", "16", "17", "18"], upper: true, side: -1 },
    { ids: ["21", "22", "23", "24", "25", "26", "27", "28"], upper: true, side: 1 },
    { ids: ["41", "42", "43", "44", "45", "46", "47", "48"], upper: false, side: -1 },
    { ids: ["31", "32", "33", "34", "35", "36", "37", "38"], upper: false, side: 1 },
  ];

  for (const { ids, upper, side } of sides) {
    const placements = layoutSide(ids, upper ? 5.9 : 5.5, upper ? 6.1 : 5.6, side);
    ids.forEach((id, index) => {
      const kind = kindOf(id);
      const { x, z, rotY } = placements[index];

      const root = new THREE.Group();
      root.position.set(x, 0, z);
      root.rotation.y = rotY;
      const pivot = new THREE.Group();
      // Upper teeth hang crown-down towards the bite.
      if (upper) pivot.rotation.z = Math.PI;
      root.add(pivot);

      const crownMaterial = new THREE.MeshPhysicalMaterial({
        color: ENAMEL.clone(),
        roughness: 0.22,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        emissive: new THREE.Color("#000000"),
        transparent: true,
      });
      const crown = new THREE.Mesh(crownGeometry(kind, upper), crownMaterial);
      crown.userData.tooth = id;

      const rootMaterial = new THREE.MeshStandardMaterial({
        color: DENTIN.clone(),
        roughness: 0.55,
        transparent: true,
      });
      const roots = new THREE.Mesh(rootGeometry(kind, upper), rootMaterial);
      roots.userData.tooth = id;

      const deco = new THREE.Group();
      pivot.add(crown, roots, deco);
      (upper ? upperArch : lowerArch).add(root);

      const label = document.createElement("span");
      label.className = "tooth3d-label";
      label.textContent = id;
      labelLayer.appendChild(label);

      teeth.set(id, {
        id,
        upper,
        root,
        pivot,
        crown,
        roots,
        deco,
        halo: null,
        pulse: false,
        lift: 0,
        glow: 0,
        outward: new THREE.Vector3(Math.sin(rotY), 0, Math.cos(rotY)),
        label,
      });
      pickables.push(crown, roots);
    });
  }

  /* Condition visuals */
  function clearDeco(entry: ToothEntry) {
    for (const child of [...entry.deco.children]) {
      entry.deco.remove(child);
      child.traverse((node) => {
        if (node instanceof THREE.Mesh || node instanceof THREE.Line) {
          node.geometry.dispose();
          (node.material as THREE.Material).dispose();
        }
      });
    }
    entry.halo = null;
    entry.pulse = false;
  }

  function addHalo(entry: ToothEntry, color: string, pulse: boolean) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.74, 48),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    ring.scale.set(entry.id[1] >= "6" ? 1.25 : 1, 1, 1);
    entry.deco.add(ring);
    entry.halo = ring;
    entry.pulse = pulse;
  }

  function topY(entry: ToothEntry) {
    entry.crown.geometry.computeBoundingBox();
    return entry.crown.geometry.boundingBox!.max.y;
  }

  function applyConditions(entry: ToothEntry, conditions: ToothCondition[]) {
    clearDeco(entry);
    const crown = entry.crown.material;
    const roots = entry.roots.material;
    crown.color.copy(ENAMEL);
    crown.metalness = 0;
    crown.roughness = 0.22;
    crown.opacity = 1;
    crown.wireframe = false;
    crown.depthWrite = true;
    roots.color.copy(DENTIN);
    roots.opacity = 1;
    roots.depthWrite = true;
    entry.roots.visible = true;

    if (conditions.length === 0) return;
    const set = new Set(conditions);
    const latest = conditions.at(-1)!;
    const top = topY(entry);
    const molarish = Number(entry.id[1]) >= 4;

    if (set.has("missing")) {
      crown.opacity = 0.14;
      crown.depthWrite = false;
      roots.opacity = 0.06;
      roots.depthWrite = false;
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(entry.crown.geometry, 25),
        new THREE.LineBasicMaterial({ color: "#9fb8ad", transparent: true, opacity: 0.35 }),
      );
      entry.deco.add(edges);
      addHalo(entry, "#8a9a92", false);
      return;
    }

    if (set.has("crown") || set.has("bridge")) {
      crown.color.copy(set.has("bridge") ? new THREE.Color("#e6dcf5") : GOLD);
      crown.metalness = set.has("bridge") ? 0.1 : 0.85;
      crown.roughness = set.has("bridge") ? 0.18 : 0.28;
    }

    if (set.has("implant")) {
      entry.roots.visible = false;
      const screw = new THREE.Group();
      const titanium = new THREE.MeshStandardMaterial({ color: "#b9c2c7", metalness: 1, roughness: 0.3 });
      // Each part gets its own material copy so clearDeco can dispose them one by one.
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.12, 1.5, 24), titanium.clone());
      shaft.position.y = -0.72;
      screw.add(shaft);
      for (let i = 0; i < 7; i++) {
        const thread = new THREE.Mesh(new THREE.TorusGeometry(0.2 - i * 0.011, 0.035, 8, 28), titanium.clone());
        thread.rotation.x = Math.PI / 2;
        thread.position.y = -0.15 - i * 0.19;
        screw.add(thread);
      }
      titanium.dispose();
      entry.deco.add(screw);
    }

    if (set.has("endo")) {
      roots.opacity = 0.42;
      roots.depthWrite = false;
      const canal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.02, molarish ? 1.25 : 1.6, 10),
        new THREE.MeshBasicMaterial({ color: "#ffb36b" }),
      );
      canal.position.y = molarish ? -0.6 : -0.78;
      entry.deco.add(canal);
    }

    if (set.has("restoration")) {
      const patch = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 24, 16),
        new THREE.MeshPhysicalMaterial({ color: "#6f93b0", metalness: 0.55, roughness: 0.25, clearcoat: 1 }),
      );
      patch.scale.set(1.1, 0.3, 1);
      patch.position.set(0, top - 0.04, 0.02);
      entry.deco.add(patch);
    }

    if (set.has("sealant")) {
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshPhysicalMaterial({ color: "#7fd1b0", transparent: true, opacity: 0.45, roughness: 0.1, clearcoat: 1 }),
      );
      cap.scale.set(1.1, 0.22, 1.1);
      cap.position.y = top - 0.08;
      entry.deco.add(cap);
    }

    if (set.has("caries")) {
      const decay = new THREE.MeshStandardMaterial({
        color: "#3a1d10",
        roughness: 0.9,
        emissive: new THREE.Color("#5a1a08"),
        emissiveIntensity: 0.6,
      });
      const spots: [number, number, number, number][] = [
        [0.08, top - 0.02, 0.05, 0.17],
        [-0.12, top - 0.05, -0.08, 0.12],
        [0.2, top * 0.55, 0.34, 0.11],
      ];
      for (const [x, y, z, r] of spots) {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), decay.clone());
        spot.scale.set(1, 0.45, 1);
        spot.position.set(x, y, z);
        entry.deco.add(spot);
      }
      decay.dispose();
    }

    if (set.has("fracture")) {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        points.push(new THREE.Vector3((i % 2 ? 0.035 : -0.035) + 0.04, top * (0.95 - t * 0.6), 0.36));
      }
      const crack = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 32, 0.016, 6),
        new THREE.MeshBasicMaterial({ color: "#ff5a3c" }),
      );
      entry.deco.add(crack);
    }

    const meta = TOOTH_CONDITIONS[latest];
    addHalo(entry, meta.fill, latest === "caries" || latest === "fracture");
  }

  /* Interaction */
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hovered: string | null = null;
  let selected: string | null = null;
  let showLabels = false;
  /** Where each arch should sit: home, or slid out of the way for occlusal views. */
  const archGoal = { upper: 1.45, lower: -1.45 };
  let downAt: { x: number; y: number } | null = null;

  function pickAt(clientX: number, clientY: number): string | null {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    // Skip an arch that has slid away for an occlusal view.
    const candidates = pickables.filter((object) => object.visible && object.parent?.parent?.parent?.visible);
    const hit = raycaster.intersectObjects(candidates, false)[0];
    return (hit?.object.userData.tooth as string | undefined) ?? null;
  }
  const pick = (event: PointerEvent) => pickAt(event.clientX, event.clientY);

  // Hover picking is deferred to the next frame so fast mouse moves cost one raycast per frame.
  let pendingHover: { x: number; y: number } | null = null;
  let dragging = false;
  const onPointerMove = (event: PointerEvent) => {
    if (dragging) return;
    pendingHover = { x: event.clientX, y: event.clientY };
    wake();
  };
  function resolveHover() {
    if (!pendingHover) return;
    const id = pickAt(pendingHover.x, pendingHover.y);
    pendingHover = null;
    if (id !== hovered) {
      hovered = id;
      renderer.domElement.style.cursor = id ? "pointer" : "grab";
      callbacks.onHover(id);
    }
  }
  const onPointerDown = (event: PointerEvent) => {
    downAt = { x: event.clientX, y: event.clientY };
    wake();
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!downAt) return;
    const moved = Math.hypot(event.clientX - downAt.x, event.clientY - downAt.y);
    downAt = null;
    if (moved > 5) return; // it was a drag
    const id = pick(event);
    callbacks.onSelect(id === selected ? null : id);
  };
  const onLeave = () => {
    if (hovered) callbacks.onHover(null);
    hovered = null;
  };
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointerleave", onLeave);

  /* Camera moves */
  const tween = {
    active: true,
    t: 0,
    duration: 2.6,
    fromPos: camera.position.clone(),
    toPos: new THREE.Vector3(0, 4.2, 19),
    fromTarget: controls.target.clone(),
    toTarget: new THREE.Vector3(0, -0.2, 0),
  };
  const ease = (t: number) => 1 - Math.pow(1 - t, 4);

  function flyTo(position: THREE.Vector3, target: THREE.Vector3, duration = 1.4) {
    wake();
    tween.active = true;
    tween.t = 0;
    tween.duration = duration;
    tween.fromPos.copy(camera.position);
    tween.toPos.copy(position);
    tween.fromTarget.copy(controls.target);
    tween.toTarget.copy(target);
  }
  controls.addEventListener("start", () => {
    tween.active = false;
    dragging = true;
    wake();
  });
  controls.addEventListener("end", () => {
    dragging = false;
  });
  controls.addEventListener("change", () => wake());

  const VIEWS: Record<ViewName, { pos: THREE.Vector3; target: THREE.Vector3 }> = {
    overview: { pos: new THREE.Vector3(0, 4.2, 19), target: new THREE.Vector3(0, -0.2, 0) },
    // Occlusal views look straight at the biting surfaces; the other arch slides away.
    upper: { pos: new THREE.Vector3(0, -17, 2.2), target: new THREE.Vector3(0, 1.45, 0) },
    lower: { pos: new THREE.Vector3(0, 17, 2.2), target: new THREE.Vector3(0, -1.45, 0) },
  };

  function focusTooth(id: string) {
    const entry = teeth.get(id);
    if (!entry) return;
    const world = new THREE.Vector3();
    entry.root.getWorldPosition(world);
    world.y += entry.upper ? -0.5 : 0.5;
    const outward = entry.outward.clone();
    const position = world.clone().addScaledVector(outward, 9.5);
    position.y += entry.upper ? -1.8 : 2.4;
    flyTo(position, world, 1.3);
  }

  /* Resize */
  function resize() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = `${width}px`;
    renderer.domElement.style.height = `${height}px`;
    composer.setSize(width, height);
    wake();
    camera.aspect = width / height;
    // Keep the whole arch in frame on narrow screens.
    camera.fov = width < 560 ? 46 : 34;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  /* Loop
   * Renders only while something moves (camera, a tooth, a pulsing halo, the
   * intro). When the scene is still it stops drawing entirely, and it pauses
   * when the chart is scrolled out of view or the tab is hidden.
   */
  const projected = new THREE.Vector3();
  const lastLabel = new Map<string, string>();
  let slowFrames = 0;
  let sampledFrames = 0;

  function wake() {
    idleFrames = 0;
    if (!running && !disposed && onScreen && !document.hidden) {
      running = true;
      timer.reset();
      frame = requestAnimationFrame(animate);
    }
  }

  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
  });
  visibility.observe(container);
  const onVisibilityChange = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  function setLabel(entry: ToothEntry, css: string) {
    if (lastLabel.get(entry.id) === css) return;
    lastLabel.set(entry.id, css);
    entry.label.style.cssText = css;
  }

  function adaptQuality(delta: number) {
    // Watch real frame times for a couple of seconds of activity and step down once if they are slow.
    if (tier === 0 || sampledFrames > 240) return;
    sampledFrames += 1;
    if (delta > 1 / 40) slowFrames += 1;
    if (sampledFrames % 60 === 0) {
      if (slowFrames > 25) {
        tier -= 1;
        bloom.enabled = tier === 2;
        renderer.setPixelRatio(pixelRatioFor(tier));
        resize();
        sampledFrames = 0;
      }
      slowFrames = 0;
    }
  }

  function animate() {
    if (disposed || !onScreen || document.hidden) {
      running = false;
      return;
    }
    timer.update();
    const delta = Math.min(timer.getDelta(), 0.05);
    const time = timer.getElapsed();
    let moving = false;

    resolveHover();

    if (tween.active) {
      tween.t = Math.min(1, tween.t + delta / tween.duration);
      const k = ease(tween.t);
      camera.position.lerpVectors(tween.fromPos, tween.toPos, k);
      controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k);
      if (tween.t >= 1) tween.active = false;
      moving = true;
    }
    if (controls.update()) moving = true;

    for (const [group, goal] of [
      [upperArch, archGoal.upper],
      [lowerArch, archGoal.lower],
    ] as const) {
      const gap = goal - group.position.y;
      if (Math.abs(gap) > 0.002) {
        group.position.y += gap * Math.min(1, delta * 4);
        moving = true;
      } else {
        group.position.y = goal;
      }
    }
    upperArch.visible = upperArch.position.y < 14;
    lowerArch.visible = lowerArch.position.y > -14;

    const width = container.clientWidth;
    const height = container.clientHeight;
    let pulsing = false;
    for (const entry of teeth.values()) {
      const isSelected = entry.id === selected;
      const isHovered = entry.id === hovered;
      const liftGoal = isSelected ? 1 : isHovered ? 0.35 : 0;
      const glowGoal = isSelected ? 1 : isHovered ? 0.6 : 0;
      if (Math.abs(liftGoal - entry.lift) > 0.002 || Math.abs(glowGoal - entry.glow) > 0.002) {
        entry.lift += (liftGoal - entry.lift) * Math.min(1, delta * 8);
        entry.glow += (glowGoal - entry.glow) * Math.min(1, delta * 10);
        moving = true;
      } else {
        entry.lift = liftGoal;
        entry.glow = glowGoal;
      }

      // Selected tooth slides out of the arch towards the viewer and the bite.
      entry.pivot.position.set(0, (entry.upper ? -1 : 1) * 0.35 * entry.lift, 0.9 * entry.lift);
      entry.pivot.scale.setScalar(1 + 0.12 * entry.lift);
      if (isSelected) {
        entry.pivot.rotation.y = Math.sin(time * 0.8) * 0.35;
        moving = true;
      } else if (Math.abs(entry.pivot.rotation.y) > 0.001) {
        entry.pivot.rotation.y *= 0.9;
        moving = true;
      } else {
        entry.pivot.rotation.y = 0;
      }

      entry.crown.material.emissive.copy(HOVER).multiplyScalar(0.28 * entry.glow);

      if (entry.halo) {
        if (entry.pulse && entry.root.parent?.visible) pulsing = true;
        const wave = entry.pulse ? Math.sin(time * 3.2) : 0;
        entry.halo.material.opacity = entry.pulse ? 0.55 + 0.4 * wave : 0.75;
        entry.halo.scale.setScalar((1 + 0.08 * wave) * (Number(entry.id[1]) >= 6 ? 1.25 : 1));
      }

      // Labels: only touch the DOM when something actually changed.
      const visible = (showLabels || isSelected || isHovered) && entry.root.parent?.visible;
      if (visible) {
        entry.crown.getWorldPosition(projected);
        projected.y += entry.upper ? 1.6 : -1.6;
        projected.project(camera);
        const x = Math.round((projected.x * 0.5 + 0.5) * width);
        const y = Math.round((-projected.y * 0.5 + 0.5) * height);
        entry.label.dataset.state = isSelected ? "selected" : isHovered ? "hover" : "idle";
        setLabel(entry, `transform:translate(-50%,-50%) translate(${x}px,${y}px);opacity:${projected.z < 1 ? 1 : 0}`);
      } else {
        setLabel(entry, "opacity:0");
      }
    }

    // Dust drifts slowly; moving the whole cloud is far cheaper than moving each point.
    dust.rotation.y = time * 0.01;
    dust.position.y = ((time * 0.15) % 4) - 2;

    composer.render();
    if (moving || dragging) adaptQuality(delta);

    // Keep going while anything animates; pulsing halos only need ~30 fps.
    if (moving || dragging || tween.active) idleFrames = 0;
    else idleFrames += 1;
    if (!pulsing && idleFrames > 3) {
      running = false;
      return;
    }
    frame = pulsing && !moving
      ? window.setTimeout(() => requestAnimationFrame(animate), 16) as unknown as number
      : requestAnimationFrame(animate);
  }
  wake();

  return {
    setConditions(byTooth) {
      for (const id of FDI_TEETH) {
        const entry = teeth.get(id);
        if (entry) applyConditions(entry, byTooth[id] ?? []);
      }
      wake();
    },
    select(id) {
      selected = id;
      wake();
      if (id) {
        archGoal.upper = 1.45;
        archGoal.lower = -1.45;
        focusTooth(id);
      }
    },
    setView(view) {
      wake();
      archGoal.upper = view === "lower" ? 16 : 1.45;
      archGoal.lower = view === "upper" ? -16 : -1.45;
      flyTo(VIEWS[view].pos, VIEWS[view].target, 1.6);
    },
    setLabels(visible) {
      showLabels = visible;
      wake();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(frame);
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointerleave", onLeave);
      controls.dispose();
      timer.dispose();
      for (const entry of teeth.values()) {
        clearDeco(entry);
        entry.crown.geometry.dispose();
        entry.crown.material.dispose();
        entry.roots.geometry.dispose();
        entry.roots.material.dispose();
        entry.label.remove();
      }
      for (const item of disposables) item.dispose();
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
