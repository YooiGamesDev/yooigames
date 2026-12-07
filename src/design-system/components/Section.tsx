import type { ReactNode } from 'react';
import { RibbonBadge, type BadgeTone } from './RibbonBadge';
import './components.css';

export type SectionGround = 'deep' | 'slate' | 'parchment' | 'teal';

export interface SectionProps {
  id: string;
  ground?: SectionGround;
  badge?: string;
  badgeTone?: BadgeTone;
  title?: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  ground = 'deep',
  badge,
  badgeTone = 'teal',
  title,
  lead,
  children,
  className = '',
}: SectionProps) {
  return (
    <section id={id} className={`ds-section ds-section--${ground} ${className}`.trim()}>
      <div className="wrap">
        {(badge || title || lead) && (
          <header className="ds-section__head">
            {badge && (
              <div>
                <RibbonBadge tone={badgeTone}>{badge}</RibbonBadge>
              </div>
            )}
            {title && <h2 className="ds-section__title">{title}</h2>}
            {lead && <p className="ds-section__lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
