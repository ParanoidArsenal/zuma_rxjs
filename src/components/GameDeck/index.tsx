import React from 'react';

import { GameDeckContextProviderComponent } from '../../contexts/GameDeckContext';
import Path from '../Path';
import Player from '../Player';
import { PATH_NODES } from '../../constants';

import styles from './styles.module.scss';

const GameDeck = () => {
  return (
    <GameDeckContextProviderComponent>
      <div className={styles.gameDeck}>
        <Path nodes={PATH_NODES} />
        <Player />
      </div>
    </GameDeckContextProviderComponent>
  );
};

export default React.memo(GameDeck);
