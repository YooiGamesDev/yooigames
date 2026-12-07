export interface VideoClip {
  id: string;
  label: string;
  title: string;
  description: string;
  /** 'portrait' for 9:16 YouTube Shorts, 'landscape' for 16:9 videos */
  aspect: 'portrait' | 'landscape';
  /** Local MP4/WebM path under public/videos/ */
  src?: string;
  /** YouTube embed URL (e.g., https://www.youtube.com/embed/VIDEO_ID) */
  youtubeEmbedUrl?: string;
  /** Optional external watch link */
  externalUrl?: string;
}

/**
 * Central Media Configuration
 * Swap video files or YouTube embeds here without touching page components.
 */
export const GAME_VIDEOS: VideoClip[] = [
  {
    id: 'youtube-trailer',
    label: 'Official Trailer',
    title: 'Ice Drifter — Official Trailer',
    description: 'Watch Ice Drifter gameplay on YouTube.',
    aspect: 'landscape',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/WFxEsnysLmA?rel=0&modestbranding=1',
    externalUrl: 'https://www.youtube.com/watch?v=WFxEsnysLmA',
  },
];

export interface SocialLink {
  id: 'youtube' | 'x' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    handle: '@yooigamesstudio3434',
    href: 'https://www.youtube.com/@yooigamesstudio3434',
  },
  {
    id: 'x',
    label: 'X / Twitter',
    handle: '@YooiGamesDev',
    href: 'https://x.com/YooiGamesDev',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@icedrifter.official',
    href: 'https://www.instagram.com/icedrifter.official/',
  },
];

export const STUDIO_BRAND = {
  name: 'Yooi Games Studio',
  shortName: 'YooiGames',
  logo: '/logo/yooi-games-logo.png',
  iceDrifterLogo: '/logo/ice-drifter-logo.png',
} as const;

export const GAME_SCREENSHOTS = {
  heroPoster: '/screenshots/gameplay-3.png',
  icePath: '/screenshots/gameplay-1.png',
  snowBridge: '/screenshots/gameplay-2.png',
  sharkAmbush: '/screenshots/gameplay-3.png',
} as const;

export const GAME_SPRITES = {
  sealSkate: '/sprites/seal-skate.png',
  sealIdle: '/sprites/seal-idle.png',
  warriorIdle: '/sprites/warrior-idle.png',
  sheepBouncing: '/sprites/sheep-bouncing.png',
  cloud1: '/sprites/cloud-1.png',
  cloud2: '/sprites/cloud-2.png',
  bombFishAvatar: '/sprites/bomb-fish-avatar.png',
  bombFishIdle: '/sprites/bomb-fish-idle.png',
  harpoonSharkAvatar: '/sprites/harpoon-shark-avatar.png',
  harpoonSharkIdle: '/sprites/harpoon-shark-idle.png',
  paddleSharkIdle: '/sprites/paddle-shark-idle.png',
  turtleAvatar: '/sprites/turtle-avatar.png',
  turtleIdle: '/sprites/turtle-idle.png',
  portal: '/sprites/portal.png',
  castle: '/sprites/castle.png',
  tower: '/sprites/tower.png',
  waterRocks: '/sprites/water-rocks.png',
} as const;
