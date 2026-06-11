import React, { useMemo } from 'react';
import { Colors, Coordinates } from '../../types';
import { BallInterface } from '../Ball';

export interface CannonballInterface {
  angle: number;
  id: string;
  color: Colors;
  position: Coordinates;
  destroy: () => void;
  Cmp: React.ComponentType<BallInterface>;
}

export type CannonballLogicInterface = Omit<CannonballInterface, 'Cmp'>;

const Cannonball = ({ color, position, Cmp }: CannonballInterface) => {
  const props = useMemo(() => ({ x: position.x, y: position.y, color }), [position, color]);
  return <Cmp {...props} />;
};

export default Cannonball;
