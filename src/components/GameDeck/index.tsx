import React from 'react';
import { GameDeckContextProviderComponent } from '../../contexts/GameDeckContext';
import Path from '../Path';
import Player from '../Player';
import styles from './styles.module.scss';

interface GameDeckInterface {}

const GameDeck = (props: GameDeckInterface) => {
  return (
    <GameDeckContextProviderComponent>
      <div className={styles.gameDeck}>
        <Path />
        <Player />
      </div>
    </GameDeckContextProviderComponent>
  );
};

export default React.memo(GameDeck);
