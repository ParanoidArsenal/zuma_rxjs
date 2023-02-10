import React, { useCallback, useEffect, useRef, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball, { BallInterface } from '../Ball';
import { fromEvent, Subject, pipe, map } from 'rxjs';
import { getPlayerAngle } from '../Player';

import styles from './styles.module.scss';
import { useGameDeckContext } from '../../contexts/GameDeckContext';

interface GunInterface {
  angle: number;
}

const Gun = ({ angle }: GunInterface) => {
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

  useEffect(() => {
    const click$ = fromEvent(document, 'click');
    const subscription = click$.pipe(map(() => makeShot(getPosition(), angle))).subscribe();
    return () => {
      subscription.unsubscribe();
    };
  }, [angle]);

  return (
    <>
      <div ref={gunRef} className={styles.gun}></div>
    </>
  );
};

export default React.memo(Gun);
