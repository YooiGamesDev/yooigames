import { GAME_SCREENSHOTS, SOCIAL_LINKS, STUDIO_BRAND } from '../config/media';
import { Button } from '../design-system';
import { SocialIcon } from '../sections/Footer';
import type { AppRoute } from '../sections/Navbar';
import '../sections/sections.css';

interface StudioHomePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function StudioHomePage({ onNavigate }: StudioHomePageProps) {
  return (
    <div className="studio-home">
      {/* Minimal Studio Intro + Real Logo + Social Media */}
      <section className="studio-intro">
        <div className="wrap studio-intro__inner">
          <img
            src={STUDIO_BRAND.logo}
            alt={STUDIO_BRAND.name}
            className="studio-intro__logo"
          />

          <div className="studio-intro__text">
            <h1 className="sr-only">Yooi Games Studio</h1>
            <p className="studio-intro__bio">
              Independent game studio making fast, playful 2D arcade games for PC and Mobile.
            </p>

            <div className="studio-intro__socials" aria-label="Yooi Games Studio social media">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill social-pill--light"
                >
                  <SocialIcon id={item.id} />
                  <span className="social-pill__text">
                    <strong>{item.label}</strong>
                    <small>{item.handle}</small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Game Listing */}
      <section id="games" className="studio-games-band">
        <div className="wrap">
          <div className="studio-games-band__head">
            <h2 className="studio-games-band__title">Games</h2>
          </div>

          <article className="game-list-card">
            <a
              href="/icedrifter"
              className="game-list-card__media"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('icedrifter');
              }}
            >
              <img
                src={GAME_SCREENSHOTS.sharkAmbush}
                alt="Ice Drifter gameplay screenshot"
              />
            </a>

            <div className="game-list-card__body">
              <span className="game-list-card__meta">PC &amp; Mobile · Solo &amp; Online</span>
              <h3 className="game-list-card__title">Ice Drifter</h3>
              <p className="game-list-card__desc">
                2D ice-skating action across frozen islands. Slide on normal and control-loss ice,
                dodge sharks and Bomb Fish, and chain warp portals.
              </p>
              <div className="game-list-card__actions">
                <Button variant="primary" onClick={() => onNavigate('icedrifter')}>
                  View Ice Drifter
                </Button>
                <Button
                  variant="ghost-dark"
                  onClick={() => onNavigate('icedrifter', '#trailer')}
                >
                  Watch Trailer
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
