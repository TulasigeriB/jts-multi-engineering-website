import * as THREE from "three";
import { ACCENT, createKit, plateGeometry, ringGeometry, span } from "./materials";
import type { ProductModel } from "./types";

/**
 * Procedural mould base: clamp plates, cavity (A) and core (B) plates, support plate,
 * spacer blocks, ejector plates and pins, guide pillars and bushes, locating ring.
 * open = exploded view. fx = probe touch, grinding pass, then guide bores glow.
 */
export function buildMouldBase(brushed: THREE.Texture): ProductModel {
  const kit = createKit("mould-bases", brushed);
  const { mats, add, addFx, group } = kit;

  const W = 4.4; // plate width (x)
  const D = 3.6; // plate depth (z)
  const CW = 4.9; // clamp plate width, with clamping overhang
  const pillarXZ: [number, number][] = [
    [-1.72, -1.32],
    [1.72, -1.32],
    [-1.72, 1.32],
    [1.72, 1.32],
  ];

  add("bottom", "Bottom clamp plate", new THREE.Mesh(plateGeometry(CW, D, 0.36, [[0, 0, 0.22]]), mats.mildSteel), [0, 0, 0], [0, -2.5, 0]);

  const spacers = new THREE.Group();
  for (const x of [-1.9, 1.9]) {
    const m = new THREE.Mesh(plateGeometry(0.6, D, 1.2), mats.steel);
    m.position.x = x;
    spacers.add(m);
  }
  add("spacers", "Spacer blocks", spacers, [0, 0.36, 0], [0, -1.7, 0]);

  const ejector = new THREE.Group();
  const ret = new THREE.Mesh(plateGeometry(3.0, 3.3, 0.2), mats.ejectorSteel);
  const ejp = new THREE.Mesh(plateGeometry(3.0, 3.3, 0.26), mats.ejectorSteel);
  ejp.position.y = 0.2;
  ejector.add(ret, ejp);
  const pinGeo = new THREE.CylinderGeometry(0.045, 0.045, 2.05, 16);
  pinGeo.translate(0, 2.05 / 2, 0);
  for (const [x, z] of [
    [-0.55, -0.42],
    [0.55, -0.42],
    [-0.55, 0.42],
    [0.55, 0.42],
    [0, 0],
  ]) {
    const p = new THREE.Mesh(pinGeo, mats.chrome);
    p.position.set(x, 0.3, z);
    ejector.add(p);
  }
  add("ejector", "Ejector plates & pins", ejector, [0, 0.56, 0], [0, -0.95, 0]);

  add("support", "Support plate", new THREE.Mesh(plateGeometry(W, D, 0.44), mats.steel), [0, 1.56, 0], [0, -0.35, 0]);

  add("b", "Core plate · B", new THREE.Mesh(plateGeometry(W, D, 0.8, pillarXZ.map(([x, z]) => [x, z, 0.17])), mats.steel), [0, 2.0, 0], [0, 0.25, 0]);

  const pillars = new THREE.Group();
  const pillarGeo = new THREE.CylinderGeometry(0.16, 0.16, 1.75, 32);
  pillarGeo.translate(0, 1.75 / 2, 0);
  const headGeo = new THREE.CylinderGeometry(0.23, 0.23, 0.1, 32);
  headGeo.translate(0, 0.05, 0);
  for (const [x, z] of pillarXZ) {
    const p = new THREE.Mesh(pillarGeo, mats.chrome);
    p.position.set(x, 0, z);
    const h = new THREE.Mesh(headGeo, mats.chrome);
    h.position.set(x, 0, z);
    pillars.add(p, h);
  }
  add("pillars", "Guide pillars", pillars, [0, 2.0, 0], [0, 0.25, 0]);

  add("core", "Core insert", new THREE.Mesh(plateGeometry(1.66, 1.36, 0.38), mats.hardened), [0, 2.8, 0], [0, 0.75, 0]);

  add("a", "Cavity plate · A", new THREE.Mesh(plateGeometry(W, D, 0.8, pillarXZ.map(([x, z]) => [x, z, 0.25]), [[1.8, 1.5]]), mats.steel), [0, 2.8, 0], [0, 1.45, 0]);
  const bushes = new THREE.Group();
  const bushGeo = ringGeometry(0.25, 0.165, 0.8);
  for (const [x, z] of pillarXZ) {
    const b = new THREE.Mesh(bushGeo, mats.hardened);
    b.position.set(x, 0, z);
    bushes.add(b);
  }
  add("bushes", "Guide bushes", bushes, [0, 2.8, 0], [0, 1.45, 0]);
  add("cavity", "Cavity insert", new THREE.Mesh(plateGeometry(1.78, 1.48, 0.38), mats.hardened), [0, 3.22, 0], [0, 1.95, 0]);

  const top = new THREE.Group();
  top.add(new THREE.Mesh(plateGeometry(CW, D, 0.36, [[0, 0, 0.16]]), mats.mildSteel));
  const screwGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.03, 20);
  for (const [x, z] of [
    [-1.3, -1.45],
    [1.3, -1.45],
    [-1.3, 1.45],
    [1.3, 1.45],
    [-2.15, 0],
    [2.15, 0],
  ]) {
    const s = new THREE.Mesh(screwGeo, mats.blackOxide);
    s.position.set(x, 0.375, z);
    top.add(s);
  }
  add("top", "Top clamp plate", top, [0, 3.6, 0], [0, 2.35, 0]);

  const ring = new THREE.Group();
  ring.add(new THREE.Mesh(ringGeometry(0.62, 0.2, 0.13), mats.blackOxide));
  const sprue = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 28), mats.hardened);
  sprue.position.y = 0.06;
  ring.add(sprue);
  add("ring", "Locating ring", ring, [0, 3.96, 0], [0, 2.85, 0]);

  // Grinding pass: a thin glowing line that sweeps across the A plate's top face
  const sweepGeo = new THREE.PlaneGeometry(0.05, D + 0.2);
  sweepGeo.rotateX(-Math.PI / 2);
  const glowGeo = new THREE.PlaneGeometry(0.5, D + 0.2);
  glowGeo.rotateX(-Math.PI / 2);
  const sweep = new THREE.Group();
  sweep.add(new THREE.Mesh(sweepGeo, kit.glow(0.95)), new THREE.Mesh(glowGeo, kit.glow(0.18)));
  addFx(sweep);

  const probe = kit.probe();
  probe.position.set(0.95, 0, 0.55);
  group.add(probe);

  // Centre the assembled stack around the origin
  group.position.y = -2.1;

  const aPlate = kit.byId("a");
  const glowMats = [mats.chrome];

  return kit.finish(
    [
      { id: "top", label: "Top clamp plate", part: "top", local: new THREE.Vector3(CW / 2, 0.18, D / 2) },
      { id: "a", label: "Cavity plate · A", part: "a", local: new THREE.Vector3(W / 2, 0.4, D / 2) },
      { id: "b", label: "Core plate · B", part: "b", local: new THREE.Vector3(W / 2, 0.4, D / 2) },
      { id: "pillars", label: "Guide pillar & bush", part: "pillars", local: new THREE.Vector3(1.72, 1.75, 1.32) },
      { id: "ejector", label: "Ejector plates & pins", part: "ejector", local: new THREE.Vector3(1.5, 0.23, 1.65) },
      { id: "bottom", label: "Bottom clamp plate", part: "bottom", local: new THREE.Vector3(CW / 2, 0.18, D / 2) },
    ],
    ({ open, fx }) => {
      kit.applyOpen(open);
      const aTop = aPlate.position.y + 0.8 + 0.006;

      // fx: probe lowers and lifts (0–0.45), grinding pass (0.35–0.85), bores glow (0.7–1)
      const probeT = span(fx, 0, 0.2) * (1 - span(fx, 0.3, 0.45));
      probe.visible = probeT > 0.001;
      probe.position.y = aTop + (1 - probeT) * 3.2;

      const s = span(fx, 0.35, 0.85);
      sweep.visible = s > 0.001 && s < 0.999;
      sweep.position.set(THREE.MathUtils.lerp(-W / 2 - 0.1, W / 2 + 0.1, s), aTop, 0);

      const bore = span(fx, 0.7, 1);
      for (const m of glowMats) {
        m.emissive.copy(ACCENT);
        m.emissiveIntensity = bore * 0.35;
      }
    },
  );
}
