import React from 'react';
import { Coordinates } from '../../types';
import { GamePath } from './GamePath';

export type NodeType = { coordinates: Coordinates };
interface PathInterface {
  nodes: NodeType[];
}

const Path = ({ nodes }: PathInterface) => {
  return <GamePath pathNodes={nodes} />;
};

export default React.memo(Path);
