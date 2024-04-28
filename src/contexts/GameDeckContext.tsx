import { createContext, FunctionComponent, useCallback, useContext, useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball from '../components/Ball';
import { Colors, Coordinates } from '../types';
import { getRandomColor } from '../utils/random';
import Cannonball, { CannonballInterface, CannonballLogicInterface } from '../components/Cannonball';
import { globalTick$ } from '../services/GlobalTick';
import { combineLatestWith, map, take, takeUntil, withLatestFrom } from 'rxjs/operators';

export type GameDeckContextType = {
  makeShot: (initPosition: Coordinates, angle: number, color?: Colors) => void;
};

export const GameDeckContext = createContext({} as GameDeckContextType);

export const VELOCITY = 5;

interface GameDeckContextProviderProps {
  children: React.ReactNode;
}

const moveCannonball = (
  setPosition: React.Dispatch<
    React.SetStateAction<{
      x: number;
      y: number;
    }>
  >,
  angle: number
) =>
  globalTick$.pipe(
    map(() =>
      setPosition(oldPos => ({
        x: oldPos.x + VELOCITY * Math.sin(angle * (Math.PI / 180)),
        y: oldPos.y - VELOCITY * Math.cos(angle * (Math.PI / 180)),
      }))
    ),
    take(5000)
  );

export const GameDeckContextProviderComponent: FunctionComponent<GameDeckContextProviderProps> = ({ children }) => {
  const [cannonballs, setCannonballs] = useState<CannonballLogicInterface[]>([]);
  const [targetBalls, setTargetBalls] = useState<CannonballLogicInterface[]>([]);

  useEffect(() => {
    const subscription = globalTick$
      .pipe(
        map(() => {
          setCannonballs(cannonballs =>
            cannonballs.map(cannonball => ({
              ...cannonball,
              position: {
                x: cannonball.position.x + VELOCITY * Math.sin(cannonball.angle * (Math.PI / 180)),
                y: cannonball.position.y - VELOCITY * Math.cos(cannonball.angle * (Math.PI / 180)),
              },
            }))
          );
        })
        // take(5000)
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const makeShot = (initPosition: Coordinates, angle: number, color?: Colors) => {
    const id = nanoid();
    const ballColor = color ? color : getRandomColor();
    // const subscription = moveCannonball(setPosition, angle).subscribe();

    const destroy = () => {
      console.log('destroy!!!');
      setCannonballs(currentBalls => currentBalls.filter(ball => ball.id !== id));
    };

    setCannonballs(oldBalls => {
      let updatedBalls = [...oldBalls];
      updatedBalls.push({
        angle,
        position: initPosition,
        id,
        color: ballColor,
        destroy,
      });
      return updatedBalls;
    });

    globalTick$.pipe(take(1000)).subscribe({ complete: destroy });
  };

  return (
    <GameDeckContext.Provider value={{ makeShot }}>
      <>{children}</>
      {cannonballs.map(({ angle: ballAngle, destroy, id, color, position }) => (
        <Cannonball Cmp={Ball} angle={ballAngle} destroy={destroy} id={id} color={color} position={position} />
      ))}
    </GameDeckContext.Provider>
  );
};

export const useGameDeckContext = () => useContext(GameDeckContext);
