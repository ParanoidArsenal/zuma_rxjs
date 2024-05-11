import React from 'react';
import { GameDeckContextProviderComponent } from '../../contexts/GameDeckContext';
import Path from '../Path';
import Player from '../Player';
import styles from './styles.module.scss';
import { Coordinates } from '../../types';

interface GameDeckInterface {}

const pathNodes: { coordinates: Coordinates }[] = [
  { coordinates: { x: 100, y: 30 } },
  { coordinates: { x: 200, y: 30 } },
  { coordinates: { x: 250, y: 30 } },
  { coordinates: { x: 325, y: 45 } },
  { coordinates: { x: 400, y: 75 } },
  { coordinates: { x: 475, y: 75 } },
  { coordinates: { x: 550, y: 100 } },
  { coordinates: { x: 625, y: 100 } },
  { coordinates: { x: 700, y: 100 } },
  { coordinates: { x: 775, y: 100 } },
];

const GameDeck = (props: GameDeckInterface) => {
  return (
    <GameDeckContextProviderComponent>
      <div className={styles.gameDeck}>
        <Path nodes={pathNodes} />
        <Player />
      </div>
    </GameDeckContextProviderComponent>
  );
};

export default React.memo(GameDeck);
