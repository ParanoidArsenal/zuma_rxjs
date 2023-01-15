import React, { useEffect, useRef } from 'react';
import Gun from '../Gun';
import styles from './styles.module.scss';

interface PlayerInterface {}

const Player = (props: PlayerInterface) => {
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playerRef.current) return;
    let boxBoundingRect = playerRef.current.getBoundingClientRect();
    let boxCenter = {
      x: boxBoundingRect.left + boxBoundingRect.width / 2,
      y: boxBoundingRect.top + boxBoundingRect.height / 2,
    };
    const handlePlayerPositionChange = (e: MouseEvent) => {
      if (!playerRef.current) return;
      let angle = Math.atan2(e.pageX - boxCenter.x, -(e.pageY - boxCenter.y)) * (180 / Math.PI);
      playerRef.current.style.transform = `rotate(${angle}deg)`;
    };

    document.addEventListener('mousemove', handlePlayerPositionChange);

    return () => {
      document.removeEventListener('mousemove', handlePlayerPositionChange);
    };
  }, []);

  return (
    <div ref={playerRef} className={styles.player}>
      <Gun />
    </div>
  );
};

export default React.memo(Player);
