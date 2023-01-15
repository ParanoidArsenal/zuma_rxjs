import React from 'react';
import styles from './styles.module.scss';

interface GunInterface {}

const Gun = (props: GunInterface) => {
  return <div className={styles.gun}></div>;
};

export default React.memo(Gun);
