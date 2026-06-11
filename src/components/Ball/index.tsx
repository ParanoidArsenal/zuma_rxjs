import React, { useEffect, useRef } from 'react';
import { Collider } from '../../interfaces/Collider';

import styles from './styles.module.scss';

export interface BallInterface {
  x: number;
  y: number;
  color: string;
  style?: React.CSSProperties;
}

const Ball = ({ x, y, color }: BallInterface) => {
  const ballColliderRef = useRef<Collider>(new Collider({ x, y }, 1));

  useEffect(() => {
    ballColliderRef.current?.setCoordinates({ x, y });
  }, []);

  return <div className={styles.ball} style={{ left: x, top: y, background: color }} />;
};

export default Ball;
