import React, { useState, useEffect, useMemo } from 'react';
import { interval, of, fromEvent, concat } from 'rxjs';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';
import { globalTick$ } from '../../services/GlobalTick';
import { Colors, Coordinates } from '../../types';
import { BallInterface } from '../Ball';
import styles from './styles.module.scss';

export const VELOCITY = 5;

export interface CannonballInterface {
  angle: number;
  destroy: (id: string) => void;
  id: string;
  // initPosition: Coordinates;
  color: Colors;
  position: Coordinates;
  Cmp: React.ComponentType<BallInterface>;
}

export type CannonballLogicInterface = Omit<CannonballInterface, 'Cmp'>;

// const moveCannonball = (
//   setPosition: React.Dispatch<
//     React.SetStateAction<{
//       x: number;
//       y: number;
//     }>
//   >,
//   angle: number
// ) =>
//   globalTick$.pipe(
//     map(() =>
//       setPosition(oldPos => ({
//         x: oldPos.x + VELOCITY * Math.sin(angle * (Math.PI / 180)),
//         y: oldPos.y - VELOCITY * Math.cos(angle * (Math.PI / 180)),
//       }))
//     ),
//     take(5000)
//   );

const Cannonball = ({ angle, destroy, id, color, position, Cmp }: CannonballInterface) => {
  // const [position, setPosition] = useState(initPosition);
  // useEffect(() => {
  //   const subscription = moveCannonball(setPosition, angle).subscribe(pos => {});

  //   return () => {
  //     subscription.unsubscribe();
  //     // destroy(id);
  //   };
  // }, []);
  const props = useMemo(() => ({ x: position.x, y: position.y, color }), [position, color]);
  return <Cmp {...props} />;
};

export default Cannonball;
