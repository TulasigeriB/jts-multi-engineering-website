import * as THREE from "three";
import { createKit, plateGeometry, span } from "./materials";
import type { ProductModel } from "./types";

/**
 * Procedural pressure die-casting die.
 * Ejector half: ejector box with rails, ejector plate, die holder with a hardened insert, core pins, two side slides.
 * Cover half: cover die plate, clamp plate, shot sleeve.
 * open = cover half lifts and the slides pull outward. fx = cooling circuits light up, then the casting is ejected.
 */
export function buildDieCastingDie(brushed: THREE.Texture): ProductModel {
  const kit = createKit("die-casting-dies", brushed);
  const { mats, add, addFx, group } = kit;

  const stack = new THREE.Group();
  group.add(stack);

  const W = 4.0;
  const D = 3.4;
  const CW = 4.5;
  const COVER: [number, number, number] = [0, 2.4, 0];

  // Ejector box: base plate and two rails
  const box = new THREE.Group();
  box.add(new THREE.Mesh(plateGeometry(CW, D, 0.4), mats.mildSteel));
  for (const x of [-1.6, 1.6]) {
    const r = new THREE.Mesh(plateGeometry(0.8, D, 1.0), mats.hotWork);
    r.position.set(x, 0.4, 0);
    box.add(r);
  }
  add("box", "Ejector box", box, [0, 0, 0], [0, 0, 0], stack);

  const ejector = new THREE.Group();
  ejector.add(new THREE.Mesh(plateGeometry(2.2, 2.8, 0.3), mats.ejectorSteel));
  const pinGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.55, 14);
  pinGeo.translate(0, 0.3 + 1.55 / 2, 0);
  for (const [x, z] of [
    [-0.6, -0.45],
    [0.6, -0.45],
    [-0.6, 0.45],
    [0.6, 0.45],
  ]) {
    const p = new THREE.Mesh(pinGeo, mats.chrome);
    p.position.set(x, 0, z);
    ejector.add(p);
  }
  add("ejector", "Ejector plate & pins", ejector, [0, 0.55, 0], [0, 0, 0], stack);

  // Die holder with a pocket, and the hardened insert that fills it
  const holder = add("holder", "Ejector half · die holder", new THREE.Mesh(plateGeometry(W, D, 1.0, [], [[2.2, 2.0]]), mats.hotWork), [0, 1.4, 0], [0, 0, 0], stack);
  add("insert", "Die insert", new THREE.Mesh(plateGeometry(2.2, 2.0, 1.0), mats.hardened), [0, 1.4, 0], [0, 0, 0], stack);

  // Core pins standing up out of the insert
  const corePins = new THREE.Group();
  const corePinGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.72, 20);
  corePinGeo.translate(0, 0.36, 0);
  for (const x of [-0.45, 0.45]) {
    const p = new THREE.Mesh(corePinGeo, mats.chrome);
    p.position.x = x;
    corePins.add(p);
  }
  add("core-pins", "Core pins", corePins, [0, 2.4, 0], [0, 0, 0], stack);

  // Side slides, either side of the cavity
  for (const [i, x] of [-1.27, 1.27].entries()) {
    const s = new THREE.Mesh(plateGeometry(0.74, 1.6, 0.6), mats.hardened);
    add(`slide-${i}`, "Side slides", s, [x, 2.4, 0], [Math.sign(x) * 1.0, 0, 0], stack);
  }

  // The casting: a small ribbed housing with two bosses, in aluminium
  const casting = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 1.36), mats.aluminium);
  body.position.y = 0.11;
  casting.add(body);
  for (const z of [-0.42, 0, 0.42]) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.36, 0.07), mats.aluminium);
    rib.position.set(0, 0.4, z);
    casting.add(rib);
  }
  for (const x of [-0.45, 0.45]) {
    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.6, 28, 1, true), mats.aluminium);
    boss.position.set(x, 0.3, 0);
    casting.add(boss);
  }
  add("casting", "Aluminium casting", casting, [0, 2.4, 0], [0, 0, 0], stack);

  // Cover half
  add("cover", "Cover half · die plate", new THREE.Mesh(plateGeometry(W, D, 1.0), mats.hotWork), [0, 3.0, 0], COVER, stack);
  const clamp = new THREE.Group();
  clamp.add(new THREE.Mesh(plateGeometry(CW, D, 0.35), mats.mildSteel));
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.55, 36), mats.blackOxide);
  sleeve.position.set(0, 0.35 + 0.27, 0.6);
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.56, 36), mats.chrome);
  bore.position.copy(sleeve.position);
  clamp.add(sleeve, bore);
  add("clamp", "Cover clamp plate & shot sleeve", clamp, [0, 4.0, 0], COVER, stack);
  const cover = kit.byId("cover");

  // Cooling circuits: serpentine channels drilled through the die holder and cover plate, shown x-ray style
  const circuit = (y: number) => {
    const pts = [
      [-2.25, -1.2],
      [1.6, -1.2],
      [1.6, -0.4],
      [-1.6, -0.4],
      [-1.6, 0.4],
      [1.6, 0.4],
      [1.6, 1.2],
      [-2.25, 1.2],
    ].map(([x, z]) => new THREE.Vector3(x, y, z));
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.055, 10, false), kit.glow(0.7, true)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.12, 10, false), kit.glow(0.1, true)));
    // Hose fittings where the channel leaves the plate
    const fitGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.3, 18);
    fitGeo.rotateZ(Math.PI / 2);
    for (const z of [-1.2, 1.2]) {
      const f = new THREE.Mesh(fitGeo, mats.blackOxide);
      f.position.set(-2.12, y, z);
      g.add(f);
    }
    return g;
  };
  const coolHolder = addFx(circuit(0.5), holder);
  const coolCover = addFx(circuit(0.5), cover);
  const coolMats: THREE.MeshBasicMaterial[] = [];
  for (const g of [coolHolder, coolCover])
    g.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
      if (m && (m as THREE.MeshBasicMaterial).isMeshBasicMaterial) {
        m.userData.base = m.opacity;
        coolMats.push(m);
      }
    });

  const ejectorObj = kit.byId("ejector");
  const castingObj = kit.byId("casting");

  return kit.finish(
    [
      { id: "cover", label: "Cover half · die plate", part: "cover", local: new THREE.Vector3(-W / 2, 0.5, D / 2) },
      { id: "slides", label: "Side slides", part: "slide-0", local: new THREE.Vector3(-0.37, 0.3, 0.8) },
      { id: "casting", label: "Aluminium casting", part: "casting", local: new THREE.Vector3(0.8, 0.4, 0.68) },
      { id: "cooling", label: "Cooling channels", part: "cover", local: new THREE.Vector3(-2.2, 0.5, -1.2) },
      { id: "holder", label: "Ejector half · insert & holder", part: "holder", local: new THREE.Vector3(-W / 2, 0.5, D / 2) },
    ],
    ({ open, fx }) => {
      kit.applyOpen(open);
      stack.position.y = -2.2 - open * 1.2;

      // Cooling circuits glow first, then the casting is pushed off the insert
      const cool = span(fx, 0, 0.45);
      for (const m of coolMats) m.opacity = m.userData.base * cool;
      coolHolder.visible = coolCover.visible = cool > 0.001;

      const eject = span(fx, 0.5, 1);
      ejectorObj.position.y += eject * 0.3;
      castingObj.position.y += eject * 0.3 + span(fx, 0.75, 1) * 0.9;
      castingObj.rotation.y = span(fx, 0.75, 1) * -0.5;
    },
  );
}
