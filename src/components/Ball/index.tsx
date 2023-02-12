import React, { useState, useEffect } from 'react';
import { interval, of, fromEvent, concat } from 'rxjs';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';
import { globalTick$ } from '../../services/GlobalTick';
import { Colors, Coordinates } from '../../types';
import styles from './styles.module.scss';

export const VELOCITY = 5;

export interface BallInterface {
  angle: number;
  destroy: (id: string) => void;
  id: string;
  initPosition: Coordinates;
  color: Colors;
}

const moveBall = (
  setPosition: React.Dispatch<
    React.SetStateAction<{
      x: number;
      y: number;
    }>
  >,
  angle: number
) =>
  globalTick$.pipe(
    map(() =>
      setPosition(oldPos => ({
        x: oldPos.x + VELOCITY * Math.sin(angle * (Math.PI / 180)),
        y: oldPos.y - VELOCITY * Math.cos(angle * (Math.PI / 180)),
      }))
    ),
    take(5000)
  );

const Ball = ({ angle, destroy, id, initPosition, color }: BallInterface) => {
  const [position, setPosition] = useState(initPosition);
  useEffect(() => {
    const subscription = moveBall(setPosition, angle).subscribe(pos => {});

    return () => {
      subscription.unsubscribe();
      // destroy(id);
    };
  }, []);

  return <div className={styles.ball} style={{ left: position.x, top: position.y, background: color }} />;
};

export default Ball;
