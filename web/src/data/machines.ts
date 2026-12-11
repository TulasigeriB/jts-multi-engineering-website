// Machine inventory. Source: company profile PDF, slides 4, 5, 6 and 11.
import { images, type ImageAsset } from "../assets/images";

export type CategoryId = "cnc" | "toolroom" | "drilling" | "handling";

export interface MachineCategory {
  id: CategoryId;
  label: string;
  summary: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Machine {
  id: string;
  code: string;
  category: CategoryId;
  name: string;
  type: string;
  description: string;
  specs: Spec[];
  applications: string[];
  image: ImageAsset;
}

export const categories: MachineCategory[] = [
  { id: "cnc", label: "CNC machining", summary: "Three vertical machining centres and one CNC turning centre." },
  { id: "toolroom", label: "Tool room", summary: "DRO milling and surface grinding for secondary and tool-room work." },
  { id: "drilling", label: "Jig boring & drilling", summary: "Boring and multi-hole drilling for large plates and mould bases." },
  { id: "handling", label: "Handling", summary: "Safe movement of heavy blocks on the shop floor." },
];

export const machines: Machine[] = [
  {
    id: "awea-bm1020",
    code: "CNC 01 · VMC",
    category: "cnc",
    name: "AWEA BM1020",
    type: "CNC vertical machining centre",
    description: "High-speed vertical milling.",
    specs: [
      { label: "Capacity", value: "1030 × 600 × 600 mm" },
      { label: "Tool probing", value: "Renishaw" },
    ],
    applications: ["Mould base plates", "Precision machined parts"],
    image: images.aweaBm1020,
  },
  {
    id: "bfw-vayu",
    code: "CNC 02 · VMC",
    category: "cnc",
    name: "BFW Vayu BMV 51 TC24",
    type: "CNC vertical machining centre",
    description: "Precision VMC with a 24-tool automatic tool changer.",
    specs: [
      { label: "Capacity", value: "800 × 500 × 500 mm" },
      { label: "Tool changer", value: "24-tool ATC" },
      { label: "Tool probing", value: "Renishaw" },
    ],
    applications: ["Mould base plates", "Precision machined parts"],
    image: images.bfwVayu,
  },
  {
    id: "ace-jobber",
    code: "CNC 03 · Turning",
    category: "cnc",
    name: "Ace Super Jobber 500 LM",
    type: "CNC turning centre",
    description: "High-speed horizontal turning.",
    specs: [{ label: "Spindle speed", value: "Up to 3,500 rpm" }],
    applications: ["Turned precision components"],
    image: images.aceJobber,
  },
  {
    id: "eumach-vmc",
    code: "CNC 04 · VMC",
    category: "cnc",
    name: "EUMACH CNC VMC",
    type: "CNC vertical machining centre",
    description: "Heavy-duty prismatic machining.",
    specs: [{ label: "Capacity", value: "800 × 500 × 500 mm" }],
    applications: ["Mould base plates", "Precision machined parts"],
    image: images.eumachVmc,
  },
  {
    id: "manford",
    code: "TR 01 · Milling",
    category: "toolroom",
    name: "Manford milling + DRO",
    type: "Vertical turret milling",
    description: "Precision vertical turret milling with digital readout.",
    specs: [{ label: "Readout", value: "DRO" }],
    applications: ["Secondary and tool-room work"],
    image: images.manfordMilling,
  },
  {
    id: "fintek",
    code: "TR 02 · Milling",
    category: "toolroom",
    name: "Fintek milling + DRO",
    type: "Heavy-table milling",
    description: "Heavy-table secondary milling operations.",
    specs: [{ label: "Readout", value: "DRO" }],
    applications: ["Secondary and tool-room work"],
    image: images.fintekMilling,
  },
  {
    id: "surface-grinding",
    code: "TR 03 · Grinding",
    category: "toolroom",
    name: "Surface grinding & tool bay",
    type: "Surface grinders",
    description: "Plates ground flat and parallel.",
    specs: [
      { label: "Quantity", value: "3" },
      { label: "Capacity", value: "Up to 1,000 mm" },
    ],
    applications: ["Mould base plates", "Precision machined parts"],
    image: images.surfaceGrinder,
  },
  {
    id: "oerlikon",
    code: "JB 01 · Boring",
    category: "drilling",
    name: "Oerlikon jig boring",
    type: "Jig borer",
    description: "High-rigidity precision drilling and boring for large plates.",
    specs: [{ label: "Work range", value: "Large plates & mould bases" }],
    applications: ["Guide bores jig-bored for accurate alignment"],
    image: images.oerlikonJigBorer,
  },
  {
    id: "raboma",
    code: "JB 02 · Drilling",
    category: "drilling",
    name: "Raboma radial drill",
    type: "Radial drilling machine",
    description: "Heavy-duty multi-hole drilling.",
    specs: [{ label: "Work range", value: "Large plates & mould bases" }],
    applications: ["Mould bases", "Fixtures"],
    image: images.rabomaRadialDrill,
  },
  {
    id: "handling",
    code: "HD 01 · Handling",
    category: "handling",
    name: "Safe part handling",
    type: "Material handling",
    description: "Hydraulic mobile crane and magnetic lifter for heavy blocks.",
    specs: [{ label: "Equipment", value: "Hydraulic mobile crane, magnetic lifter" }],
    applications: ["Heavy blocks and plates"],
    image: images.handlingBay,
  },
];

export const probingNote =
  "AWEA BM1020 and BFW Vayu BMV 51 TC24 carry Renishaw tool probes for automated tool measurement, offset calibration and real-time breakage detection.";
