import * as THREE from "three";
import { createKit, plateGeometry, ringGeometry, span } from "./materials";
import type { ProductModel } from "./types";

/**
 * Procedural two-cavity plastic injection mould, lying on its side like it sits in a press.
 * Moving half: clamp plate, spacer blocks, ejector plate and pins, core plate with core inserts.
 * Fixed half: cavity plate, top clamp plate, locating ring and sprue bush.
 * open = the halves part. fx = ejector pins push the two moulded parts off the cores.
 */
export function buildInjectionMould(brushed: THREE.Texture): ProductModel {
  const kit = createKit("injection-moulds", brushed);
  const { mats, add, group } = kit;

  // Built as a vertical stack along local Y, then turned on its side
  const stack = new THREE.Group();
  stack.rotation.z = -Math.PI / 2;
  group.add(stack);

  const W = 3.6;
  const D = 3.2;
  const CW = 4.1;
  const cavX = [-0.85, 0.85];
  const pillarXZ: [number, number][] = [
    [-1.45, -1.2],
    [1.45, -1.2],
    [-1.45, 1.2],
    [1.45, 1.2],
  ];
  const OPEN: [number, number, number] = [0, 2.1, 0];

  // Moving half
  add("moving-clamp", "Moving clamp plate", new THREE.Mesh(plateGeometry(CW, D, 0.32), mats.mildSteel), [0, 0, 0], [0, 0, 0], stack);
  const spacers = new THREE.Group();
  for (const x of [-1.5, 1.5]) {
    const m = new THREE.Mesh(plateGeometry(0.6, D, 1.0), mats.steel);
    m.position.x = x;
    spacers.add(m);
  }
  add("spacers", "Spacer blocks", spacers, [0, 0.32, 0], [0, 0, 0], stack);

  const ejector = new THREE.Group();
  ejector.add(new THREE.Mesh(plateGeometry(2.2, 2.9, 0.3), mats.ejectorSteel));
  const pinLen = 1.87;
  const pinGeo = new THREE.CylinderGeometry(0.045, 0.045, pinLen, 14);
  pinGeo.translate(0, pinLen / 2 + 0.3, 0);
  for (const x of cavX)
    for (const dx of [-0.25, 0.25]) {
      const p = new THREE.Mesh(pinGeo, mats.chrome);
      p.position.set(x + dx, 0, 0);
      ejector.add(p);
    }
  add("ejector", "Ejector plate & pins", ejector, [0, 0.45, 0], [0, 0, 0], stack);

  add(
    "core-plate",
    "Moving half · core plate",
    new THREE.Mesh(plateGeometry(W, D, 0.8, pillarXZ.map(([x, z]) => [x, z, 0.15])), mats.steel),
    [0, 1.32, 0],
    [0, 0, 0],
    stack,
  );
  const cores = new THREE.Group();
  const coreGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.5, 48);
  coreGeo.translate(0, 0.25, 0);
  for (const x of cavX) {
    const c = new THREE.Mesh(coreGeo, mats.hardened);
    c.position.x = x;
    cores.add(c);
  }
  add("cores", "Core inserts", cores, [0, 2.12, 0], [0, 0, 0], stack);

  const pillars = new THREE.Group();
  const pillarGeo = new THREE.CylinderGeometry(0.14, 0.14, 1.9, 28);
  pillarGeo.translate(0, 0.95, 0);
  for (const [x, z] of pillarXZ) {
    const p = new THREE.Mesh(pillarGeo, mats.chrome);
    p.position.set(x, 0, z);
    pillars.add(p);
  }
  add("pillars", "Guide pillars", pillars, [0, 1.32, 0], [0, 0, 0], stack);

  // Moulded parts: a simple cap on each core
  const capProfile = [
    [0, 0.5],
    [0.5, 0.5],
    [0.5, 0],
    [0.6, 0],
    [0.6, 0.55],
    [0.55, 0.62],
    [0, 0.62],
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const capGeo = new THREE.LatheGeometry(capProfile, 56);
  const plastic = new THREE.MeshPhysicalMaterial({ color: "#e0652a", roughness: 0.38, metalness: 0, clearcoat: 0.4, side: THREE.DoubleSide });
  kit.disposables.push(plastic);
  const parts = new THREE.Group();
  for (const x of cavX) {
    const c = new THREE.Mesh(capGeo, plastic);
    c.position.x = x;
    parts.add(c);
  }
  add("parts", "Moulded parts", parts, [0, 2.12, 0], [0, 0, 0], stack);

  // Fixed half
  add(
    "cavity-plate",
    "Fixed half · cavity plate",
    new THREE.Mesh(plateGeometry(W, D, 0.8, [...pillarXZ.map(([x, z]) => [x, z, 0.22] as [number, number, number]), ...cavX.map((x) => [x, 0, 0.64] as [number, number, number])]), mats.steel),
    [0, 2.12, 0],
    OPEN,
    stack,
  );
  const bushes = new THREE.Group();
  const bushGeo = ringGeometry(0.22, 0.145, 0.8);
  for (const [x, z] of pillarXZ) {
    const b = new THREE.Mesh(bushGeo, mats.hardened);
    b.position.set(x, 0, z);
    bushes.add(b);
  }
  add("bushes", "Guide bushes", bushes, [0, 2.12, 0], OPEN, stack);
  const cavities = new THREE.Group();
  const cavGeo = ringGeometry(0.64, 0.6, 0.8);
  for (const x of cavX) {
    const c = new THREE.Mesh(cavGeo, mats.hardened);
    c.position.x = x;
    cavities.add(c);
  }
  add("cavities", "Cavity inserts", cavities, [0, 2.12, 0], OPEN, stack);
  add("fixed-clamp", "Fixed clamp plate", new THREE.Mesh(plateGeometry(CW, D, 0.32, [[0, 0, 0.15]]), mats.mildSteel), [0, 2.92, 0], OPEN, stack);
  const ring = new THREE.Group();
  ring.add(new THREE.Mesh(ringGeometry(0.55, 0.18, 0.12), mats.blackOxide));
  const sprue = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 28), mats.hardened);
  sprue.position.y = 0.05;
  ring.add(sprue);
  add("ring", "Locating ring & sprue bush", ring, [0, 3.24, 0], OPEN, stack);

  const ejectorObj = kit.byId("ejector");
  const partsObj = kit.byId("parts");

  return kit.finish(
    [
      { id: "cavity-plate", label: "Fixed half · cavity plate", part: "cavity-plate", local: new THREE.Vector3(W / 2, 0.4, D / 2) },
      { id: "parts", label: "Moulded parts · 2 cavities", part: "parts", local: new THREE.Vector3(0.85, 0.62, 0.3) },
      { id: "core-plate", label: "Moving half · core plate", part: "core-plate", local: new THREE.Vector3(W / 2, 0.4, D / 2) },
      { id: "ejector", label: "Ejector plate & pins", part: "ejector", local: new THREE.Vector3(1.1, 0.15, 1.45) },
    ],
    ({ open, fx }) => {
      kit.applyOpen(open);
      // Keep the mould centred as it opens
      stack.position.set(-(1.62 + open * 1.05), 0, 0);
      // Ejection: plate and pins push forward, then the parts lift clear
      const push = span(fx, 0, 0.55) * 0.5;
      ejectorObj.position.y += push;
      partsObj.position.y += push + span(fx, 0.55, 1) * 0.8;
      partsObj.rotation.y = span(fx, 0.55, 1) * 0.6;
    },
  );
}
