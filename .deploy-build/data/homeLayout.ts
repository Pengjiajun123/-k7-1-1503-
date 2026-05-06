import type { FurnitureLayout, RoomLayout, SceneAnchor } from "@/types/scene";

export const homeSceneBounds = {
  width: 100,
  height: 88
};

export const homeRooms: RoomLayout[] = [
  {
    id: "bedroomC",
    label: "卧室C",
    position: { x: 0, y: 0 },
    size: { width: 24, height: 20 },
    area: "10.9m²",
    floorMaterial: "wood",
    tone: "soft"
  },
  {
    id: "kitchen",
    label: "厨房",
    position: { x: 24, y: 0 },
    size: { width: 24, height: 18 },
    area: "6.1m²",
    floorMaterial: "tile",
    tone: "warm"
  },
  {
    id: "bathB",
    label: "卫生间B",
    position: { x: 72, y: 0 },
    size: { width: 14, height: 18 },
    area: "5.3m²",
    floorMaterial: "tile",
    tone: "deep"
  },
  {
    id: "bedroomD",
    label: "卧室D",
    position: { x: 86, y: 0 },
    size: { width: 14, height: 20 },
    area: "7.1m²",
    floorMaterial: "wood",
    tone: "soft"
  },
  {
    id: "bathA",
    label: "卫生间A",
    position: { x: 0, y: 20 },
    size: { width: 24, height: 22 },
    area: "7.6m²",
    floorMaterial: "tile",
    tone: "deep"
  },
  {
    id: "living",
    label: "客厅",
    position: { x: 24, y: 18 },
    size: { width: 50, height: 46 },
    area: "33.8m²",
    floorMaterial: "wood",
    tone: "soft"
  },
  {
    id: "hallway",
    label: "过道",
    position: { x: 74, y: 18 },
    size: { width: 12, height: 44 },
    area: "5.2m²",
    floorMaterial: "tile",
    tone: "soft"
  },
  {
    id: "storage",
    label: "储",
    position: { x: 0, y: 42 },
    size: { width: 10, height: 12 },
    area: "1.0m²",
    floorMaterial: "tile",
    tone: "deep"
  },
  {
    id: "bedroomB",
    label: "卧室B",
    position: { x: 10, y: 42 },
    size: { width: 28, height: 32 },
    area: "14.8m²",
    floorMaterial: "wood",
    tone: "soft"
  },
  {
    id: "bedroomA",
    label: "卧室A",
    position: { x: 74, y: 62 },
    size: { width: 26, height: 26 },
    area: "11.6m²",
    floorMaterial: "wood",
    tone: "warm"
  },
  {
    id: "balconyB",
    label: "阳台B",
    position: { x: 34, y: 64 },
    size: { width: 28, height: 12 },
    area: "3.1m²",
    floorMaterial: "balcony",
    tone: "warm"
  },
  {
    id: "balconyA",
    label: "阳台A",
    position: { x: 86, y: 62 },
    size: { width: 14, height: 26 },
    area: "6.5m²",
    floorMaterial: "balcony",
    tone: "deep"
  },
  {
    id: "balconyC",
    label: "阳台C",
    position: { x: 0, y: 54 },
    size: { width: 20, height: 34 },
    area: "5.8m²",
    floorMaterial: "balcony",
    tone: "deep",
    polygon: [
      [0, 54],
      [10, 54],
      [10, 74],
      [20, 88],
      [0, 88]
    ]
  }
];

