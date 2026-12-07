import type { HTMLAttributes, ReactNode } from 'react';
import './components.css';

export type CardTone = 'parchment' | 'slate' | 'teal';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: CardTone;
  interactive?: boolean;
  children: ReactNode;
}

export function Card({
  tone = 'slate',
  interactive = false,
  className = '',
  children,
  ...rest
}: CardProps) {
  const classes = [
    'ds-card',
    `ds-card--${tone}`,
    interactive ? 'ds-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
