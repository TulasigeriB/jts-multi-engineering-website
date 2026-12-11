import { useEffect, useRef, useState } from "react";
import { Move3d, Play } from "lucide-react";
import type { LabelFrame, ProductScene, SceneState } from "../../three/ProductScene";
import type { Product } from "../../data/capabilities";

const LABEL_SLOTS = 6;

/** Camera pose and the "process step" wording for each product's model. */
const viewerSetup: Record<string, { pose: Pick<SceneState, "az" | "el" | "dist" | "ty">; openLabel: string; fxLabel: string }> = {
  "mould-bases": { pose: { az: 0.95, el: 0.22, dist: 21, ty: 0.2 }, openLabel: "Exploded view", fxLabel: "Probing, grinding pass, guide bores" },
  "injection-moulds": { pose: { az: 0.4, el: 0.3, dist: 21.5, ty: 0 }, openLabel: "Open the mould", fxLabel: "Eject the moulded parts" },
  "die-casting-dies": { pose: { az: -0.55, el: 0.42, dist: 21.5, ty: 0.3 }, openLabel: "Open the die and slides", fxLabel: "Cooling channels, eject the casting" },
  "precision-parts": { pose: { az: 0.35, el: 0.5, dist: 15.5, ty: 0.2 }, openLabel: "Lift and turn the part", fxLabel: "Turn-mill tool path, bore probing" },
};

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Interactive 3D model of one product line. Loaded only when opened. */
export function ProductViewer({ product, index }: { product: Product; index: number }) {
  const setup = viewerSetup[product.id];
  const host = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ProductScene | null>(null);
  const labelEls = useRef<(HTMLDivElement | null)[]>([]);
  const anim = useRef<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [open, setOpen] = useState(0);
  const [fx, setFx] = useState(0);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    let disposed = false;
    let scene: ProductScene | null = null;
    (async () => {
      try {
        if (!webglAvailable()) throw new Error("no webgl");
        const mod = await import("../../three/ProductScene");
        if (disposed || !host.current) return;
        scene = new mod.ProductScene(host.current, {
          onFrame: (labels: LabelFrame[], opacity: number) => {
            for (let i = 0; i < LABEL_SLOTS; i++) {
              const el = labelEls.current[i];
              const l = labels[i];
              if (!el) continue;
              if (!l) {
                el.style.opacity = "0";
                continue;
              }
              const text = el.lastElementChild as HTMLElement;
              if (text.textContent !== l.label) text.textContent = l.label;
              el.style.transform = `translate3d(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px, 0)`;
              el.style.opacity = l.visible ? String(opacity) : "0";
            }
          },
          onHover: setHover,
        });
        scene.setState({ product: index, ...setup.pose, labels: 1 });
        sceneRef.current = scene;
        setStatus("ready");
        playDemo();
      } catch {
        if (!disposed) setStatus("fallback");
      }
    })();
    return () => {
      disposed = true;
      stopDemo();
      sceneRef.current = null;
      scene?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    sceneRef.current?.setState({ [`open${index}`]: open, [`fx${index}`]: fx } as Partial<SceneState>);
  }, [open, fx, index]);

  function stopDemo() {
    if (anim.current !== null) cancelAnimationFrame(anim.current);
    anim.current = null;
  }

  /** Opens the model, then plays its process step. Skipped with reduced motion. */
  function playDemo() {
    stopDemo();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(1);
      setFx(1);
      return;
    }
    setOpen(0);
    setFx(0);
    const t0 = performance.now();
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    const step = (now: number) => {
      const t = (now - t0) / 1000;
      setOpen(ease(Math.min(1, t / 1.4)));
      setFx(Math.min(1, Math.max(0, (t - 1.6) / 2.6)));
      anim.current = t < 4.3 ? requestAnimationFrame(step) : null;
    };
    anim.current = requestAnimationFrame(step);
  }

  return (
    <div className="grid lg:grid-cols-[1fr_320px]">
      <div className="relative aspect-[4/3] bg-navy sm:aspect-[16/10] lg:aspect-auto lg:min-h-[560px]">
        <div ref={host} role="img" aria-label={`Illustrative 3D model: ${product.title}`} className="absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
          {Array.from({ length: LABEL_SLOTS }, (_, i) => (
            <div
              key={i}
              ref={(el) => {
                labelEls.current[i] = el;
              }}
              className="absolute left-0 top-0 flex items-center gap-2 opacity-0 will-change-transform"
            >
              <span className="h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#f97316]" />
              <span className="h-px w-8 bg-white/40" />
              <span className="whitespace-nowrap rounded-[3px] bg-navy/80 px-2 py-0.5 text-[11px] font-medium text-white" />
            </div>
          ))}
        </div>
        {status !== "ready" && (
          <p className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-white/70">
            {status === "loading" ? "Loading 3D model…" : "3D view needs WebGL, which this browser has turned off. The photos show the real product."}
          </p>
        )}
        <p className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-[3px] bg-navy/70 px-2.5 py-1 text-xs text-white/80">
          <Move3d size={14} aria-hidden /> {hover ?? "Drag to rotate"}
        </p>
      </div>

      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div>
          <p className="kicker">3D model</p>
          <h3 className="mt-2 pr-10 text-2xl font-bold">{product.title}</h3>
          <p className="mt-2 text-sm text-muted">Illustrative model to explain construction. Not to scale and not a specific customer job.</p>
        </div>
        <label className="block text-sm font-medium text-ink">
          {setup.openLabel}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={open}
            disabled={status !== "ready"}
            onChange={(e) => {
              stopDemo();
              setOpen(Number(e.target.value));
            }}
            className="mt-2 block w-full accent-brand"
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          {setup.fxLabel}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={fx}
            disabled={status !== "ready"}
            onChange={(e) => {
              stopDemo();
              setFx(Number(e.target.value));
            }}
            className="mt-2 block w-full accent-brand"
          />
        </label>
        <button type="button" onClick={playDemo} disabled={status !== "ready"} className="btn btn-secondary self-start disabled:opacity-50">
          <Play size={16} aria-hidden /> Play again
        </button>
        <dl className="mt-auto divide-y divide-line border-y border-line text-sm">
          {product.details.slice(0, 3).map((d) => (
            <div key={d.label} className="grid grid-cols-[90px_1fr] gap-3 py-2.5">
              <dt className="text-muted">{d.label}</dt>
              <dd className="text-ink">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
