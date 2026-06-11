import { Coordinates } from '../../types';

export class Collider {
  private coordinates!: Coordinates;
  private radius!: number;

  constructor(coordinates: Coordinates, radius: number) {
    this.coordinates = coordinates;
    this.radius = radius;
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
