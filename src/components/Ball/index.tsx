import React, { useState, useEffect } from 'react';
import { interval, of, fromEvent, concat } from 'rxjs';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';
import { Coordinates } from '../../types';
import styles from './styles.module.scss';

export interface BallInterface {
  angle: number;
  destroy: (id: string) => void;
  id: string;
  initPosition: Coordinates;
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
  interval(100).pipe(
    map(() =>
      setPosition(oldPos => ({
        x: oldPos.x + 10 * Math.sin(angle * (Math.PI / 180)),
        y: oldPos.y - 10 * Math.cos(angle * (Math.PI / 180)),
      }))
    ),
    take(500)
  );

const Ball = ({ angle, destroy, id, initPosition }: BallInterface) => {
  const [position, setPosition] = useState(initPosition);
  useEffect(() => {
    const subscription = moveBall(setPosition, angle).subscribe(pos => {});

    return () => {
      subscription.unsubscribe();
      // destroy(id);
    };
  }, []);

  return <div className={styles.ball} style={{ left: position.x, top: position.y }} />;
};

export default Ball;
