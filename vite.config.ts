import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Generates dist/icedrifter/index.html with route-specific static SEO tags
 * (Open Graph, Twitter Cards, Canonical URL, and VideoGame JSON-LD) so social
 * link previews (Discord, X, Facebook, WhatsApp) and crawlers see Ice Drifter
 * metadata immediately without executing JavaScript.
 */
function staticRouteSeoPlugin(): Plugin {
  const siteUrl = (process.env.VITE_SITE_URL || 'https://yooigames.vercel.app').replace(/\/+$/, '');

  return {
    name: 'yooi-static-route-seo',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;

      let baseHtml = fs.readFileSync(indexFile, 'utf8');
      if (siteUrl !== 'https://yooigames.vercel.app') {
        baseHtml = baseHtml.replaceAll('https://yooigames.vercel.app', siteUrl);
        fs.writeFileSync(indexFile, baseHtml, 'utf8');
      }

      const iceTitle = 'Ice Drifter — 2D Ice-Skating Action Game | Yooi Games Studio';
      const iceDesc =
        'Slide on normal and control-loss ice, dodge Paddle Sharks, Harpoon Sharks, and Bomb Fish, and chain warp portals. Play Ice Drifter solo offline or online multiplayer on PC and Mobile.';
      const iceUrl = `${siteUrl}/icedrifter`;
      const iceImage = `${siteUrl}/screenshots/gameplay-3.png`;

      const iceJsonLd = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'VideoGame',
        name: 'Ice Drifter',
        url: iceUrl,
        image: iceImage,
        description: iceDesc,
        genre: ['Action', 'Arcade', '2D'],
        gamePlatform: ['PC', 'Android', 'Mobile'],
        operatingSystem: 'Windows, Android',
        playMode: ['SinglePlayer', 'MultiPlayer'],
        author: { '@type': 'Organization', name: 'Yooi Games Studio', url: `${siteUrl}/` },
        publisher: { '@type': 'Organization', name: 'Yooi Games Studio', url: `${siteUrl}/` },
        trailer: {
          '@type': 'VideoObject',
          name: 'Ice Drifter — Official Trailer',
          description: 'Official gameplay trailer for Ice Drifter by Yooi Games Studio.',
          thumbnailUrl: 'https://i.ytimg.com/vi/WFxEsnysLmA/maxresdefault.jpg',
          embedUrl: 'https://www.youtube.com/embed/WFxEsnysLmA',
          contentUrl: 'https://www.youtube.com/watch?v=WFxEsnysLmA',
        },
      });

      const iceHtml = baseHtml
        .replace(/<title>.*?<\/title>/s, `<title>${iceTitle}</title>`)
        .replace(
          /<meta\s+name="description"[\s\S]*?\/>/,
          `<meta name="description" content="${iceDesc}" />`
        )
        .replace(
          /<meta\s+name="robots"[\s\S]*?\/>/,
          `<meta name="robots" content="index, follow, max-image-preview:large, max-video-preview:-1" />`
        )
        .replace(
          /<link\s+rel="canonical"[\s\S]*?\/>/,
          `<link rel="canonical" href="${iceUrl}" />`
        )
        .replace(
          /<meta\s+property="og:title"[\s\S]*?\/>/,
          `<meta property="og:title" content="${iceTitle}" />`
        )
        .replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta property="og:description" content="${iceDesc}" />`
        )
        .replace(
          /<meta\s+property="og:url"[\s\S]*?\/>/,
          `<meta property="og:url" content="${iceUrl}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"[\s\S]*?\/>/,
          `<meta name="twitter:title" content="${iceTitle}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"[\s\S]*?\/>/,
          `<meta name="twitter:description" content="${iceDesc}" />`
        )
        .replace(
          '</head>',
          `  <script type="application/ld+json" data-seo-jsonld="true">${iceJsonLd}</script>\n  </head>`
        );

      const iceDir = path.join(distDir, 'icedrifter');
      fs.mkdirSync(iceDir, { recursive: true });
      fs.writeFileSync(path.join(iceDir, 'index.html'), iceHtml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRouteSeoPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});
