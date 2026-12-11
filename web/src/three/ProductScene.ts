import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { brushedTexture } from "./materials";
import { buildMouldBase } from "./mouldBase";
import { buildInjectionMould } from "./injectionMould";
import { buildDieCastingDie } from "./dieCastingDie";
import { buildPrecisionPart } from "./precisionPart";
import type { ProductModel } from "./types";

/** Product order on the stage. Matches `products` in data/capabilities.ts. */
export const PRODUCT_IDS = ["mould-bases", "injection-moulds", "die-casting-dies", "precision-parts"] as const;

export interface SceneState {
  /** Which product is on stage, 0..3. Fractions blend two products during a hand-over. */
  product: number;
  az: number; // camera azimuth (radians)
  el: number; // camera elevation (radians)
  dist: number;
  ty: number; // look-at height
  labels: number; // label opacity 0..1
  open0: number;
  open1: number;
  open2: number;
  open3: number;
  fx0: number;
  fx1: number;
  fx2: number;
  fx3: number;
}

export const initialState = (): SceneState => ({
  product: 0,
  az: 0.75,
  el: 0.34,
  dist: 17.5,
  ty: 0,
  labels: 0,
  open0: 0,
  open1: 0,
  open2: 0,
  open3: 0,
  fx0: 0,
  fx1: 0,
  fx2: 0,
  fx3: 0,
});

export interface LabelFrame {
  id: string;
  label: string;
  x: number;
  y: number;
  visible: boolean;
}

interface Options {
  onFrame?: (labels: LabelFrame[], opacity: number) => void;
  onHover?: (label: string | null) => void;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Owns the WebGL renderer for the hero. Renders only while on screen. */
export class ProductScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  private models: ProductModel[];
  private holders: THREE.Group[];
  private active = 0;
  private state: SceneState = initialState();
  private intro = 0;
  private yaw = 0;
  private yawTarget = 0;
  private dragging = false;
  private lastX = 0;
  private pointer = new THREE.Vector2(9, 9);
  private pointerDirty = false;
  private raycaster = new THREE.Raycaster();
  private visible = true;
  private running = false;
  private timer = new THREE.Timer();
  private tmp = new THREE.Vector3();
  private io: IntersectionObserver;
  private ro: ResizeObserver;
  private pmrem: THREE.PMREMGenerator;
  private disposables: { dispose: () => void }[] = [];
  private host: HTMLElement;
  private opts: Options;
  private width = 1;
  private height = 1;
  private distScale = 1;

