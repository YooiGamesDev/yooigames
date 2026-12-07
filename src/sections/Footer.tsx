import { SOCIAL_LINKS, STUDIO_BRAND, type SocialLink } from '../config/media';
import type { AppRoute } from './Navbar';
import './sections.css';

interface FooterProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function SocialIcon({ id }: { id: SocialLink['id'] }) {
  if (id === 'youtube') {
    return (
      <svg className="social-pill__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#FF0000"
          d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8z"
        />
        <path fill="#FFFFFF" d="M9.75 15.5v-7l6 3.5-6 3.5z" />
      </svg>
    );
  }

  if (id === 'x') {
    return (
      <svg className="social-pill__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
        />
      </svg>
    );
  }

  return (
    <svg className="social-pill__icon" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="50%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect width="22" height="22" x="1" y="1" rx="6" fill="url(#ig-grad)" />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  return (
    <footer id="community" className="site-footer">
      <div className="wrap">
        {currentRoute === 'icedrifter' && (
          <div className="footer-socials" aria-label="Official social media">
            <span className="footer-socials__label">Follow Yooi Games</span>
            <div className="footer-socials__list">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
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
        )}

        <div className="footer-bottom">
          <div className="footer-brand-group">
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
            <span className="footer-studio">© Yooi Games Studio</span>
          </div>

          <div className="footer-bottom__links">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              Studio
            </a>
            <a
              href="/icedrifter"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('icedrifter');
              }}
            >
              Ice Drifter
            </a>
            <button
              type="button"
              className="footer-ds-btn"
              onClick={() => onNavigate('design-system')}
            >
              Design System
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
