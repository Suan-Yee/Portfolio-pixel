"use client";

import { useEffect, useRef, useState } from "react";
import type {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  InstancedMesh,
  Object3D,
  Group,
  Mesh,
  BufferGeometry,
  Material,
} from "three";

type PaletteId = "canopy" | "midnight" | "autumn" | "mist";

type Palette = {
  id: PaletteId;
  label: string;
  sky: string;
  bark: string;
  barkTip: string;
  leaf: string;
  blossom: string;
  ground: string;
};

const PALETTES: Palette[] = [
  { id: "canopy", label: "Canopy", sky: "#e8e6e1", bark: "#3d2b22", barkTip: "#5d7a55", leaf: "#5d7a55", blossom: "#f0e2c8", ground: "#d4cfc4" },
  { id: "midnight", label: "Midnight", sky: "#0c0c0d", bark: "#2a3330", barkTip: "#5d7a55", leaf: "#6f8f66", blossom: "#f0e2c8", ground: "#121614" },
  { id: "autumn", label: "Autumn", sky: "#f0e2c8", bark: "#3d2b22", barkTip: "#8a5a32", leaf: "#b26a3c", blossom: "#e8e6e1", ground: "#e0d2b8" },
  { id: "mist", label: "Mist", sky: "#e8e6e1", bark: "#4a524c", barkTip: "#7a8a7c", leaf: "#8aa08a", blossom: "#f5f2ea", ground: "#d7dbd6" },
];

type Controls = {
  branching: number;
  wind: number;
  leaves: boolean;
  blossoms: boolean;
  palette: PaletteId;
};

const MAX_DEPTH = 7;

type Vec3 = { x: number; y: number; z: number };

function mixHex(a: string, b: string, t: number) {
  const parse = (hex: string) => {
    const n = hex.replace("#", "");
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)] as const;
  };
  const pa = parse(a);
  const pb = parse(b);
  const m = (i: number) => Math.round(pa[i] + (pb[i] - pa[i]) * t);
  return (m(0) << 16) | (m(1) << 8) | m(2);
}

function vnorm(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function vcross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function vdot(a: Vec3, b: Vec3) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function rotateAround(v: Vec3, axis: Vec3, angle: number): Vec3 {
  const k = vnorm(axis);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const c = vcross(k, v);
  const dot = vdot(k, v);
  return {
    x: v.x * cos + c.x * sin + k.x * dot * (1 - cos),
    y: v.y * cos + c.y * sin + k.y * dot * (1 - cos),
    z: v.z * cos + c.z * sin + k.z * dot * (1 - cos),
  };
}

function perpendicular(dir: Vec3): Vec3 {
  const helper = Math.abs(dir.y) < 0.92 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
  return vnorm(vcross(dir, helper));
}

function rand(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function easeOut(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return 1 - (1 - x) * (1 - x);
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0 || 1)));
  return t * t * (3 - 2 * t);
}

