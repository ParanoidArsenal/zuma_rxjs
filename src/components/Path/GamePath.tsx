import React, { useEffect, useRef } from 'react';
import { PathNode } from '../../types';
import { PathService } from '../../services/PathService';

interface GamePathProps {
  pathNodes: PathNode[];
}

export const GamePath: React.FC<GamePathProps> = ({ pathNodes }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size to match viewport
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the spiral curve
    ctx.beginPath();
    ctx.strokeStyle = '#4a5568';
    ctx.lineWidth = 3;

    // Draw using many small segments for smoothness
    const segments = 200; // Increased segments for smoother spiral

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = PathService.getPointOnCurve(t, pathNodes);

      if (i === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    }

    ctx.stroke();
  }, [pathNodes]);

  return <canvas ref={canvasRef} className='absolute top-0 left-0 w-full h-full -z-10' />;
};
