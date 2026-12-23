export type SpaceType =
  | "classroom"
  | "office"
  | "library"
  | "laboratory"
  | "restroom"
  | "hallway";

export type Position = {
  x: number;
  y: number;
  z: number;
};

export type Size = {
  width: number;
  height: number;
  depth: number;
};

export type Space = {
  id: string;
  name: string;
  type: SpaceType;
  position: Position;
  size: Size;
  color: string;
  description: string;
  capacity: number;
};

export type Floor = {
  id: string;
  name: string;
  level: number;
  elevation: number;
  spaces: Space[];
};

export type SchoolBuilding = {
  id: string;
  name: string;
  description: string;
  floors: Floor[];
};
