import React, { useRef } from 'react';
import styles from './styles.module.scss';

interface HoleInterface {}

const Hole = React.forwardRef<HTMLDivElement>((props, ref) => {
  return <div ref={ref} className={styles.hole} />;
});

export default React.memo(Hole);
