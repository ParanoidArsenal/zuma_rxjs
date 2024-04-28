import { Coordinates } from '../../types';

// export abstract class GeometricalFigure {
//   public checkIfTheCordinatesAreInside(center: Coordinates, coordsToCheck: Coordinates) {}
// }

// export class Circle extends GeometricalFigure {
//   radius!: number;
//   constructor(radius: number) {
//     super();
//     this.radius = radius;
//   }

//   checkIfTheCordinatesAreInside(center: Coordinates, coordsToCheck: Coordinates) {
//     let distance = Math.sqrt((center.x - coordsToCheck.x) ** 2 + (center.y - coordsToCheck.y) ** 2);
//     distance = Math.ceil(distance);
//     return distance <= this.radius;
//   }
// }

// export class Square extends GeometricalFigure {
//   width!: number;
//   height!: number;

//   constructor(width: number, height: number) {
//     super();
//     this.width = width;
//     this.height = height;
//   }

//   checkIfTheCordinatesAreInside(center: Coordinates, coordsToCheck: Coordinates) {
//     return (
//       Math.abs(center.x - coordsToCheck.x) <= this.width / 2 && Math.abs(center.y - coordsToCheck.y) <= this.height / 2
//     );
//   }
// }

export class Collider {
  private coordinates!: Coordinates;
  // figure!: GeometricalFigure;
  private radius!: number;

  // constructor(coordinates: Coordinates, figure: GeometricalFigure) {
  constructor(coordinates: Coordinates, radius: number) {
    this.coordinates = coordinates;
    this.radius = radius;
    // this.figure = figure;
  }

  public setCoordinates(coordinates: Coordinates) {
    this.coordinates = coordinates;
  }

  public getCoordinates() {
    return this.coordinates;
  }

  public getRadius() {
    return this.radius;
  }

  public checkCollision(secondCollider: Collider) {
    const { x: x1, y: y1 } = this.coordinates;
    const { x: x2, y: y2 } = secondCollider.getCoordinates();
    let distance = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
    distance = Math.ceil(distance);
  }
}
