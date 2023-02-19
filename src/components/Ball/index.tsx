import React, { useState, useEffect } from 'react';
import { interval, of, fromEvent, concat } from 'rxjs';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';
import { globalTick$ } from '../../services/GlobalTick';
import { Colors, Coordinates } from '../../types';
import styles from './styles.module.scss';

export const VELOCITY = 5;

export interface BallInterface {
  x: number;
  y: number;
  color: string;
  style?: React.CSSProperties;
}

const Ball = ({ x, y, color }: BallInterface) => {
  return <div className={styles.ball} style={{ left: x, top: y, background: color }} />;
};

export default Ball;
