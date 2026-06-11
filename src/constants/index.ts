import { Coordinates, PathNode } from '../types';

export const TEST_PATH_NODES: { coordinates: Coordinates }[] = [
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

const generateSpiralPoints = () => {
  const points: PathNode[] = [];
  const centerX = 700;
  const centerY = 500;
  const spiralRadius = 350;
  const numRotations = 3;
  const pointsPerRotation = 30;
  const totalPoints = numRotations * pointsPerRotation;

  for (let i = 0; i <= totalPoints; i++) {
    const t = i / totalPoints;
    const angle = 2 * Math.PI * numRotations * t;
    const radius = spiralRadius * (1 - t * 0.8); // Decreasing radius as t increases

    points.push({
      coordinates: {
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      },
    });
  }

  return points;
};

export const PATH_NODES = generateSpiralPoints();