  constructor(host: HTMLElement, opts: Options = {}) {
    this.host = host;
    this.opts = opts;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.touchAction = "pan-y";
    host.appendChild(this.renderer.domElement);

    // Image-based lighting gives the steel believable reflections
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new RoomEnvironment();
    const env = this.pmrem.fromScene(envScene, 0.04).texture;
    this.scene.environment = env;
    this.scene.environmentIntensity = 0.85;
    this.disposables.push(env, this.pmrem);
    envScene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    });

    this.scene.fog = new THREE.Fog(0x0b0d10, 16, 34);

    const key = new THREE.DirectionalLight("#fff1e0", 1.4);
    key.position.set(6, 9, 7);
    const rim = new THREE.DirectionalLight("#e0652a", 0.9);
    rim.position.set(-7, 3, -6);
    const fill = new THREE.HemisphereLight("#cfd6df", "#0b0d10", 0.35);
    this.scene.add(key, rim, fill);

    const brushed = brushedTexture();
    this.disposables.push(brushed);
    this.models = [buildMouldBase(brushed), buildInjectionMould(brushed), buildDieCastingDie(brushed), buildPrecisionPart(brushed)];
    this.holders = this.models.map((m) => {
      const h = new THREE.Group();
      h.add(m.group);
      this.scene.add(h);
      return h;
    });

    this.addFloor();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.toggleLoop();
    });
    this.io.observe(host);
    document.addEventListener("visibilitychange", this.onVisibility);

    host.addEventListener("pointerdown", this.onDown);
    window.addEventListener("pointermove", this.onMove, { passive: true });
    window.addEventListener("pointerup", this.onUp);
    host.addEventListener("pointerleave", this.onLeave);

    this.resize();
    this.toggleLoop();
  }

  /** Blueprint grid floor that fades into the fog, with a soft contact shadow. */
  private addFloor() {
    const floorY = -5.2;
    const grid = new THREE.GridHelper(44, 88, 0x3a424d, 0x1f252d);
    grid.position.y = floorY;
    const gm = grid.material as THREE.Material;
    gm.transparent = true;
    gm.opacity = 0.55;
    this.scene.add(grid);
    this.disposables.push(grid.geometry, gm);

    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, "rgba(0,0,0,0.75)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    const shadowMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
    const shadowGeo = new THREE.PlaneGeometry(9, 7.5);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.position.y = floorY + 0.01;
    this.scene.add(shadow);
    this.disposables.push(tex, shadowMat, shadowGeo);
  }

  setState(s: Partial<SceneState>) {
    Object.assign(this.state, s);
  }

  /** 0 → 1 on load: the base settles together and the camera pulls in. */
  setIntro(v: number) {
    this.intro = v;
  }

  /** Renders one frame now (used for the static, reduced-motion view). */
  renderOnce() {
    this.frame(0);
  }

  private toggleLoop() {
    const should = this.visible && !document.hidden;
    if (should && !this.running) {
      this.running = true;
      this.timer.update();
      this.renderer.setAnimationLoop((t) => {
        this.timer.update(t);
        this.frame(this.timer.getDelta());
      });
    } else if (!should && this.running) {
      this.running = false;
      this.renderer.setAnimationLoop(null);
    }
  }

  private resize() {
    const w = this.host.clientWidth || 1;
    const h = this.host.clientHeight || 1;
    this.width = w;
    this.height = h;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    // Breakpoints follow the CSS ones (viewport width, scrollbar included)
    const vw = window.innerWidth;
    // Desktop: shift the model to the right of the copy. Mobile: lift it above the copy.
    if (vw >= 1024) this.camera.setViewOffset(w, h, -w * (vw < 1280 ? 0.25 : 0.2), 0, w, h);
    else this.camera.setViewOffset(w, h, 0, h * 0.26, w, h);
    this.camera.updateProjectionMatrix();
    // Smaller screens pull the camera back, so push the fog back with it
    this.distScale = vw < 640 ? 1.85 : vw < 1024 ? 1.35 : vw < 1280 ? 1.2 : 1;
    const fog = this.scene.fog as THREE.Fog;
    fog.near = 18 * this.distScale;
    fog.far = 40 * this.distScale;
    if (!this.running) this.frame(0);
  }

  private frame(dt: number) {
    const s = this.state;
    const k = 1 - Math.pow(0.0009, dt || 0.016);
    this.yaw += (this.yawTarget - this.yaw) * k;
    if (!this.dragging) this.yawTarget *= 1 - k * 0.15; // drift back toward the scripted angle

    const introInv = 1 - this.intro;

    // Hand-over between products: the outgoing one rises away, the next rises in from below
    const opens = [s.open0, s.open1, s.open2, s.open3];
    const fxs = [s.fx0, s.fx1, s.fx2, s.fx3];
    this.models.forEach((m, i) => {
      const d = s.product - i;
      const holder = this.holders[i];
      holder.visible = Math.abs(d) < 0.999;
      if (!holder.visible) return;
      const e = smooth(Math.min(1, Math.abs(d)));
      holder.position.y = Math.sign(d) * e * 7;
      holder.scale.setScalar(1 - e * 0.35);
      holder.rotation.y = -d * 1.3;
      const open = i === 0 ? Math.min(1.2, opens[0] + introInv * 0.55) : opens[i];
      m.update({ open, fx: fxs[i] });
    });

    const active = Math.min(this.models.length - 1, Math.max(0, Math.round(s.product)));
    if (active !== this.active) {
      this.models[this.active].highlight(null);
      this.active = active;
      this.pointerDirty = true;
    }
    const model = this.models[active];

    const dist = this.distScale * (s.dist + introInv * 7);
    const az = s.az + this.yaw + introInv * 0.9;
    const el = s.el;
    const target = this.tmp.set(0, s.ty, 0);
    this.camera.position.set(
      target.x + dist * Math.cos(el) * Math.sin(az),
      target.y + dist * Math.sin(el),
      target.z + dist * Math.cos(el) * Math.cos(az),
    );
    this.camera.lookAt(target);
    this.camera.updateMatrixWorld();

    if (this.pointerDirty && !this.dragging) {
      this.pointerDirty = false;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hit = this.raycaster.intersectObjects(model.pickables, false)[0];
      const part = hit ? (hit.object.userData.part as string) : null;
      model.highlight(part);
      this.opts.onHover?.(hit ? (hit.object.userData.label as string) : null);
      this.host.style.cursor = this.dragging ? "grabbing" : hit ? "grab" : "";
    }

    this.renderer.render(this.scene, this.camera);

    if (this.opts.onFrame) {
      const out: LabelFrame[] = [];
      const v = new THREE.Vector3();
      for (const a of model.anchors) {
        const obj = model.partObject(a.part);
        v.copy(a.local);
        obj.localToWorld(v);
        v.project(this.camera);
        out.push({
          id: a.id,
          label: a.label,
          x: (v.x * 0.5 + 0.5) * this.width,
          y: (-v.y * 0.5 + 0.5) * this.height,
          visible: v.z < 1,
        });
      }
      // Labels fade out while products hand over
      const settled = 1 - Math.min(1, Math.abs(s.product - active) * 4);
      this.opts.onFrame(out, s.labels * this.intro * settled);
    }
  }

  private onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    this.dragging = true;
    this.lastX = e.clientX;
    this.host.style.cursor = "grabbing";
  };

  private onMove = (e: PointerEvent) => {
    if (this.dragging) {
      this.yawTarget += (e.clientX - this.lastX) * 0.006;
      this.lastX = e.clientX;
      return;
    }
    if (e.pointerType !== "mouse") return;
    const r = this.host.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.pointerDirty = true;
  };

  private onUp = () => {
    if (!this.dragging) return;
    this.dragging = false;
    this.host.style.cursor = "";
  };

  private onVisibility = () => this.toggleLoop();

  private onLeave = () => {
    this.pointer.set(9, 9);
    this.pointerDirty = true;
  };

  dispose() {
    this.renderer.setAnimationLoop(null);
    this.io.disconnect();
    this.ro.disconnect();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.host.removeEventListener("pointerdown", this.onDown);
    window.removeEventListener("pointermove", this.onMove);
    window.removeEventListener("pointerup", this.onUp);
    this.host.removeEventListener("pointerleave", this.onLeave);
    this.models.forEach((m) => m.dispose());
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
