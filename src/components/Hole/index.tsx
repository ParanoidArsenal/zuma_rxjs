import React, { useRef } from 'react';
import styles from './styles.module.scss';
import cn from 'classnames';

interface HoleInterface {
  className?: string;
}

type DivProps = Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, 'ref'>;

const Hole = React.forwardRef<HTMLDivElement, HoleInterface & DivProps>(({ className, ...props }, ref) => {
  return <div {...props} ref={ref} className={cn(styles.hole, className)} />;
});

export default React.memo(Hole) as typeof Hole;
