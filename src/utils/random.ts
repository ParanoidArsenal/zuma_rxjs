import { Colors } from '../types';

export const getRandomInRange = (min: number, max: number) => Math.floor(Math.random() * (max - min)) + min;

export const getRandomColor = () => Colors[Object.keys(Colors)[getRandomInRange(1, 4)] as keyof typeof Colors];
