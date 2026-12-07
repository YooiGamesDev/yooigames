import { Button } from '../design-system';
import './sections.css';

interface HeroProps {
  onBackToStudio?: () => void;
}

const HERO_YT_ID = 'WFxEsnysLmA';
const HERO_YT_BG_URL = `https://www.youtube.com/embed/${HERO_YT_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_YT_ID}&controls=0&rel=0&modestbranding=1&playsinline=1`;
const HERO_YT_POSTER = `https://i.ytimg.com/vi/${HERO_YT_ID}/maxresdefault.jpg`;

export function Hero({ onBackToStudio }: HeroProps) {
  return (
    <section id="top" className="hero-video">
      <img
        className="hero-video__media"
        src={HERO_YT_POSTER}
        alt=""
        aria-hidden="true"
      />
      <div className="hero-video__yt-wrap" aria-hidden="true">
        <iframe
          className="hero-video__yt-iframe"
          src={HERO_YT_BG_URL}
          title="Ice Drifter hero background video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <div className="hero-video__scrim" aria-hidden="true" />

      <div className="wrap hero-video__content">
        <div className="hero-video__text">
          {onBackToStudio && (
            <button type="button" className="hero-video__crumb" onClick={onBackToStudio}>
              ← Yooi Games
            </button>
          )}
          <h1 className="hero-video__title id-hero-title">Ice Drifter</h1>
          <p className="hero-video__lead">
            Fast-paced 2D ice-skating action. Solo offline and online multiplayer on PC and Mobile.
          </p>
          <div className="hero-video__actions">
            <Button href="#trailer" variant="primary" size="lg" mobileFull>
              Watch Trailer
            </Button>
            <Button href="#gameplay" variant="ghost" size="lg" mobileFull>
              Gameplay
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
