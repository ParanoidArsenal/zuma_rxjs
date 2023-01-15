import React from 'react';
import styles from './styles.module.scss';

interface PlayerInterface {}

const Player = (props: PlayerInterface) => {
  return <div className={styles.player}></div>;
};

export default React.memo(Player);
