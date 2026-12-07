import type { AppRoute } from '../sections/Navbar';
import { SOCIAL_LINKS } from './media';

/**
 * Set VITE_SITE_URL in .env.production (e.g., https://yooigames.com) before deploying.
 */
export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://yooigames.vercel.app'
).replace(/\/+$/, '');

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  robots: string;
  ogType: 'website';
  ogImage: string;
  ogImageAlt: string;
  twitterCard: 'summary' | 'summary_large_image';
  jsonLd?: Record<string, unknown>[];
}

const SAME_AS_URLS = SOCIAL_LINKS.map((item) => item.href);

export const ORGANIZATION_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Yooi Games Studio',
  alternateName: 'Yooi Games',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo/yooi-games-logo.png`,
  sameAs: SAME_AS_URLS,
};

export const ICE_DRIFTER_GAME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: 'Ice Drifter',
  url: `${SITE_URL}/icedrifter`,
  image: `${SITE_URL}/screenshots/gameplay-3.png`,
  description:
    'Fast-paced 2D ice-skating action game by Yooi Games Studio. Slide across normal and control-loss ice, dodge sharks and Bomb Fish, and play solo offline or online multiplayer on PC and Mobile.',
  genre: ['Action', 'Arcade', '2D'],
  gamePlatform: ['PC', 'Android', 'Mobile'],
  operatingSystem: 'Windows, Android',
  playMode: ['SinglePlayer', 'MultiPlayer'],
  author: {
    '@type': 'Organization',
    name: 'Yooi Games Studio',
    url: `${SITE_URL}/`,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Yooi Games Studio',
    url: `${SITE_URL}/`,
  },
  trailer: {
    '@type': 'VideoObject',
    name: 'Ice Drifter — Official Trailer',
    description: 'Official gameplay trailer for Ice Drifter by Yooi Games Studio.',
    thumbnailUrl: 'https://i.ytimg.com/vi/WFxEsnysLmA/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/WFxEsnysLmA',
    contentUrl: 'https://www.youtube.com/watch?v=WFxEsnysLmA',
  },
};

export const ROUTE_SEO: Record<AppRoute, RouteSeoConfig> = {
  home: {
    title: 'Yooi Games Studio — Indie 2D Arcade Games | Ice Drifter',
    description:
      'Yooi Games Studio is an independent game studio making fast, playful 2D arcade games for PC and Mobile, including Ice Drifter.',
    canonicalPath: '/',
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website',
    ogImage: `${SITE_URL}/screenshots/gameplay-3.png`,
    ogImageAlt: 'Yooi Games Studio — Ice Drifter gameplay',
    twitterCard: 'summary_large_image',
    jsonLd: [ORGANIZATION_JSON_LD],
  },
  icedrifter: {
    title: 'Ice Drifter — 2D Ice-Skating Action Game | Yooi Games Studio',
    description:
      'Slide on normal and control-loss ice, dodge Paddle Sharks, Harpoon Sharks, and Bomb Fish, and chain warp portals. Play Ice Drifter solo offline or online multiplayer on PC and Mobile.',
    canonicalPath: '/icedrifter',
    robots: 'index, follow, max-image-preview:large, max-video-preview:-1',
    ogType: 'website',
    ogImage: `${SITE_URL}/screenshots/gameplay-3.png`,
    ogImageAlt: 'Ice Drifter 2D ice-skating action gameplay screenshot',
    twitterCard: 'summary_large_image',
    jsonLd: [ORGANIZATION_JSON_LD, ICE_DRIFTER_GAME_JSON_LD],
  },
  'design-system': {
    title: 'Design System — Yooi Games Studio',
    description: 'Internal UI design system preview for Yooi Games Studio and Ice Drifter.',
    canonicalPath: '/',
    robots: 'noindex, nofollow',
    ogType: 'website',
    ogImage: `${SITE_URL}/logo/yooi-games-logo.png`,
    ogImageAlt: 'Yooi Games Studio logo',
    twitterCard: 'summary',
  },
};
