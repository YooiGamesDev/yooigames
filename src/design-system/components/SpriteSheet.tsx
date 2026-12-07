import type { CSSProperties } from 'react';
import './components.css';

export interface SpriteSheetProps {
  src: string;
  /** Number of horizontal frames in the sprite strip */
  frames: number;
  /** Rendered square size in CSS pixels */
  size: number;
  /** Cycle duration in seconds (default 0.9s) */
  durationSec?: number;
  paused?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Renders a horizontal pixel-art sprite strip with crisp nearest-neighbor scaling.
 */
export function SpriteSheet({
  src,
  frames,
  size,
  durationSec = 0.9,
  paused = false,
  ariaLabel,
  className = '',
}: SpriteSheetProps) {
  const style: CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    backgroundImage: `url(${src})`,
    backgroundSize: `${frames * 100}% 100%`,
    animation: paused
      ? 'none'
      : `ds-sprite-play ${durationSec}s steps(${frames - 1}) infinite`,
  };

  return (
    <span
      className={`ds-sprite ${className}`.trim()}
      style={style}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    />
  );
}
