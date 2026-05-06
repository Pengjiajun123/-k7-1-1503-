import type { Position } from "@/types/map";

export type PetNodeId = "entrance" | "sofa" | "bed";

export type PetNode = {
  id: PetNodeId;
  label: string;
  action: string;
  position: Position;
  assetPosition: Position;
  asset: string;
  text: string;
};

export type PetState = {
  activeNode: PetNodeId | null;
  visitedNodes: PetNodeId[];
};
