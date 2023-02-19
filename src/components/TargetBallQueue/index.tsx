import React, { useCallback, useEffect, useState } from 'react';
import { map } from 'rxjs';
import { globalTick$ } from '../../services/GlobalTick';
import { Colors, Coordinates } from '../../types';
import Ball, { BallInterface } from '../Ball';
import Cannonball, { CannonballLogicInterface } from '../Cannonball';

interface TargetBallQueueInterface {
  startPosition: Coordinates;
}

// const moveTargetBalls$ = (setTargetBallsQueue: React.Dispatch<React.SetStateAction<BallInterface[]>>) => globalTick$.pipe(map(() => {
//   setTargetBallsQueue(old)
// })

const TargetBallQueue = ({ startPosition }: TargetBallQueueInterface) => {
  const [targetBallsQueue, setTargetBallsQueue] = useState<BallInterface[]>([]);

  const addNewTargetBall = useCallback((color: Colors) => {
    //TODO divide Ball to component and wrap class
    setTargetBallsQueue(targetBalls => [...targetBalls, { color, x: startPosition.x, y: startPosition.y }]);
  }, []);

  useEffect(() => {}, []);

  return (
    <>
      {targetBallsQueue.map((targetBall, index) => (
        <Ball key={index} {...targetBall} />
      ))}
    </>
  );
};

export default React.memo(TargetBallQueue);
