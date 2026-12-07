import type { ReactNode } from 'react';
import './components.css';

export type BadgeTone = 'teal' | 'coral' | 'parchment' | 'slate';

export interface RibbonBadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function RibbonBadge({ tone = 'teal', children, className = '' }: RibbonBadgeProps) {
  return <span className={`ds-badge ds-badge--${tone} ${className}`.trim()}>{children}</span>;
}
