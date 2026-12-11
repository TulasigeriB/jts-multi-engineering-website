import type * as THREE from "three";

/** A point on a part where a floating label is pinned (in the part's local space). */
export interface Anchor {
  id: string;
  label: string;
  part: string;
  local: THREE.Vector3;
}

/** Per-product animation inputs, both 0..1. */
export interface ModelParams {
  /** The product's opening motion: explode, part the halves, spin the part. */
  open: number;
  /** The product's signature step: probing, ejection, cooling, tool path. */
  fx: number;
}

/** One procedural product model. Proportions are illustrative; no dimensions are claimed. */
export interface ProductModel {
  id: string;
  group: THREE.Group;
  anchors: Anchor[];
  partObject: (id: string) => THREE.Object3D;
  /** Pickable meshes, each tagged with userData.part and userData.label */
  pickables: THREE.Mesh[];
  update: (p: ModelParams) => void;
  highlight: (part: string | null) => void;
  dispose: () => void;
}