export const homeFurniture: FurnitureLayout[] = [
  // 客厅 - L型沙发
  {
    id: "sofa-main",
    type: "sofa",
    roomId: "living",
    position: { x: 56, y: 36 },
    size: { width: 4, height: 14 },
    rotation: 90,
    tone: "light"
  },
  {
    id: "sofa-chaise",
    type: "sofa",
    roomId: "living",
    position: { x: 46, y: 46 },
    size: { width: 10, height: 4 },
    rotation: 0,
    tone: "light"
  },
  // 客厅 - 茶几
  {
    id: "coffee-table",
    type: "coffeeTable",
    roomId: "living",
    position: { x: 48, y: 36 },
    size: { width: 6, height: 8 },
    tone: "wood"
  },
  // 客厅 - 电视柜
  {
    id: "tv-console",
    type: "tvConsole",
    roomId: "living",
    position: { x: 26, y: 36 },
    size: { width: 3, height: 14 },
    rotation: 90,
    tone: "dark"
  },
  // 客厅 - 地毯
  {
    id: "living-rug",
    type: "rug",
    roomId: "living",
    position: { x: 42, y: 34 },
    size: { width: 20, height: 16 },
    tone: "light"
  },
  // 客厅/餐厅 - 餐桌
  {
    id: "dining-table",
    type: "diningTable",
    roomId: "living",
    position: { x: 36, y: 22 },
    size: { width: 10, height: 16 },
    tone: "wood"
  },
  {
    id: "dining-chair-1",
    type: "chair",
    roomId: "living",
    position: { x: 34, y: 24 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  {
    id: "dining-chair-2",
    type: "chair",
    roomId: "living",
    position: { x: 34, y: 32 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  {
    id: "dining-chair-3",
    type: "chair",
    roomId: "living",
    position: { x: 48, y: 24 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  {
    id: "dining-chair-4",
    type: "chair",
    roomId: "living",
    position: { x: 48, y: 32 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  {
    id: "dining-chair-5",
    type: "chair",
    roomId: "living",
    position: { x: 38, y: 20 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  {
    id: "dining-chair-6",
    type: "chair",
    roomId: "living",
    position: { x: 44, y: 20 },
    size: { width: 2.5, height: 2.5 },
    tone: "light"
  },
  // 客厅 - 植物
  {
    id: "living-plant",
    type: "plant",
    roomId: "living",
    position: { x: 68, y: 22 },
    size: { width: 2.6, height: 2.6 },
    tone: "accent"
  },

  // 卧室A
  {
    id: "bed-master",
    type: "bed",
    roomId: "bedroomA",
    position: { x: 78, y: 68 },
    size: { width: 12, height: 14 },
    tone: "light"
  },
  {
    id: "bedside-master-left",
    type: "cabinet",
    roomId: "bedroomA",
    position: { x: 78, y: 64 },
    size: { width: 3, height: 3 },
    tone: "dark"
  },
  {
    id: "bedside-master-right",
    type: "cabinet",
    roomId: "bedroomA",
    position: { x: 87, y: 64 },
    size: { width: 3, height: 3 },
    tone: "dark"
  },
  {
    id: "wardrobe-master",
    type: "wardrobe",
    roomId: "bedroomA",
    position: { x: 94, y: 68 },
    size: { width: 4, height: 14 },
    rotation: 90,
    tone: "white"
  },

  // 卧室B
  {
    id: "bed-guest",
    type: "bed",
    roomId: "bedroomB",
    position: { x: 14, y: 48 },
    size: { width: 12, height: 14 },
    tone: "light"
  },
  {
    id: "wardrobe-b",
    type: "wardrobe",
    roomId: "bedroomB",
    position: { x: 10, y: 48 },
    size: { width: 3, height: 12 },
    rotation: 90,
    tone: "white"
  },
  {
    id: "study-desk-b",
    type: "desk",
    roomId: "bedroomB",
    position: { x: 30, y: 56 },
    size: { width: 4, height: 2.5 },
    tone: "wood"
  },
  {
    id: "study-chair-b",
    type: "chair",
    roomId: "bedroomB",
    position: { x: 30, y: 60 },
    size: { width: 2.6, height: 2.6 },
    tone: "dark"
  },

  // 卧室C
  {
    id: "bed-c",
    type: "bed",
    roomId: "bedroomC",
    position: { x: 4, y: 4 },
    size: { width: 12, height: 10 },
    tone: "light"
  },
  {
    id: "wardrobe-c",
    type: "wardrobe",
    roomId: "bedroomC",
    position: { x: 0, y: 4 },
    size: { width: 3, height: 10 },
    rotation: 90,
    tone: "white"
  },
  {
    id: "study-desk-c",
    type: "desk",
    roomId: "bedroomC",
    position: { x: 18, y: 4 },
    size: { width: 4, height: 2.5 },
    tone: "wood"
  },

  // 卧室D
  {
    id: "bed-d",
    type: "bed",
    roomId: "bedroomD",
    position: { x: 88, y: 4 },
    size: { width: 10, height: 10 },
    tone: "light"
  },
  {
    id: "wardrobe-d",
    type: "wardrobe",
    roomId: "bedroomD",
    position: { x: 97, y: 4 },
    size: { width: 3, height: 10 },
    rotation: 90,
    tone: "white"
  },
  {
    id: "study-desk-d",
    type: "desk",
    roomId: "bedroomD",
    position: { x: 88, y: 14 },
    size: { width: 4, height: 2.5 },
    tone: "wood"
  },

  // 卫生间A
  {
    id: "bathtub-a",
    type: "bathtub",
    roomId: "bathA",
    position: { x: 2, y: 22 },
    size: { width: 8, height: 4 },
    tone: "white"
  },
  {
    id: "toilet-a",
    type: "toilet",
    roomId: "bathA",
    position: { x: 18, y: 24 },
    size: { width: 3, height: 3 },
    tone: "white"
  },
  {
    id: "sink-a",
    type: "sink",
    roomId: "bathA",
    position: { x: 18, y: 34 },
    size: { width: 4, height: 3 },
    tone: "white"
  },

  // 卫生间B
  {
    id: "toilet-b",
    type: "toilet",
    roomId: "bathB",
    position: { x: 74, y: 4 },
    size: { width: 3, height: 3 },
    tone: "white"
  },
  {
    id: "sink-b",
    type: "sink",
    roomId: "bathB",
    position: { x: 74, y: 12 },
    size: { width: 4, height: 3 },
    tone: "white"
  },
  {
    id: "shower-b",
    type: "bathtub",
    roomId: "bathB",
    position: { x: 82, y: 4 },
    size: { width: 4, height: 6 },
    tone: "white"
  },

  // 厨房
  {
    id: "kitchen-counter-bottom",
    type: "kitchenCounter",
    roomId: "kitchen",
    position: { x: 26, y: 2 },
    size: { width: 20, height: 3 },
    tone: "white"
  },
  {
    id: "kitchen-counter-left",
    type: "kitchenCounter",
    roomId: "kitchen",
    position: { x: 26, y: 2 },
    size: { width: 3, height: 12 },
    tone: "white"
  },
  {
    id: "fridge",
    type: "fridge",
    roomId: "kitchen",
    position: { x: 44, y: 2 },
    size: { width: 3, height: 3 },
    tone: "white"
  },

  // 阳台A
  {
    id: "washer-a",
    type: "washer",
    roomId: "balconyA",
    position: { x: 88, y: 70 },
    size: { width: 3.5, height: 3.5 },
    tone: "light"
  },
  {
    id: "plant-a",
    type: "plant",
    roomId: "balconyA",
    position: { x: 88, y: 80 },
    size: { width: 2.6, height: 2.6 },
    tone: "accent"
  },

  // 阳台B
  {
    id: "balcony-chair-1",
    type: "chair",
    roomId: "balconyB",
    position: { x: 38, y: 66 },
    size: { width: 3, height: 3 },
    tone: "light"
  },
  {
    id: "balcony-table",
    type: "teaTable",
    roomId: "balconyB",
    position: { x: 46, y: 66 },
    size: { width: 3.8, height: 3.8 },
    tone: "wood"
  },
  {
    id: "balcony-chair-2",
    type: "chair",
    roomId: "balconyB",
    position: { x: 54, y: 66 },
    size: { width: 3, height: 3 },
    tone: "light"
  },
  {
    id: "plant-b",
    type: "plant",
    roomId: "balconyB",
    position: { x: 42, y: 72 },
    size: { width: 2.6, height: 2.6 },
    tone: "accent"
  },

  // 阳台C
  {
    id: "plant-c",
    type: "plant",
    roomId: "balconyC",
    position: { x: 4, y: 70 },
    size: { width: 2.6, height: 2.6 },
    tone: "accent"
  },
  {
    id: "cabinet-c",
    type: "cabinet",
    roomId: "balconyC",
    position: { x: 12, y: 78 },
    size: { width: 4, height: 3 },
    tone: "dark"
  }
];

export const sceneAnchors: SceneAnchor[] = [
  { id: "entry", position: { x: 72, y: 33 } },
  { id: "sofa", position: { x: 52, y: 42 } },
  { id: "bed", position: { x: 84, y: 75 } }
];
