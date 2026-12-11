import * as THREE from "three";
import { createKit, extrudeFlat, span } from "./materials";
import type { ProductModel } from "./types";

/**
 * Procedural precision machined part: a turned hub on a flange with two milled flats,
 * a bolt-hole pattern and a through bore with a keyway.
 * open = the part lifts, spins and tilts to show its face. fx = a turn-mill tool path traces the
 * hub and face, then a probe checks the bore.
 */
export function buildPrecisionPart(brushed: THREE.Texture): ProductModel {
  const kit = createKit("precision-parts", brushed);
  const { mats, add, addFx, group } = kit;
  mats.steel.side = THREE.DoubleSide;
  mats.hardened.side = THREE.DoubleSide;

  const part = new THREE.Group();
  part.scale.setScalar(1.45);
  group.add(part);

  const R = 1.8;
  const FLAT = 1.55;
  const T = 0.45;
  const BORE = 0.45;

  // Flange outline: a circle with two milled flats, bolt holes and the bore
  const h = Math.sqrt(R * R - FLAT * FLAT);
  const a = Math.atan2(h, FLAT);
  const s = new THREE.Shape();
  s.moveTo(FLAT, -h);
  s.lineTo(FLAT, h);
  s.absarc(0, 0, R, a, Math.PI - a, false);
  s.lineTo(-FLAT, -h);
  s.absarc(0, 0, R, Math.PI + a, 2 * Math.PI - a, false);
  const holes: [number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const t = Math.PI / 6 + (i * Math.PI) / 3;
    holes.push([Math.cos(t) * 1.25, Math.sin(t) * 1.25]);
  }
  for (const [x, y] of holes) {
    const p = new THREE.Path();
    p.absarc(x, y, 0.15, 0, Math.PI * 2, true);
    s.holes.push(p);
  }
  const bore = new THREE.Path();
  bore.absarc(0, 0, BORE, 0, Math.PI * 2, true);
  s.holes.push(bore);
  add("flange", "Flange with milled flats", new THREE.Mesh(extrudeFlat(s, T, 64), mats.steel), [0, 0, 0], [0, 0, 0], part);

  // Turned hub and spigot (lathe profiles around the bore)
  const lathe = (pts: number[][]) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 72);
  const hub = new THREE.Mesh(
    lathe([
      [BORE, 0],
      [0.9, 0],
      [0.9, 0.95],
      [0.8, 1.05],
      [0.55, 1.05],
      [BORE, 0.95],
      [BORE, 0],
    ]),
    mats.hardened,
  );
  add("hub", "Turned hub", hub, [0, T, 0], [0, 0, 0], part);
  const spigot = new THREE.Mesh(
    lathe([
      [BORE, 0],
      [BORE, -0.25],
      [0.95, -0.25],
      [1.0, -0.2],
      [1.0, 0],
    ]),
    mats.hardened,
  );
  add("spigot", "Turned spigot", spigot, [0, 0, 0], [0, 0, 0], part);
  const key = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.74, 0.16), mats.blackOxide);
  add("keyway", "Keyway", key, [BORE - 0.03, 0.62, 0], [0, 0, 0], part);

  // Turn-mill tool path: a helix down the hub, then a spiral across the flange face
  const pts: THREE.Vector3[] = [];
  const turns = 4;
  for (let i = 0; i <= turns * 48; i++) {
    const t = i / (turns * 48);
    const ang = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(ang) * 0.95, T + 1.0 - t * 0.95, Math.sin(ang) * 0.95));
  }
  for (let i = 1; i <= 2 * 48; i++) {
    const t = i / (2 * 48);
    const ang = t * 2 * Math.PI * 2;
    const r = 0.95 + t * 0.6;
    pts.push(new THREE.Vector3(Math.cos(ang) * r, T + 0.03, Math.sin(ang) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const toolpath = new THREE.Group();
  const core = new THREE.Mesh(new THREE.TubeGeometry(curve, 900, 0.014, 6, false), kit.glow(0.85));
  const halo = new THREE.Mesh(new THREE.TubeGeometry(curve, 900, 0.05, 6, false), kit.glow(0.1));
  toolpath.add(core, halo);
  addFx(toolpath, part);

  // Probe checking the bore
  const probe = kit.probe();
  probe.scale.setScalar(1 / 1.45);
  part.add(probe);

  group.position.y = -0.9;

  return kit.finish(
    [
      { id: "hub", label: "Turned hub", part: "hub", local: new THREE.Vector3(0.9, 0.6, 0) },
      { id: "flats", label: "Milled flats", part: "flange", local: new THREE.Vector3(FLAT, T / 2, 0) },
      { id: "holes", label: "Bolt-hole pattern", part: "flange", local: new THREE.Vector3(holes[5][0], T, -holes[5][1]) },
      { id: "bore", label: "Bore & keyway", part: "hub", local: new THREE.Vector3(0, 1.05, -BORE) },
    ],
    ({ open, fx }) => {
      kit.applyOpen(open);
      // Lift, spin and tilt the part towards the camera
      part.position.y = open * 0.6;
      part.rotation.set(open * 0.42, open * Math.PI * 1.25, 0);

      // Tool path draws in over the first half of fx
      const tp = span(fx, 0, 0.5);
      toolpath.visible = tp > 0.001;
      // Dim the finished path while the probe works
      const dim = 1 - 0.65 * span(fx, 0.5, 0.65);
      (core.material as THREE.MeshBasicMaterial).opacity = 0.85 * dim;
      (halo.material as THREE.MeshBasicMaterial).opacity = 0.1 * dim;
      for (const m of [core, halo]) {
        const n = m.geometry.index!.count;
        m.geometry.setDrawRange(0, Math.floor((n * tp) / 6) * 6);
      }

      // Probe: lower into the bore, touch the wall, lift out
      const down = span(fx, 0.5, 0.7) * (1 - span(fx, 0.88, 1));
      const touch = span(fx, 0.7, 0.8) * (1 - span(fx, 0.82, 0.88));
      probe.visible = down > 0.001;
      probe.position.set(touch * (BORE - 0.07 / 1.45 - 0.03), T + 0.6 + (1 - down) * 2.4, 0);
    },
  );
}
