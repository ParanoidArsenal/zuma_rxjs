import React, { useState, useEffect } from 'react';
import { interval, of, fromEvent, concat } from 'rxjs';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';

export interface BallInterface {
  angle: number;
  destroy: (id: string) => void;
  id: string;
}

type setStateFunctionCallback = (oldPos: { x: number; y: number }) => void;
// type setPositionType = (callback: setStateFunctionCallback) => void

const moveBall = (
  setPosition: React.Dispatch<
    React.SetStateAction<{
      x: number;
      y: number;
    }>
  >,
  angle: number
) =>
  interval(1000).pipe(
    map(() =>
      setPosition(oldPos => ({
        x: oldPos.x + 10 * Math.cos(angle),
        y: oldPos.y + 10 * Math.sin(angle),
      }))
    ),
    take(50)
  );

const Ball = ({ angle, destroy, id }: BallInterface) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ball = of({ x: 0, y: 0 });
    const mouseClick = fromEvent(document, 'click');

    // const subscription = interval(1000)
    //   .pipe(
    //     withLatestFrom(
    //       ball.pipe(
    //         map(pos => ({
    //           x: pos.x + 5 * Math.cos(angle),
    //           y: pos.y + 5 * Math.sin(angle),
    //         })),
    //         take(100)
    //         // takeUntil(mouseClick)
    //       )
    //     )
    //   )
    const subscription = moveBall(setPosition, angle).subscribe(pos => {});

    return () => {
      subscription.unsubscribe();
      // destroy(id);
    };
  }, []);

  return <div style={{ position: 'absolute', left: position.x, top: position.y }}>Ball</div>;
};

export default Ball;
