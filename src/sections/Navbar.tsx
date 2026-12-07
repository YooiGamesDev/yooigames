import { STUDIO_BRAND } from '../config/media';
import { Button } from '../design-system';
import './sections.css';

export type AppRoute = 'home' | 'icedrifter' | 'design-system';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const isHome = currentRoute === 'home';

  return (
    <header className="site-nav">
      <div className="wrap site-nav__inner">
        <a
          href="/"
          className="site-nav__brand"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          <img
            src={STUDIO_BRAND.logo}
            alt={STUDIO_BRAND.name}
            className="site-nav__logo"
          />
          <span>Yooi Games</span>
        </a>

        {!isHome && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('icedrifter', '#trailer')}
          >
            Watch Trailer
          </Button>
        )}
      </div>
    </header>
  );
}
