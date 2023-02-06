import React, { useEffect, useRef, useState } from 'react';
import { debounceTime, map, pipe, Subject, throttleTime } from 'rxjs';
import Gun from '../Gun';
import styles from './styles.module.scss';

interface PlayerInterface {}

type Coordinates = {
  x: number;
  y: number;
};

const player$ = new Subject<MouseEvent>();
export const movePlayer = (event: MouseEvent) => player$.next(event);
export const getPlayerAngle = (userCoordinates: Coordinates) =>
  player$.asObservable().pipe(
    throttleTime(25),
    map(event => Math.atan2(event.pageX - userCoordinates.x, -(event.pageY - userCoordinates.y)) * (180 / Math.PI))
  );
// const getPlayerPosition = () => player$.asObservable();

const Player = (props: PlayerInterface) => {
  const playerRef = useRef<HTMLDivElement>(null);

  const [angle, setAngle] = useState<number>(0);

  // useEffect(() => {
  //   const subscription = player$.subscribe(e => {
  //     let angle = Math.atan2(e.pageX - boxCenter.x, -(e.pageY - boxCenter.y)) * (180 / Math.PI);
  //   });
  //   return () => {
  //     subscription.unsubscribe();
  //   };
  // }, []);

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
      // playerRef.current.style.transform = `rotate(${angle}deg)`;
    });

    // document.addEventListener('mousemove', handlePlayerPositionChange);
    document.addEventListener('mousemove', movePlayer);

    return () => {
      // document.removeEventListener('mousemove', handlePlayerPositionChange);
      document.removeEventListener('mousemove', movePlayer);
      playerMovementSubscription.unsubscribe();
    };
  }, []);

  return (
    <div ref={playerRef} className={styles.player} style={{ transform: `rotate(${angle}deg)` }}>
      <Gun angle={angle} />
    </div>
  );
};

export default React.memo(Player);
