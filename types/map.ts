export type Position = {
  x: number;
  y: number;
};

export type Size = {
  width: number;
  height: number;
};

export type Rect = {
  position: Position;
  size: Size;
};

export type MapHighlight = {
  id: string;
  label: string;
  position: Position;
  size: Size;
};
