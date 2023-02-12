import React from 'react';
import { Colors } from '../../types';
import styles from './styles.module.scss';
import cn from 'classnames';

interface NextColorIndicatorInterface {
  nextColor: Colors;
  className?: string;
}

const NextColorIndicator = ({ nextColor, className }: NextColorIndicatorInterface) => {
  return <div className={cn(styles.nextColorIndicator, className)} style={{ background: nextColor }} />;
};

export default React.memo(NextColorIndicator);
