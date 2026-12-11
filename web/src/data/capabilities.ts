// Products and capabilities. Source: company profile PDF, slides 9, 10 and 12.
import { images, type ImageAsset } from "../assets/images";

export interface Product {
  id: string;
  index: string;
  title: string;
  capacity: { value: string; unit: string };
  summary: string;
  details: { label: string; value: string }[];
  images: ImageAsset[];
  upcoming?: string;
}

export const products: Product[] = [
  {
    id: "mould-bases",
    index: "01",
    title: "Mould bases",
    capacity: { value: "Up to 20", unit: "mould bases / month" },
    summary:
      "Standard and custom mould bases to customer drawings. Plates are milled on VMCs, ground flat and parallel, and guide bores are jig-bored for accurate alignment.",
    details: [
      { label: "Types", value: "2-plate, 3-plate and hot-runner-ready bases" },
      { label: "Operations", value: "VMC milling, surface grinding (1,000 mm), jig boring" },
      { label: "Materials", value: "Per customer specification, e.g. C45, P20" },
      { label: "Supply", value: "Loose plates, or assembled with pillars & bushes" },
    ],
    images: [images.mouldBase1, images.mouldBase2],
  },
  {
    id: "injection-moulds",
    index: "02",
    title: "Plastic injection moulds",
    capacity: { value: "3–4", unit: "moulds / month" },
    summary:
      "Precision plastic injection moulds from design input to T1 trial. Cores, cavities and inserts are machined, fitted and inspected in-house.",
    details: [
      { label: "Types", value: "Single & multi-cavity, side-core and lifter moulds" },
      { label: "Process", value: "DFM review → machining → fitting → T1 trial" },
      { label: "Sectors", value: "Automotive, medical, packaging, consumer goods" },
      { label: "Support", value: "Maintenance, modifications and spare inserts" },
    ],
    images: [images.injectionMould2, images.injectionMould1],
  },
  {
    id: "die-casting-dies",
    index: "03",
    title: "Die-casting dies",
    capacity: { value: "3–4", unit: "dies / month" },
    summary:
      "Pressure die-casting dies for aluminium and zinc parts. Inserts, cores, slides and cooling are built for long die life and stable casting quality.",
    details: [
      { label: "Scope", value: "Die inserts, core pins, slides, ejection & cooling" },
      { label: "Steel", value: "Hot-work die steels (e.g. H13) as specified" },
      { label: "Trials", value: "Die trials, corrections and spare inserts" },
    ],
    images: [images.dieCastingDie1, images.dieCastingDiePair],
    upcoming: "In-house aluminium die casting",
  },
  {
    id: "precision-parts",
    index: "04",
    title: "Precision machined parts",
    capacity: { value: "2–3", unit: "batch lots / month" },
    summary:
      "Small-batch precision components, jigs and fixtures, milled, turned, bored and ground to drawing, with stage-wise inspection.",
    details: [
      { label: "Parts", value: "Machine-tool parts, fixtures, plates, sub-assemblies" },
      { label: "Machines", value: "3 VMCs, CNC turning, jig boring, grinding" },
      { label: "Accuracy", value: "Renishaw tool probing on two VMCs" },
    ],
    images: [images.machinedPlateAssembly],
    upcoming: "Turn-Mill: turned and milled in one setup",
  },
];

export const supportAreas = [
  {
    title: "Precision engineering goods",
    text: "For automotive, medical devices, plastics & packaging, machine tools, motor industries and aerospace / defence.",
  },
  { title: "Tooling, jigs & fixtures", text: "Assembly fixtures, mould bases and die-casting dies." },
  { title: "Rapid development trials", text: "DFM feedback and iterative qualification runs." },
  { title: "Small sub-assemblies", text: "Machining, functional checks and integration support." },
];

export const rfqInputs = [
  "2D/3D CAD with revision",
  "Material & heat-treat specification",
  "Critical GD&T tolerances",
  "Target delivery & lot size",
];