/** Tapered, slightly bent branch tube. */
function createTaperedTube(
  THREE: typeof import("three"),
  length: number,
  radiusBase: number,
  radiusTip: number,
  bend: number,
  radialSegments = 8,
  heightSegments = 6,
) {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let y = 0; y <= heightSegments; y++) {
    const v = y / heightSegments;
    const radius = radiusBase + (radiusTip - radiusBase) * v;
    const py = v * length;
    const px = Math.sin(v * Math.PI) * bend;
    const tangent = vnorm({
      x: (Math.cos(v * Math.PI) * bend * Math.PI) / Math.max(length, 0.001),
      y: 1,
      z: 0,
    });
    const side = perpendicular(tangent);
    const up = vnorm(vcross(tangent, side));

    for (let x = 0; x <= radialSegments; x++) {
      const u = x / radialSegments;
      const theta = u * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      const nx = side.x * cos + up.x * sin;
      const ny = side.y * cos + up.y * sin;
      const nz = side.z * cos + up.z * sin;
      positions.push(px + nx * radius, py + ny * radius, nz * radius);
      normals.push(nx, ny, nz);
      uvs.push(u, v);
    }
  }

  for (let y = 0; y < heightSegments; y++) {
    for (let x = 0; x < radialSegments; x++) {
      const a = y * (radialSegments + 1) + x;
      const b = a + radialSegments + 1;
      indices.push(a, b, a + 1);
      indices.push(b, b + 1, a + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

type FoliageAttach = {
  kind: "leaf" | "blossom";
  tip: Object3D;
  localX: number;
  localY: number;
  localZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  phase: number;
  depth: number;
  branch: BranchRuntime;
};

type BranchRuntime = {
  group: Group;
  mesh: Mesh;
  tip: Object3D;
  depth: number;
  phase: number;
  length: number;
  children: BranchRuntime[];
  foliage: FoliageAttach[];
  restRotX: number;
  restRotY: number;
  restRotZ: number;
};

type TreeRuntime = {
  wrapper: Group;
  root: BranchRuntime;
  all: BranchRuntime[];
  foliage: FoliageAttach[];
  disposeGeometries: BufferGeometry[];
};

function buildHierarchyTree(THREE: typeof import("three"), barkMat: Material): TreeRuntime {
  const all: BranchRuntime[] = [];
  const foliage: FoliageAttach[] = [];
  const disposeGeometries: BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0);
  const wrapper = new THREE.Group();

  const attachFoliage = (branch: BranchRuntime, tip: Object3D, seed: number) => {
    // Leaves sit on the twig: stem at the tip (or just below it), small sideways offset.
    const leafCount = 2;
    for (let i = 0; i < leafCount; i++) {
      const a = rand(seed * 13 + i * 2.7);
      const b = rand(seed * 11 + i * 4.1);
      const c = rand(seed * 7 + i * 1.9);
      const around = (i / leafCount) * Math.PI * 2 + a * 0.9;
      const radial = 0.012 + b * 0.02;
      const attach: FoliageAttach = {
        kind: "leaf",
        tip,
        localX: Math.cos(around) * radial,
        localY: -0.01 - c * 0.16,
        localZ: Math.sin(around) * radial,
        // Tilt the leaf outward from the twig axis, with variation
        rotX: 0.55 + a * 0.55,
        rotY: around,
        rotZ: (c - 0.5) * 0.7,
        scale: 0.1 + a * 0.04,
        phase: seed + i * 0.8,
        depth: branch.depth,
        branch,
      };
      branch.foliage.push(attach);
      foliage.push(attach);
    }
    if (rand(seed * 5.3) > 0.45) {
      const petals = 1 + Math.floor(rand(seed * 3.1) * 2);
      for (let i = 0; i < petals; i++) {
        const a = rand(seed * 4 + i * 3.3 + 1.7);
        const around = a * Math.PI * 2 + i * 2.1;
        const attach: FoliageAttach = {
          kind: "blossom",
          tip,
          localX: Math.cos(around) * 0.025,
          localY: -0.01 - a * 0.06,
          localZ: Math.sin(around) * 0.025,
          rotX: 0.4 + a * 0.5,
          rotY: around,
          rotZ: (a - 0.5) * 0.6,
          scale: 0.06 + a * 0.03,
          phase: seed * 0.5 + i,
          depth: branch.depth,
          branch,
        };
        branch.foliage.push(attach);
        foliage.push(attach);
      }
    }
  };

  /**
   * dir is in the PARENT object's local space (+Y = parent's branch axis).
   * The new group is parented to `parent` and oriented so its +Y follows dir.
   */
  const createBranch = (
    parent: Object3D,
    length: number,
    dir: Vec3,
    radiusBase: number,
    radiusTip: number,
    depth: number,
    twist: number,
    bend: number,
  ): BranchRuntime => {
    const d = vnorm(dir);
    const group = new THREE.Group();
    parent.add(group);

    const quat = new THREE.Quaternion().setFromUnitVectors(up, new THREE.Vector3(d.x, d.y, d.z));
    group.quaternion.copy(quat);
    group.rotation.setFromQuaternion(group.quaternion);

    const geo = createTaperedTube(THREE, length, radiusBase, radiusTip, bend, 8, 5);
    disposeGeometries.push(geo);
    const mesh = new THREE.Mesh(geo, barkMat);
    group.add(mesh);

    const tip = new THREE.Object3D();
    tip.position.set(0, length, 0);
    group.add(tip);

    const node: BranchRuntime = {
      group,
      mesh,
      tip,
      depth,
      phase: depth * 0.45 + twist * 2.1 + length * 3.7,
      length,
      children: [],
      foliage: [],
      restRotX: group.rotation.x,
      restRotY: group.rotation.y,
      restRotZ: group.rotation.z,
    };
    all.push(node);

    if (depth >= MAX_DEPTH) {
      attachFoliage(node, tip, depth * 17 + twist * 9 + length * 5);
      return node;
    }

    const localUp: Vec3 = { x: 0, y: 1, z: 0 };
    const axis = perpendicular(localUp);
    // Wider angles higher up so limbs spread into a crown
    const spread = 0.5 + Math.min(0.45, depth * 0.07);
    const nextLen = length * (depth === 0 ? 0.95 : depth === 1 ? 0.82 : 0.74);
    const nextBase = Math.max(0.006, radiusTip * 0.78);
    const nextTip = Math.max(0.003, radiusTip * 0.62);

    const childSpecs: { dir: Vec3; len: number; bend: number; twistAdd: number }[] = [];

    if (depth === 0) {
      // Trunk splits into three main limbs that lean outward
      const base = twist;
      for (let k = 0; k < 3; k++) {
        const ang = base + (k / 3) * Math.PI * 2 + (rand(k + 1.3) - 0.5) * 0.5;
        childSpecs.push({
          dir: vnorm(rotateAround(localUp, rotateAround(axis, localUp, ang), 0.42 + rand(k + 4) * 0.12)),
          len: nextLen * (0.9 + rand(k + 7) * 0.15),
          bend: (rand(k + 2) - 0.5) * length * 0.12,
          twistAdd: 0.9 + k * 0.8,
        });
      }
    } else {
      // Leader continues, slightly leaning
      childSpecs.push({
        dir: vnorm(rotateAround(localUp, rotateAround(axis, localUp, twist), 0.22 + rand(twist + depth) * 0.18)),
        len: nextLen * (0.9 + rand(twist + 1) * 0.12),
        bend: (rand(twist + depth) - 0.5) * length * 0.1,
        twistAdd: 0.8,
      });
      // Side branch
      childSpecs.push({
        dir: vnorm(rotateAround(localUp, rotateAround(axis, localUp, twist + 1.1), spread)),
        len: nextLen * (0.78 + rand(twist + 3) * 0.16),
        bend: (rand(twist + depth + 2) - 0.5) * length * 0.12,
        twistAdd: 1.6,
      });
      // Opposite side branch, most of the time
      if (rand(twist * 2 + depth * 1.7) > 0.25) {
        childSpecs.push({
          dir: vnorm(rotateAround(localUp, rotateAround(axis, localUp, twist + Math.PI + 0.6), spread * 0.9)),
          len: nextLen * (0.7 + rand(twist + 5) * 0.18),
          bend: (rand(twist + depth + 4) - 0.5) * length * 0.12,
          twistAdd: 2.3,
        });
      }
    }

    for (const spec of childSpecs) {
      const child = createBranch(
        tip,
        spec.len,
        spec.dir,
        nextBase,
        nextTip,
        depth + 1,
        twist + spec.twistAdd,
        spec.bend,
      );
      node.children.push(child);
    }

    // Foliage on branches from depth 2 up; frontier filter shows only current tips
    if (depth >= 2) {
      attachFoliage(node, tip, depth * 19 + twist * 7);
    }

    return node;
  };

  const root = createBranch(wrapper, 0.62, { x: 0, y: 1, z: 0 }, 0.075, 0.052, 0, 0.35, 0.01);

  // Fit tree in view
  const tmp = new THREE.Vector3();
  wrapper.updateMatrixWorld(true);
  let minY = Infinity;
  let maxY = -Infinity;
  let maxR = 0;
  for (const b of all) {
    b.tip.getWorldPosition(tmp);
    minY = Math.min(minY, tmp.y);
    maxY = Math.max(maxY, tmp.y);
    maxR = Math.max(maxR, Math.hypot(tmp.x, tmp.z));
    b.group.getWorldPosition(tmp);
    minY = Math.min(minY, tmp.y);
  }
  const height = Math.max(0.001, maxY - minY);
  const scale = Math.min(3.15 / height, 3.3 / Math.max(maxR * 2, 0.8));
  wrapper.scale.setScalar(scale);
  wrapper.position.y = -minY * scale;

  return { wrapper, root, all, foliage, disposeGeometries };
}

export default function CanopyApp() {
  const stageRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<null | (() => void)>(null);
  const regrowRef = useRef<null | (() => void)>(null);
  const [controls, setControls] = useState<Controls>({
    branching: 7,
    wind: 0.35,
    leaves: true,
    blossoms: true,
    palette: "canopy",
  });
  const controlsRef = useRef(controls);
  controlsRef.current = controls;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let disposed = false;
    let raf = 0;
    let renderer: WebGLRenderer | null = null;
    let scene: Scene | null = null;
    let camera: PerspectiveCamera | null = null;
    let leafMesh: InstancedMesh | null = null;
    let blossomMesh: InstancedMesh | null = null;
    let ground: Object3D | null = null;
    let tree: TreeRuntime | null = null;
    let resizeObserver: ResizeObserver | null = null;
    const disposables: { dispose: () => void }[] = [];

    const boot = async () => {
      const THREE = await import("three");
      const { mergeGeometries } = await import("three/examples/jsm/utils/BufferGeometryUtils.js");
      if (disposed || !stageRef.current) return;

      const width = Math.max(320, stage.clientWidth);
      const height = Math.max(360, stage.clientHeight);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.sortObjects = true;
      stage.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-label", "Generative canopy tree");
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      const gl = renderer.getContext();
      renderer.domElement.dataset.renderer =
        gl instanceof WebGL2RenderingContext || gl instanceof WebGLRenderingContext ? "webgl" : "unknown";

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(1.15, 1.65, 6.8);
      camera.lookAt(0, 1.15, 0);

      const ambient = new THREE.AmbientLight(0xffffff, 0.8);
      const key = new THREE.DirectionalLight(0xfff6ea, 0.92);
      key.position.set(2.4, 5.2, 3.2);
      const fill = new THREE.DirectionalLight(0xe7eef2, 0.34);
      fill.position.set(-3.2, 1.8, -2.4);
      scene.add(ambient, key, fill);

      const groundGeo = new THREE.CircleGeometry(3.2, 64);
      const groundMat = new THREE.MeshBasicMaterial({ color: 0xd4cfc4 });
      ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);
      disposables.push(groundGeo, groundMat);

      const barkMat = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0 });
      disposables.push(barkMat);

      tree = buildHierarchyTree(THREE, barkMat);
      scene.add(tree.wrapper);
      for (const g of tree.disposeGeometries) disposables.push(g);

      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.bezierCurveTo(0.42, 0.18, 0.38, 0.72, 0, 1);
      leafShape.bezierCurveTo(-0.38, 0.72, -0.42, 0.18, 0, 0);
      const leafGeo = new THREE.ShapeGeometry(leafShape, 10);
      leafGeo.translate(0, 0.0, 0);
      const leafMat = new THREE.MeshStandardMaterial({
        roughness: 0.78,
        metalness: 0,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.82,
        depthWrite: true,
      });

      const petalShape = new THREE.Shape();
      petalShape.moveTo(0, 0);
      petalShape.bezierCurveTo(0.28, 0.12, 0.22, 0.55, 0, 0.72);
      petalShape.bezierCurveTo(-0.22, 0.55, -0.28, 0.12, 0, 0);
      const petal = new THREE.ShapeGeometry(petalShape, 6);
      const petals: BufferGeometry[] = [];
      for (let i = 0; i < 5; i++) {
        const g = petal.clone();
        g.rotateZ((i / 5) * Math.PI * 2);
        g.translate(0, 0.02, 0);
        petals.push(g);
      }
      petals.push(new THREE.CircleGeometry(0.12, 10));
      const blossomGeo = mergeGeometries(petals, false) ?? petal;
      const blossomMat = new THREE.MeshStandardMaterial({
        roughness: 0.62,
        metalness: 0,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
      });
      disposables.push(leafGeo, leafMat, blossomGeo, blossomMat, petal);

      const leafCount = Math.max(1, tree.foliage.filter((f) => f.kind === "leaf").length);
      const blossomCount = Math.max(1, tree.foliage.filter((f) => f.kind === "blossom").length);
      leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
      blossomMesh = new THREE.InstancedMesh(blossomGeo, blossomMat, blossomCount);
      for (const mesh of [leafMesh, blossomMesh]) {
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        mesh.frustumCulled = false;
      }
      leafMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(leafCount * 3), 3);
      blossomMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(blossomCount * 3), 3);
      scene.add(leafMesh, blossomMesh);

      const dummy = new THREE.Object3D();
      const leafTint = new THREE.Color();
      const blossomTint = new THREE.Color();
      const parentMat = new THREE.Matrix4();
      const localMat = new THREE.Matrix4();
      const worldPos = new THREE.Vector3();
      const worldQuat = new THREE.Quaternion();
      const worldScale = new THREE.Vector3();

      let growth = 0;
      let displayDepth = controlsRef.current.branching;
      let lastTime = performance.now();

      const applyPalette = () => {
        const p = PALETTES.find((x) => x.id === controlsRef.current.palette) ?? PALETTES[0];
        scene!.background = new THREE.Color(p.sky);
        barkMat.color.setHex(mixHex(p.bark, p.barkTip, 0.12));
        leafMat.color.set("#ffffff");
        blossomMat.color.set("#ffffff");
        groundMat.color.set(p.ground);
        leafTint.set(p.leaf);
        blossomTint.set(p.blossom);
      };
      applyPalette();

      regrowRef.current = () => {
        growth = 0;
      };

      const hideRest = (mesh: InstancedMesh, from: number) => {
        for (let i = from; i < mesh.instanceMatrix.count; i += 1) {
          dummy.position.set(0, -40, 0);
          dummy.scale.set(0, 0, 0);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }
      };

      const depthAmount = (nodeDepth: number, display: number) =>
        1 - smoothstep(display - 0.15, display + 0.85, nodeDepth);

      const applyWindAndScale = (time: number, wind: number, display: number, g: number) => {
        if (!tree) return;
        for (const b of tree.all) {
          const growStart = (b.depth / (MAX_DEPTH + 1)) * 0.6;
          const grow = easeOut((g - growStart) / 0.32);
          const amount = Math.max(0, depthAmount(b.depth, display) * grow);

          // Shrink/grow mesh; keep tip glued to visible end so children stay attached
          b.mesh.scale.set(Math.max(0.04, amount), Math.max(0.0001, amount), Math.max(0.04, amount));
          b.mesh.visible = amount > 0.02;
          b.tip.position.y = b.length * Math.max(0.0001, amount);

          const depthFactor = 0.014 + (b.depth / MAX_DEPTH) * 0.075;
          const swayZ = Math.sin(time * 0.00155 + b.phase) * wind * depthFactor;
          const swayX = Math.cos(time * 0.0012 + b.phase * 1.37) * wind * depthFactor * 0.7;
          b.group.rotation.z = b.restRotZ + swayZ;
          b.group.rotation.x = b.restRotX + swayX;
          b.group.rotation.y = b.restRotY;
        }
        tree.wrapper.updateMatrixWorld(true);
      };

      const placeFoliage = (time: number) => {
        if (!tree || !leafMesh || !blossomMesh) return;
        const c = controlsRef.current;
        const wind = c.wind;

        let li = 0;
        let oi = 0;

        for (const f of tree.foliage) {
          const branchAmt = depthAmount(f.branch.depth, displayDepth);
          if (branchAmt < 0.35) continue;

          // Frontier only: hide foliage when this branch still has grown children
          const childVisible = f.branch.children.some((ch) => depthAmount(ch.depth, displayDepth) > 0.45);
          if (childVisible) continue;

          const growStart = 0.42 + (f.depth / (MAX_DEPTH + 1)) * 0.28;
          const grow = easeOut((growth - growStart) / 0.3);
          const amount = branchAmt * grow;
          if (amount < 0.05) continue;

          f.tip.updateWorldMatrix(true, false);
          parentMat.copy(f.tip.matrixWorld);

          const wiggle = Math.sin(time * 0.0019 + f.phase) * wind * (0.05 + 0.12 * wind);
          dummy.position.set(f.localX + wiggle * 0.12, f.localY, f.localZ + wiggle * 0.05);
          dummy.rotation.set(f.rotX, f.rotY + wiggle, f.rotZ);
          const s = f.scale * amount;
          if (f.kind === "leaf") {
            dummy.scale.set(s * (0.85 + rand(f.phase) * 0.3), s * (1.05 + rand(f.phase + 2) * 0.3), s * 0.28);
          } else {
            dummy.scale.set(s, s * (0.9 + rand(f.phase) * 0.25), s * 0.45);
          }
          dummy.updateMatrix();
          localMat.copy(dummy.matrix);
          dummy.matrix.copy(parentMat).multiply(localMat);
          dummy.matrix.decompose(worldPos, worldQuat, worldScale);
          dummy.position.copy(worldPos);
          dummy.quaternion.copy(worldQuat);
          dummy.scale.copy(worldScale);
          dummy.updateMatrix();

          if (f.kind === "leaf" && c.leaves) {
            if (li >= leafMesh.instanceMatrix.count) continue;
            leafMesh.setMatrixAt(li, dummy.matrix);
            leafMesh.setColorAt(li, leafTint.clone().multiplyScalar(0.78 + rand(f.phase + 8) * 0.3));
            li += 1;
          } else if (f.kind === "blossom" && c.blossoms) {
            if (oi >= blossomMesh.instanceMatrix.count) continue;
            blossomMesh.setMatrixAt(oi, dummy.matrix);
            blossomMesh.setColorAt(oi, blossomTint.clone().multiplyScalar(0.9 + rand(f.phase + 3) * 0.18));
            oi += 1;
          }
        }

        hideRest(leafMesh, li);
        leafMesh.instanceMatrix.needsUpdate = true;
        if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;
        leafMesh.visible = c.leaves;

        hideRest(blossomMesh, oi);
        blossomMesh.instanceMatrix.needsUpdate = true;
        if (blossomMesh.instanceColor) blossomMesh.instanceColor.needsUpdate = true;
        blossomMesh.visible = c.blossoms;
      };

      const onResize = () => {
        if (!renderer || !camera || !stageRef.current) return;
        const w = Math.max(320, stageRef.current.clientWidth);
        const h = Math.max(360, stageRef.current.clientHeight);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(stage);

      exportRef.current = () => {
        if (!renderer || !scene || !camera) return;
        renderer.render(scene, camera);
        const link = document.createElement("a");
        link.download = `canopy-${controlsRef.current.palette}.png`;
        link.href = renderer.domElement.toDataURL("image/png");
        link.click();
      };

      let lastPalette = controlsRef.current.palette;
      const tick = (time: number) => {
        if (disposed) return;
        const dt = Math.min(0.05, (time - lastTime) / 1000);
        lastTime = time;

        const targetDepth = controlsRef.current.branching;
        displayDepth += (targetDepth - displayDepth) * Math.min(1, dt * 2.6);
        growth = Math.min(1, growth + dt * 0.4);

        if (controlsRef.current.palette !== lastPalette) {
          lastPalette = controlsRef.current.palette;
          applyPalette();
        }

        applyWindAndScale(time, controlsRef.current.wind, displayDepth, growth);
        placeFoliage(time);
        renderer!.render(scene!, camera!);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    void boot();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      exportRef.current = null;
      regrowRef.current = null;
      resizeObserver?.disconnect();
      resizeObserver = null;
      if (tree) scene?.remove(tree.wrapper);
      for (const mesh of [leafMesh, blossomMesh]) {
        if (mesh) scene?.remove(mesh);
      }
      if (ground) scene?.remove(ground);
      for (const d of disposables) d.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.forceContextLoss();
        const el = renderer.domElement;
        if (el.parentElement) el.parentElement.removeChild(el);
        renderer = null;
      }
      scene = null;
      camera = null;
      tree = null;
    };
  }, []);

  const regrow = () => regrowRef.current?.();
  const palette = PALETTES.find((p) => p.id === controls.palette) ?? PALETTES[0];

  return (
    <div className="canopy-app" style={{ ["--canopy-sky" as string]: palette.sky }}>
      <div className="canopy-stage" ref={stageRef}>
        <div className="canopy-brand">
          <strong>Canopy</strong>
          <span>Generative tree</span>
        </div>
      </div>
      <aside className="canopy-panel">
        <header>
          <h2>Canopy</h2>
          <p>Grow a branching tree, push wind through the canopy, and export a still.</p>
        </header>
        <label className="canopy-field">
          <span>
            Branching <em>{controls.branching}</em>
          </span>
          <input
            type="range"
            min={3}
            max={MAX_DEPTH}
            step={1}
            value={controls.branching}
            onChange={(e) => setControls((c) => ({ ...c, branching: Number(e.target.value) }))}
          />
        </label>
        <label className="canopy-field">
          <span>
            Wind <em>{Math.round(controls.wind * 100)}%</em>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={controls.wind}
            onChange={(e) => setControls((c) => ({ ...c, wind: Number(e.target.value) }))}
          />
        </label>
        <div className="canopy-field">
          <span>Palette</span>
          <div className="canopy-palettes" role="listbox" aria-label="Color palette">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                role="option"
                aria-selected={controls.palette === p.id}
                className={controls.palette === p.id ? "active" : ""}
                onClick={() => setControls((c) => ({ ...c, palette: p.id }))}
                title={p.label}
              >
                <i style={{ background: p.sky }} />
                <i style={{ background: p.bark }} />
                <i style={{ background: p.leaf }} />
                <i style={{ background: p.blossom }} />
                <span>{p.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="canopy-toggles">
          <label>
            <input
              type="checkbox"
              checked={controls.leaves}
              onChange={(e) => setControls((c) => ({ ...c, leaves: e.target.checked }))}
            />{" "}
            Leaves
          </label>
          <label>
            <input
              type="checkbox"
              checked={controls.blossoms}
              onChange={(e) => setControls((c) => ({ ...c, blossoms: e.target.checked }))}
            />{" "}
            Blossoms
          </label>
        </div>
        <div className="canopy-actions">
          <button type="button" className="canopy-secondary" onClick={regrow}>
            Regrow
          </button>
          <button type="button" className="canopy-primary" onClick={() => exportRef.current?.()}>
            Export PNG
          </button>
        </div>
      </aside>
    </div>
  );
}
