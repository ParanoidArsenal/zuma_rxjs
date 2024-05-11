import React, { useEffect, useRef, useState } from 'react';
import Hole from '../Hole';
import styles from './styles.module.scss';
import { useGameDeckContext } from '../../contexts/GameDeckContext';
import { Coordinates } from '../../types';

export type NodeType = { coordinates: Coordinates };
interface PathInterface {
  nodes: NodeType[];
}

const calculateLinkProps = (node1: NodeType, node2: NodeType): React.CSSProperties => {
  const ballSize = 30;
  const dx = node2.coordinates.x - node1.coordinates.x;
  const dy = node2.coordinates.y - node1.coordinates.y;
  const distance = Math.ceil(Math.sqrt(dx * dx + dy * dy)) - ballSize;

  // Calculate rotation angle
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);

  // const centerX = (node1.coordinates.x + node2.coordinates.x) / 2;
  const centerY = (node1.coordinates.y + node2.coordinates.y) / 2;

  return {
    width: `${distance}px`,
    transform: `rotate(${angle}deg)`,
    left: `${node1.coordinates.x + ballSize}px`,
    top: `${centerY}px`,
  };
};

const PathPresentation = ({ nodes }: PathInterface) => {
  const [links, setLinks] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    const links: React.CSSProperties[] = [];
    nodes.reduce<NodeType | undefined>((prevNode, node) => {
      if (!!prevNode) {
        links.push(calculateLinkProps(prevNode, node));
      }
      return node;
    }, undefined);
    console.log(links);
    setLinks(links);
  }, [nodes]);
  // console.log('links', links);
  return (
    <>
      {nodes.map((node, index) => (
        <Hole key={index} style={{ top: node.coordinates.y, left: node.coordinates.x, position: 'absolute' }} />
      ))}
      {links.map((link, index) => (
        <div className={styles.path__link} key={index} style={{ ...link, position: 'absolute' }} />
      ))}
    </>
  );
};

const Path = ({ nodes }: PathInterface) => {
  const { setDestroyCoordinates, setSpawnCoordinates } = useGameDeckContext();
  const startHoleRef = useRef<HTMLDivElement>(null);
  const endHoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startHoleRef.current) {
      const { x, y, right, bottom } = startHoleRef.current?.getBoundingClientRect();
      const width = right - x;
      const height = bottom - y;
      // console.log({ x: startHoleRef.current?.offsetLeft, y: startHoleRef.current?.offsetTop });
      setSpawnCoordinates({ x: x + width / 2, y: y + height / 2 });
    }
  }, []);

  useEffect(() => {
    if (endHoleRef.current) {
      const { x, y, right, bottom } = endHoleRef.current?.getBoundingClientRect();
      const width = right - x;
      const height = bottom - y;
      setDestroyCoordinates({ x: x + width / 2, y: y + height / 2 });
    }
  }, []);

  return (
    <div className={styles.path__wrap}>
      <Hole ref={startHoleRef} />
      <div className={styles.path__line} />
      <Hole ref={endHoleRef} />
      <PathPresentation nodes={nodes} />
    </div>
  );
};

export default React.memo(Path);
