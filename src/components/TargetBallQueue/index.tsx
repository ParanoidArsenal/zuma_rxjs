import React, { useCallback, useState } from 'react';
import { Colors } from '../../types';
import Ball, { BallInterface } from '../Ball';
import Cannonball, { CannonballLogicInterface } from '../Cannonball';

interface TargetBallQueueInterface {}

const TargetBallQueue = (props: TargetBallQueueInterface) => {
  const [targetBallsQueue, setTargetBallsQueue] = useState<CannonballLogicInterface[]>([]);

  const addNewTargetBall = useCallback((color: Colors) => {
    //TODO divide Ball to component and wrap class
    // setTargetBallsQueue(targetBalls => [...targetBalls, { color }]);
  }, []);

  return (
    <>
      {targetBallsQueue.map((targetBall, index) => (
        <Cannonball Cmp={Ball} {...targetBall} key={index} />
      ))}
    </>
  );
};

export default React.memo(TargetBallQueue);
