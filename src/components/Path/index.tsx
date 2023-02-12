import React, { useRef } from 'react';
import Hole from '../Hole';
import styles from './styles.module.scss';

interface PathInterface {}

const Path = (props: PathInterface) => {
  const startHoleRef = useRef<HTMLDivElement>(null);
  const endHoleRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.path__wrap}>
      <Hole ref={endHoleRef} />
      <div className={styles.path__line} />
      <Hole ref={startHoleRef} />
    </div>
  );
};

export default React.memo(Path);
