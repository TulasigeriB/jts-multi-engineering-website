// Scroll story told by the 3D hero: one chapter per product line.
// All copy is taken from `products` (company profile slides 9–12); only the camera poses live here.
import { products } from "./capabilities";
import type { SceneState } from "../three/ProductScene";

export interface HeroChapter {
  id: string;
  index: string;
  title: string;
  text: string;
  chips: string[];
  /** Which model on the stage (0..3). */
  product: number;
  /** Camera pose this chapter settles into. */
  pose: Pick<SceneState, "az" | "el" | "dist" | "ty">;
}

const poses: Record<string, HeroChapter["pose"]> = {
  "mould-bases": { az: 0.95, el: 0.22, dist: 21, ty: 0.2 },
  "injection-moulds": { az: 0.4, el: 0.3, dist: 21.5, ty: 0 },
  "die-casting-dies": { az: -0.55, el: 0.42, dist: 21.5, ty: 0.3 },
  "precision-parts": { az: 0.35, el: 0.5, dist: 15.5, ty: 0.2 },
};

export const heroChapters: HeroChapter[] = products.map((p, i) => ({
  id: p.id,
  index: p.index,
  title: p.title,
  text: p.summary,
  chips: [`${p.capacity.value} ${p.capacity.unit}`, p.details[0].value, ...(p.upcoming ? [`Coming: ${p.upcoming}`] : [])],
  product: i,
  pose: poses[p.id],
}));
