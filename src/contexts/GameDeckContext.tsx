import { createContext, FunctionComponent, useCallback, useContext, useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball from '../components/Ball';
import { Colors, Coordinates } from '../types';
import { getRandomColor } from '../utils/random';
import Cannonball, { CannonballInterface, CannonballLogicInterface } from '../components/Cannonball';

export type GameDeckContextType = {
  makeShot: (initPosition: Coordinates, angle: number, color?: Colors) => void;
};

export const GameDeckContext = createContext({} as GameDeckContextType);

interface GameDeckContextProviderProps {
  children: React.ReactNode;
}

export const GameDeckContextProviderComponent: FunctionComponent<GameDeckContextProviderProps> = ({ children }) => {
  const [balls, setBalls] = useState<CannonballLogicInterface[]>([]);

  const makeShot = (initPosition: Coordinates, angle: number, color?: Colors) => {
    const id = nanoid();
    const ballColor = color ? color : getRandomColor();
    setBalls(oldBalls => {
      let updatedBalls = [...oldBalls];
      updatedBalls.push({
        angle,
        initPosition,
        id,
        color: ballColor,
        destroy: (id: string) => {
          setBalls(currentBalls => currentBalls.filter(ball => ball.id !== id));
        },
      });
      return updatedBalls;
    });
  };

  return (
    <GameDeckContext.Provider value={{ makeShot }}>
      <>{children}</>
      {balls.map(({ angle: ballAngle, destroy, id, initPosition, color }) => (
        <Cannonball Cmp={Ball} angle={ballAngle} destroy={destroy} id={id} initPosition={initPosition} color={color} />
      ))}
    </GameDeckContext.Provider>
  );
};

export const useGameDeckContext = () => useContext(GameDeckContext);
