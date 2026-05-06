import type { Position, Rect } from "@/types/map";

export type RoomKey =
  | "bedroomA"
  | "bedroomB"
  | "bedroomC"
  | "bedroomD"
  | "living"
  | "kitchen"
  | "bathA"
  | "bathB"
  | "hallway"
  | "storage"
  | "balconyA"
  | "balconyB"
  | "balconyC";

export type FloorMaterial = "wood" | "tile" | "balcony";

export type RoomLayout = Rect & {
  id: RoomKey;
  label: string;
  area?: string;
  tone?: "soft" | "warm" | "deep";
  floorMaterial?: FloorMaterial;
  /**
   * Optional polygon points [x, y] for non-rectangular rooms.
   * If provided, this overrides the rect shape for floor rendering.
   */
  polygon?: [number, number][];
};

export type FurnitureType =
  | "sofa"
  | "sofaL"
  | "coffeeTable"
  | "tvConsole"
  | "bed"
  | "diningTable"
  | "teaTable"
  | "desk"
  | "cabinet"
  | "wardrobe"
  | "chair"
  | "plant"
  | "washer"
  | "bathtub"
  | "toilet"
  | "sink"
  | "rug"
  | "kitchenCounter"
  | "fridge";

export type FurnitureLayout = Rect & {
  id: string;
  type: FurnitureType;
  roomId: RoomKey;
  rotation?: number;
  tone?: "light" | "wood" | "accent" | "dark" | "white";
};

export type SceneAnchor = {
  id: string;
  position: Position;
};
