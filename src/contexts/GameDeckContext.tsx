import { createContext, FunctionComponent, useCallback, useContext, useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import Ball from '../components/Ball';
import { Colors, Coordinates } from '../types';
import { getRandomColor } from '../utils/random';
import Cannonball, { CannonballInterface, CannonballLogicInterface } from '../components/Cannonball';
import { globalTick$ } from '../services/GlobalTick';
import { bufferCount, combineLatestWith, map, mergeMap, take, takeUntil, withLatestFrom } from 'rxjs/operators';

export type GameDeckContextType = {
  makeShot: (initPosition: Coordinates, angle: number, color?: Colors) => void;
  setSpawnCoordinates: (coordinates: Coordinates) => void;
  setDestroyCoordinates: (coordinates: Coordinates) => void;
};

export const GameDeckContext = createContext({} as GameDeckContextType);

export const VELOCITY = 5;

interface GameDeckContextProviderProps {
  children: React.ReactNode;
}

// const getMoveBallObserver =
//   ({ speed = 1 }: { speed: number }) =>
//   (setPosition: React.Dispatch<React.SetStateAction<Coordinates>>, angle: number) =>
//     globalTick$.pipe(
//       map(() =>
//         setPosition(oldPos => ({
//           x: oldPos.x + speed * Math.sin(angle * (Math.PI / 180)),
//           y: oldPos.y - speed * Math.cos(angle * (Math.PI / 180)),
//         }))
//       ),
//       take(5000)
//     );

const updatePosition = (oldPosition: Coordinates, angle: number, speed: number): Coordinates => {
  return {
    x: oldPosition.x + speed * Math.sin(angle * (Math.PI / 180)),
    y: oldPosition.y - speed * Math.cos(angle * (Math.PI / 180)),
  };
};

// const spawnCoordinates: Coordinates = { x: 90, y: 45 };
// const destroyCoordinates: Coordinates = { x: 290, y: 45 };

export const GameDeckContextProviderComponent: FunctionComponent<GameDeckContextProviderProps> = ({ children }) => {
  const [cannonballs, setCannonballs] = useState<CannonballLogicInterface[]>([]);
  const [targetBalls, setTargetBalls] = useState<CannonballLogicInterface[]>([]);

  const [spawnCoordinates, setSpawnCoordinates] = useState<Coordinates>({ x: 90, y: 45 });
  const [destroyCoordinates, setDestroyCoordinates] = useState<Coordinates>({ x: 290, y: 45 });

  useEffect(() => {
    const subscription = globalTick$
      .pipe(
        bufferCount(20),
        map(() => {
          const id = nanoid();

          const destroy = () => {
            // console.log('destroy target ball!!!');
            setTargetBalls(targetBall => targetBall.filter(ball => ball.id !== id));
          };

          globalTick$.pipe(take(780)).subscribe({ complete: destroy });
          // console.log(spawnCoordinates);
          setTargetBalls(targetBalls => [
            ...targetBalls,
            { color: getRandomColor(), angle: 180, destroy, id, position: spawnCoordinates },
          ]);
        })
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
      console.log('unsubscribe');
    };
  }, [spawnCoordinates, destroyCoordinates]);

  useEffect(() => {
    // const moveBall$ = getMoveBallObserver({speed: 1});
    console.log('sin', Math.asin(1) * (180 / Math.PI));
    const subscription = globalTick$
      .pipe(
        map(() => {
          setTargetBalls(targetBalls =>
            targetBalls.map(targetBall => {
              // const newAngle = destroyCoordinates.targetBall.position;
              return {
                ...targetBall,
                // angle: targetBall.angle + 0.7,
                position: updatePosition(targetBall.position, targetBall.angle, 1),
              };
            })
          );
        })
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const subscription = globalTick$
      .pipe(
        map(() => {
          setCannonballs(cannonballs =>
            cannonballs.map(cannonball => ({
              ...cannonball,
              position: updatePosition(cannonball.position, cannonball.angle, VELOCITY),
            }))
          );
        })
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
    <GameDeckContext.Provider value={{ makeShot, setSpawnCoordinates, setDestroyCoordinates }}>
      <>{children}</>
      {cannonballs.map(({ angle: ballAngle, destroy, id, color, position }) => (
        <Cannonball Cmp={Ball} angle={ballAngle} destroy={destroy} id={id} color={color} position={position} />
      ))}
      {targetBalls.map(({ angle: ballAngle, destroy, id, color, position }) => (
        <Cannonball Cmp={Ball} angle={ballAngle} destroy={destroy} id={id} color={color} position={position} />
      ))}
    </GameDeckContext.Provider>
  );
};

export const useGameDeckContext = () => useContext(GameDeckContext);
