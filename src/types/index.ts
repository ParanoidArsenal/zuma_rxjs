export type Coordinates = {
  x: number;
  y: number;
};

export enum Colors {
  red = 'crimson',
  blue = 'skyblue',
  yellow = 'sandybrown',
  aqua = 'darkcyan',
}

export interface PathNode {
  coordinates: Coordinates;
}
