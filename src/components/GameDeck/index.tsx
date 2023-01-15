import React from 'react';
import Player from '../Player';
import styles from './styles.module.scss';

interface GameDeckInterface {}

const GameDeck = (props: GameDeckInterface) => {
  return (
    <div className={styles.gameDeck}>
      <Player />
    </div>
  );
};

export default React.memo(GameDeck);
