# IceDrift Design System

The IceDrift Design System keeps the official website visually consistent with the Unity 2D pixel-art game. All colors, borders, and typography are sampled directly from the game's UI and world assets.

## 1. Visual Foundations

### Color Tokens (`src/design-system/tokens/colors.css`)
- **Ink & Structure**: `--color-ink` (`#1D2230`) for bold comic/pixel outlines and bevel shadows.
- **Dark Grounds**: `--color-bg-deep` (`#0F1F29`) and `--color-bg-slate` (`#172E3C`) for hero, trailer cinema, and dark feature bands.
- **Glacial Sea & Primary Actions**: `--color-sea-teal` (`#449EA0`), `--color-teal-primary` (`#3F8E98`), and `--color-ivory-trim` (`#F4ECD8`) from `BigBlueButton_Regular.png`.
- **Warm Parchment**: `--color-parchment` (`#EFEAD2`) and `--color-parchment-edge` (`#C4B38B`) from `Banner.png` for high-contrast light sections.
- **Accent Actions**: `--color-coral` (`#EE5656`) with `--color-gold-trim` (`#F8E15E`) from `BigRedButton_Regular.png`.

### Typography (`src/design-system/tokens/typography.css`)
- **Display & Controls**: `PixelOperator` (`public/fonts/PixelOperator.ttf`, `PixelOperator-Bold.ttf`).
- **Body & Paragraphs**: `Plus Jakarta Sans` (16px base, `1.6` line-height) for crisp legibility on PC and Mobile.

### Layout & Responsive Rules (`src/design-system/tokens/layout.css`)
- **Container**: `.wrap` (`max-width: 1200px`, fluid side padding `clamp(1.125rem, 4vw, 2.5rem)`).
- **Breakpoints**:
  - PC Desktop: `>= 1024px` (verified at `1440x900` & `1024x768`)
  - Tablet: `768px–1023px` (verified at `768x1024`)
  - Mobile: `< 768px` (verified at `390x844`)
- **Pixel Art Rule**: Always apply `.pixel-art` (`image-rendering: pixelated`) to game sprites so they stay razor-sharp at any scale.

## 2. Core Components (`src/design-system/`)
- `Button`: `primary` (teal + ivory trim), `accent` (coral + gold trim), `ghost`, `ghost-dark`. Hover lifts `-2px`; active press compresses `+3px`.
- `Card`: `slate`, `parchment`, `teal`. Max 2 boxes deep.
- `RibbonBadge`: `teal`, `coral`, `parchment`, `slate`.
- `SpriteSheet`: Animates horizontal pixel-art sprite strips using CSS `steps()`.
- `VideoStage`: Responsive container supporting both `9:16` portrait YouTube Shorts and `16:9` widescreen HTML5 MP4 videos, configured via `src/config/media.ts`.
- `Section`: Full-width ground band (`deep`, `slate`, `parchment`, `teal`) with `.wrap` alignment and consistent vertical rhythm.

## 3. Live Preview
Open `?design-system` in the browser (or click **Design System** in the site footer) to inspect live swatches, typography, buttons, badges, cards, and sprites.
