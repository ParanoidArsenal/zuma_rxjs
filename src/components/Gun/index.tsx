import React, { useCallback, useRef, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball, { BallInterface } from '../Ball';
import { fromEvent, Subject, pipe } from 'rxjs';
import { getPlayerAngle } from '../Player';

import styles from './styles.module.scss';
import { useGameDeckContext } from '../../contexts/GameDeckContext';

interface GunInterface {
  angle: number;
}

const Gun = ({ angle }: GunInterface) => {
  // const [balls, setBalls] = useState<BallInterface[]>([]);

  // const makeShot = () => {
  //   let updatedBalls = [...balls];
  //   const id = nanoid();
  //   updatedBalls.push({
  //     angle,
  //     id,
  //     destroy: (id: string) => {
  //       setBalls(currentBalls => currentBalls.filter(ball => ball.id !== id));
  //     },
  //   });
  //   setBalls(updatedBalls);
  // };
  const gunRef = useRef<HTMLDivElement>(null);
  const { makeShot } = useGameDeckContext();

  const getPosition = useCallback(() => {
    if (!gunRef.current) {
      return { x: 0, y: 0 };
    }
    let boxBoundingRect = gunRef.current.getBoundingClientRect();
    let boxCenter = {
      x: boxBoundingRect.left + boxBoundingRect.width / 2,
      y: boxBoundingRect.top + boxBoundingRect.height / 2,
    };
    return boxCenter;
  }, []);

  return (
    <>
      <div ref={gunRef} className={styles.gun} onClick={() => makeShot(getPosition(), angle)}></div>
      {/* {balls.map(({ angle: ballAngle, destroy, id }) => (
        <Ball angle={ballAngle} destroy={destroy} id={id} />
      ))} */}
    </>
  );
};

export default React.memo(Gun);
