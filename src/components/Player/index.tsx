import React, { useCallback, useEffect, useRef, useState } from 'react';
import { debounceTime, map, pipe, Subject, throttleTime } from 'rxjs';
import { Colors, Coordinates } from '../../types';
import { getRandomColor, getRandomInRange } from '../../utils/random';
import Gun from '../Gun';
import NextColorIndicator from '../NextColorIndicator';
import styles from './styles.module.scss';

const player$ = new Subject<MouseEvent>();
export const movePlayer = (event: MouseEvent) => player$.next(event);
export const getPlayerAngle = (userCoordinates: Coordinates) =>
  player$.asObservable().pipe(
    throttleTime(25),
    map(event => Math.atan2(event.pageX - userCoordinates.x, -(event.pageY - userCoordinates.y)) * (180 / Math.PI))
  );

const Player = () => {
  const playerRef = useRef<HTMLDivElement>(null);
  const [nextColor, setNextColor] = useState<Colors>(Colors.red);
  const [angle, setAngle] = useState<number>(0);

  useEffect(() => {
    if (!playerRef.current) return;
    let boxBoundingRect = playerRef.current.getBoundingClientRect();
    let boxCenter: Coordinates = {
      x: boxBoundingRect.left + boxBoundingRect.width / 2,
      y: boxBoundingRect.top + boxBoundingRect.height / 2,
    };
    const playerMovementSubscription = getPlayerAngle(boxCenter).subscribe(newAngle => {
      if (!playerRef.current) return;
      setAngle(newAngle);
    });

    document.addEventListener('mousemove', movePlayer);

    return () => {
      document.removeEventListener('mousemove', movePlayer);
      playerMovementSubscription.unsubscribe();
    };
  }, []);

  const getNextBallColor = useCallback(() => {
    const nextColor = getRandomColor();
    setNextColor(nextColor);
  }, []);

  return (
    <div ref={playerRef} className={styles.player} style={{ transform: `rotate(${angle}deg)` }}>
      <Gun angle={angle} onMakeShot={getNextBallColor} nextColor={nextColor} />
      <NextColorIndicator className={styles.player__nextColorIndicator} nextColor={nextColor} />
    </div>
  );
};

export default React.memo(Player);
