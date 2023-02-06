import React, { useState } from 'react';
import { nanoid } from 'nanoid';
import Ball, { BallInterface } from '../Ball';
import { fromEvent, Subject, pipe } from 'rxjs';
import { getPlayerAngle } from '../Player';

import styles from './styles.module.scss';

interface GunInterface {
  angle: number;
}

// const gunSubject$ = new Subject(pipe(event =>
//   {return }

//   ));

const Gun = ({ angle }: GunInterface) => {
  const [balls, setBalls] = useState<BallInterface[]>([]);

  const makeShot = () => {
    let updatedBalls = [...balls];
    const id = nanoid();
    updatedBalls.push({
      angle,
      id,
      destroy: (id: string) => {
        setBalls(currentBalls => currentBalls.filter(ball => ball.id !== id));
      },
    });
    setBalls(updatedBalls);
  };

  return (
    <>
      <div className={styles.gun} onClick={makeShot}></div>
      {balls.map(({ angle, destroy, id }) => (
        <Ball angle={angle} destroy={destroy} id={id} />
      ))}
    </>
  );
};

export default React.memo(Gun);
