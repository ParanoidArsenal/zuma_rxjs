import { createContext, FunctionComponent, useCallback, useContext, useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball, { BallInterface } from '../components/Ball';
import { Coordinates } from '../types';

export type GameDeckContextType = {
  makeShot: (initPosition: Coordinates, angle: number) => void;
};

export const GameDeckContext = createContext({} as GameDeckContextType);

interface GameDeckContextProviderProps {
  children: React.ReactNode;
}

export const GameDeckContextProviderComponent: FunctionComponent<GameDeckContextProviderProps> = ({ children }) => {
  const [balls, setBalls] = useState<BallInterface[]>([]);

  const makeShot = (initPosition: Coordinates, angle: number) => {
    const id = nanoid();
    setBalls(oldBalls => {
      let updatedBalls = [...oldBalls];
      updatedBalls.push({
        angle,
        initPosition,
        id,
        destroy: (id: string) => {
          setBalls(currentBalls => currentBalls.filter(ball => ball.id !== id));
        },
      });
      return updatedBalls;
    });
    // setBalls(updatedBalls);
  };

  return (
    <GameDeckContext.Provider value={{ makeShot }}>
      <>{children}</>
      {balls.map(({ angle: ballAngle, destroy, id, initPosition }) => (
        <Ball angle={ballAngle} destroy={destroy} id={id} initPosition={initPosition} />
      ))}
    </GameDeckContext.Provider>
  );
};

export const useGameDeckContext = () => useContext(GameDeckContext);
