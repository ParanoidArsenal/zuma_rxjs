import { NodeType } from '../../components/Path';
import { Coordinates } from '../../types';

export class MovementCalcService {
  static calcDistance(coord1: Coordinates, coord2: Coordinates): number {
    const dx = coord1.x - coord2.x;
    const dy = coord2.y - coord1.y;
    const distance = Math.ceil(Math.sqrt(dx * dx + dy * dy));
    return distance;
  }

  static calcAngle(coord1: Coordinates, coord2: Coordinates) {
    const dx = coord1.x - coord2.x;
    const dy = coord2.y - coord1.y;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);
    return angle;
  }
}
