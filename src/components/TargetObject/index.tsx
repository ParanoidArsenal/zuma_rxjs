import React from 'react'
import { Colors, Coordinates } from '../../types';
import { BallInterface } from '../Ball';



export interface TargetObjectInterface {
    // angle: number;
    destroy: (id: string) => void;
    id: string;
    position: Coordinates;
    color: Colors;
    //TODO: fix ball interface name
    Cmp: React.ComponentType<BallInterface>;
  }

const TargetObject = (props: TargetObjectInterface) => {
  
    return (
    
  )
}

export default React.memo(TargetObject)
