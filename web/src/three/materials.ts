import * as THREE from "three";
import type { Anchor, ProductModel } from "./types";

export const ACCENT = new THREE.Color("#e0652a");

/** Fine horizontal streaks, used as a roughness map for a ground / brushed steel look. */
export function brushedTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const y = Math.random() * 256;
    const v = 100 + Math.random() * 70;
    g.strokeStyle = `rgba(${v},${v},${v},${0.25 + Math.random() * 0.35})`;
    g.lineWidth = Math.random() * 1.2;
    g.beginPath();
    const x = Math.random() * 256;
    g.moveTo(x - 80, y);
    g.lineTo(x + 80 + Math.random() * 120, y);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.6, 0.6);
  return t;
}

/** A plate lying flat (thickness along +Y from y=0), with round holes and optional rectangular pockets. */
export function plateGeometry(w: number, d: number, t: number, holes: [number, number, number][] = [], pockets: [number, number][] = []) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -d / 2);
  s.lineTo(w / 2, -d / 2);
  s.lineTo(w / 2, d / 2);
  s.lineTo(-w / 2, d / 2);
  s.closePath();
  for (const [x, z, r] of holes) {
    const h = new THREE.Path();
    h.absarc(x, z, r, 0, Math.PI * 2, true);
    s.holes.push(h);
  }
  for (const [pw, pd] of pockets) {
    const p = new THREE.Path();
    p.moveTo(-pw / 2, -pd / 2);
    p.lineTo(-pw / 2, pd / 2);
    p.lineTo(pw / 2, pd / 2);
    p.lineTo(pw / 2, -pd / 2);
    p.closePath();
    s.holes.push(p);
  }
  return extrudeFlat(s, t);
}

/** Extrudes a 2D outline (in x/z) into a flat solid of thickness t along +Y, with a small edge bevel. */
export function extrudeFlat(s: THREE.Shape, t: number, curveSegments = 28) {
  const bevel = 0.018;
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: t - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, bevel, 0);
  geo.computeVertexNormals();
  return geo;
}

export function ringGeometry(rOuter: number, rInner: number, h: number) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOuter, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, rInner, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const geo = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 40 });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

type Vec = [number, number, number];

interface Part {
  id: string;
  object: THREE.Object3D;
  base: THREE.Vector3;
  open: THREE.Vector3;
}

/**
 * Shared building kit for one model: its own materials (so per-model glow does not leak),
 * a part registry with an "open" offset per part, hover highlighting and disposal.
 */
export function createKit(id: string, brushed: THREE.Texture) {
  const group = new THREE.Group();
  const parts: Part[] = [];
  const pickables: THREE.Mesh[] = [];
  const disposables: { dispose: () => void }[] = [];

  const mat = (color: string, roughness: number, metalness = 1, map = true) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, roughnessMap: map ? brushed : null });
    disposables.push(m);
    return m;
  };
  const mats = {
    steel: mat("#aab1b9", 0.38),
    mildSteel: mat("#868d95", 0.5),
    hardened: mat("#c7ccd2", 0.2),
    chrome: mat("#eef0f2", 0.08, 1, false),
    blackOxide: mat("#202327", 0.45, 0.7, false),
    ejectorSteel: mat("#9aa1a9", 0.42),
    hotWork: mat("#7b838c", 0.34),
    aluminium: mat("#d4d8dd", 0.48),
  };

  const glow = (opacity: number, onTop = false) => {
    const m = new THREE.MeshBasicMaterial({
      color: ACCENT,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: !onTop,
    });
    disposables.push(m);
    return m;
  };

  /** Registers a part: tags its meshes for picking, places it at base, and records how far it travels when opened. */
  const add = (partId: string, label: string, object: THREE.Object3D, base: Vec = [0, 0, 0], open: Vec = [0, 0, 0], parent: THREE.Object3D = group) => {
    object.position.set(...base);
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.userData.part = partId;
        m.userData.label = label;
        pickables.push(m);
        disposables.push(m.geometry);
      }
    });
    parent.add(object);
    parts.push({ id: partId, object, base: new THREE.Vector3(...base), open: new THREE.Vector3(...open) });
    return object;
  };

  /** Adds an object that is never picked (effects, tool paths). */
  const addFx = (object: THREE.Object3D, parent: THREE.Object3D = group) => {
    object.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh || (o as THREE.Line).isLine) disposables.push(m.geometry);
    });
    parent.add(object);
    return object;
  };

  const applyOpen = (t: number) => {
    for (const p of parts) p.object.position.copy(p.base).addScaledVector(p.open, t);
  };

  const byId = (partId: string) => parts.find((p) => p.id === partId)!.object;

  /** Tool-setting probe: shank, stylus and ruby ball. Origin at the ball's lowest point. */
  const probe = () => {
    const g = new THREE.Group();
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.4, 24), mats.blackOxide);
    shank.position.y = 1.32;
    const stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.6, 12), mats.chrome);
    stylus.position.y = 0.36;
    const rubyMat = new THREE.MeshPhysicalMaterial({ color: "#b3122a", roughness: 0.05, metalness: 0, clearcoat: 1 });
    const ruby = new THREE.Mesh(new THREE.SphereGeometry(0.07, 24, 16), rubyMat);
    ruby.position.y = 0.07;
    g.add(shank, stylus, ruby);
    disposables.push(shank.geometry, stylus.geometry, ruby.geometry, rubyMat);
    return g;
  };

  let hovered: string | null = null;
  const white = new THREE.Color("#ffffff");
  const highlight = (part: string | null) => {
    if (part === hovered) return;
    hovered = part;
    for (const m of pickables) {
      const isHot = part !== null && m.userData.part === part;
      if (isHot && !m.userData.hotMat) {
        const base = m.material as THREE.MeshStandardMaterial;
        const hot = base.clone();
        hot.color = base.color.clone().lerp(white, 0.25);
        hot.emissive = ACCENT.clone();
        hot.emissiveIntensity = 0.12;
        m.userData.baseMat = base;
        m.userData.hotMat = hot;
        disposables.push(hot);
      }
      if (m.userData.hotMat) m.material = isHot ? m.userData.hotMat : m.userData.baseMat;
    }
  };

  const finish = (anchors: Anchor[], update: ProductModel["update"]): ProductModel => ({
    id,
    group,
    anchors,
    pickables,
    partObject: byId,
    update,
    highlight,
    dispose: () => disposables.forEach((d) => d.dispose()),
  });

  return { group, mats, glow, add, addFx, applyOpen, byId, probe, disposables, finish };
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** 0..1 progress of v through [a, b]. */
export const span = (v: number, a: number, b: number) => clamp01((v - a) / (b - a));
