import { Coordinates, PathNode } from '../../types';

export class PathService {
  static getPointOnCurve(t: number, points: PathNode[]): Coordinates {
    //TODO: make path as a variable
    if (t <= 0) return points[0].coordinates;
    if (t >= 1) return points[points.length - 1].coordinates;

    const segmentCount = points.length - 1;
    const segment = Math.floor(t * segmentCount);
    const segmentT = (t * segmentCount) % 1;

    const p0 = points[Math.max(0, segment - 1)].coordinates;
    const p1 = points[segment].coordinates;
    const p2 = points[Math.min(points.length - 1, segment + 1)].coordinates;
    const p3 = points[Math.min(points.length - 1, segment + 2)].coordinates;

    return this.catmullRom(p0, p1, p2, p3, segmentT);
  }

  static getDistanceFromStart(progress: number, points: PathNode[]): number {
    if (progress <= 0) return 0;

    const totalLength = this.calculateTotalLength(points);
    return progress * totalLength;
  }

  static getTotalPathLength(points: PathNode[]): number {
    return this.calculateTotalLength(points);
  }

  private static calculateTotalLength(points: PathNode[]): number {
    let length = 0;
    let prevPoint = this.getPointOnCurve(0, points);

    // Calculate length using 100 segments
    for (let i = 1; i <= 100; i++) {
      const t = i / 100;
      const currentPoint = this.getPointOnCurve(t, points);
      length += this.getDistance(prevPoint, currentPoint);
      prevPoint = currentPoint;
    }

    return length;
  }

  public static getDistance(p1: Coordinates, p2: Coordinates): number {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  private static catmullRom(
    p0: Coordinates,
    p1: Coordinates,
    p2: Coordinates,
    p3: Coordinates,
    t: number
  ): Coordinates {
    const t2 = t * t;
    const t3 = t2 * t;

    return {
      x:
        0.5 *
        (2 * p1.x +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
      y:
        0.5 *
        (2 * p1.y +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
    };
  }
}
