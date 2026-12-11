// All imagery comes from the JTS company profile (PDF). Sizes are the native pixel sizes of the originals;
// photos with upscaled variants report the size of their largest variant (same aspect ratio).
// kind "shop" = photographed at JTS. kind "manufacturer" = machine maker's catalogue image of the installed model.
import facilityBuilding from "./images/facility-building.webp";
import ownerPortrait from "./images/owner-portrait.webp";
import aweaBm1020 from "./images/awea-bm1020.webp";
import bfwVayu from "./images/bfw-vayu-bmv51.webp";
import aceJobber from "./images/ace-super-jobber-500lm.webp";
import eumachVmc from "./images/eumach-vmc.webp";
import manfordMilling from "./images/manford-milling.webp";
import fintekMilling from "./images/fintek-milling.webp";
import surfaceGrinder from "./images/surface-grinder.webp";
import oerlikonJigBorer from "./images/oerlikon-jig-borer.webp";
import rabomaRadialDrill from "./images/raboma-radial-drill.webp";
import handlingBay from "./images/handling-bay.webp";
import mouldBase1 from "./images/mould-base-1.webp";
import mouldBase2 from "./images/mould-base-2.webp";
import injectionMould1 from "./images/injection-mould-1.webp";
import injectionMould2 from "./images/injection-mould-2.webp";
import dieCastingDie1 from "./images/die-casting-die-1.webp";
import dieCastingDiePair from "./images/die-casting-die-pair.webp";
import machinedPlateAssembly from "./images/machined-plate-assembly.webp";

export type ImageKind = "shop" | "manufacturer";

export interface ImageAsset {
  src: string;
  /** Responsive sizes of the AI-upscaled photo (scripts/make-image-variants.mjs), when available. */
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  kind: ImageKind;
}

// Upscaled variants: images/<name>-w<width>.webp
const variantFiles = import.meta.glob<string>("./images/*-w*.webp", { eager: true, query: "?url", import: "default" });
const variants: Record<string, { w: number; url: string }[]> = {};
for (const [path, url] of Object.entries(variantFiles)) {
  const m = /\/([^/]+)-w(\d+)\.webp$/.exec(path);
  if (m) (variants[m[1]] ??= []).push({ w: Number(m[2]), url });
}

// Original file name, with or without the build hash ("mould-base-1.webp" or "mould-base-1-AbC12_xy.webp").
const nameOf = (src: string) => {
  const file = src.split("/").pop() ?? "";
  return Object.keys(variants)
    .filter((k) => file === `${k}.webp` || (file.startsWith(`${k}-`) && file.length === k.length + 14))
    .sort((x, y) => y.length - x.length)[0] ?? "";
};

const img = (src: string, width: number, height: number, alt: string, kind: ImageKind = "shop"): ImageAsset => {
  const list = (variants[nameOf(src)] ?? []).sort((x, y) => x.w - y.w);
  if (!list.length) return { src, width, height, alt, kind };
  const largest = list[list.length - 1];
  const fallback = list.find((v) => v.w >= 960) ?? largest;
  return {
    src: fallback.url,
    srcSet: list.map((v) => `${v.url} ${v.w}w`).join(", "),
    width: largest.w,
    height: Math.round((largest.w * height) / width),
    alt,
    kind,
  };
};

export const images = {
  facilityBuilding: img(facilityBuilding, 502, 356, "JTS Multi Engineering Solutions works building at Rajajinagar Industrial Town, Bengaluru"),
  ownerPortrait: img(ownerPortrait, 259, 287, "Portrait of Mr. Shivarajkumar Kammar, Owner and Managing Head"),
  aweaBm1020: img(aweaBm1020, 237, 202, "AWEA BM1020 vertical machining centre", "manufacturer"),
  bfwVayu: img(bfwVayu, 247, 202, "BFW Vayu BMV 51 TC24 vertical machining centre", "manufacturer"),
  aceJobber: img(aceJobber, 247, 249, "Ace Super Jobber 500 LM CNC turning centre", "manufacturer"),
  eumachVmc: img(eumachVmc, 284, 237, "EUMACH CNC vertical machining centre", "manufacturer"),
  manfordMilling: img(manfordMilling, 238, 307, "Manford vertical turret milling machine with digital readout"),
  fintekMilling: img(fintekMilling, 278, 310, "Fintek milling machine with digital readout"),
  surfaceGrinder: img(surfaceGrinder, 369, 307, "Surface grinder in the JTS tool bay"),
  oerlikonJigBorer: img(oerlikonJigBorer, 349, 327, "Oerlikon jig boring machine"),
  rabomaRadialDrill: img(rabomaRadialDrill, 304, 379, "Raboma radial drilling machine"),
  handlingBay: img(handlingBay, 378, 289, "Handling bay with jib crane and hydraulic stacker"),
  mouldBase1: img(mouldBase1, 398, 332, "Assembled mould base with locating ring"),
  mouldBase2: img(mouldBase2, 398, 332, "Ground mould base plates with guide bores"),
  injectionMould1: img(injectionMould1, 398, 332, "Injection mould core plate with inserts and guide pillars"),
  injectionMould2: img(injectionMould2, 398, 332, "Injection mould with side actions and springs"),
  dieCastingDie1: img(dieCastingDie1, 398, 332, "Die-casting die halves with machined cavities"),
  dieCastingDiePair: img(dieCastingDiePair, 836, 332, "Pair of die-casting dies with insulated back plates and sprue bushes"),
  machinedPlateAssembly: img(machinedPlateAssembly, 398, 332, "Precision machined plate assembly"),
} satisfies Record<string, ImageAsset>;
