import { createContext, FunctionComponent, useCallback, useContext, useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball, { BallInterface } from '../components/Ball';
import { Colors, Coordinates } from '../types';
import { getRandomColor } from '../utils/random';

export type GameDeckContextType = {
  makeShot: (initPosition: Coordinates, angle: number, color?: Colors) => void;
};

export const GameDeckContext = createContext({} as GameDeckContextType);

interface GameDeckContextProviderProps {
  children: React.ReactNode;
}

export const GameDeckContextProviderComponent: FunctionComponent<GameDeckContextProviderProps> = ({ children }) => {
  const [balls, setBalls] = useState<BallInterface[]>([]);

  const makeShot = (initPosition: Coordinates, angle: number, color?: Colors) => {
    const id = nanoid();
    const ballColor = color ? color : getRandomColor();
    console.log(ballColor);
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
        <Ball angle={ballAngle} destroy={destroy} id={id} initPosition={initPosition} color={color} />
      ))}
    </GameDeckContext.Provider>
  );
};

export const useGameDeckContext = () => useContext(GameDeckContext);
