import React, { useState } from 'react';
import Ball, { BallInterface } from '../Ball';

interface TargetBallQueueInterface {}

const TargetBallQueue = (props: TargetBallQueueInterface) => {
  const [targetBallsQueue, setTargetBallsQueue] = useState<BallInterface[]>([]);

  return (
    <>
      {targetBallsQueue.map((targetBall, index) => (
        <Ball {...targetBall} key={index} />
      ))}
    </>
  );
};

export default React.memo(TargetBallQueue);
