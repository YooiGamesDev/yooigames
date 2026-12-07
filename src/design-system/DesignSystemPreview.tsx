import { GAME_SPRITES } from '../config/media';
import { Button, Card, RibbonBadge, Section, SpriteSheet } from './index';
import './DesignSystemPreview.css';

interface DesignSystemPreviewProps {
  onBack: () => void;
}

const SWATCHES = [
  { name: 'Studio Black', token: '--color-black', hex: '#000000' },
  { name: 'Ink Dark', token: '--color-ink', hex: '#111827' },
  { name: 'Pure White', token: '--color-white', hex: '#FFFFFF' },
  { name: 'Light Surface', token: '--color-surface-light', hex: '#F4F7FB' },
  { name: 'Studio Blue', token: '--color-brand-blue', hex: '#2D85F3' },
  { name: 'Sea Teal', token: '--color-sea-teal', hex: '#2EB6C4' },
  { name: 'Sky Bright', token: '--color-sky-top', hex: '#7EE3F5' },
  { name: 'Coral Accent', token: '--color-coral', hex: '#FF4F5A' },
  { name: 'Sunny Gold', token: '--color-gold', hex: '#FFD43B' },
  { name: 'Fresh Grass', token: '--color-grass', hex: '#4DC454' },
];

export function DesignSystemPreview({ onBack }: DesignSystemPreviewProps) {
  return (
    <div className="dsp-page">
      <header className="dsp-header">
        <div className="wrap dsp-header__inner">
          <div className="dsp-header__title">
            <SpriteSheet src={GAME_SPRITES.sealSkate} frames={8} size={44} />
            <span>Ice Drifter Design System</span>
          </div>
          <Button variant="primary" size="sm" onClick={onBack}>
            ← Back to Site
          </Button>
        </div>
      </header>

      <main>
        <Section
          id="ds-colors"
          ground="deep"
          badge="01 · Tokens"
          title="Color Palette"
          lead="Sampled directly from Ice Drifter Unity assets: Water Background, BigBlueButton, BigRedButton, Banner, and Seal sprites."
        >
          <div className="dsp-grid-swatches">
            {SWATCHES.map((swatch) => (
              <div key={swatch.token} className="dsp-swatch">
                <div className="dsp-swatch__color" style={{ backgroundColor: swatch.hex }} />
                <div className="dsp-swatch__info">
                  <strong className="dsp-swatch__name">{swatch.name}</strong>
                  <span className="dsp-swatch__token">{swatch.token}</span>
                  <span className="dsp-swatch__token">{swatch.hex}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="ds-typography"
          ground="parchment"
          badge="02 · Typography"
          badgeTone="parchment"
          title="Display & Body Scale"
          lead="PixelOperator carries game identity on headings and arcade buttons; Plus Jakarta Sans keeps body copy effortless to read."
        >
          <div className="dsp-type-stack">
            <div>
              <span className="dsp-swatch__token" style={{ color: 'var(--color-text-dark-muted)' }}>
                --text-hero · PixelOperator Bold
              </span>
              <h1 style={{ fontSize: 'var(--text-hero)', lineHeight: 'var(--leading-tight)' }}>
                Ice Drifter
              </h1>
            </div>
            <div>
              <span className="dsp-swatch__token" style={{ color: 'var(--color-text-dark-muted)' }}>
                --text-h2 · PixelOperator Bold
              </span>
              <h2 style={{ fontSize: 'var(--text-h2)', lineHeight: 'var(--leading-tight)' }}>
                Master Every Surface
              </h2>
            </div>
            <div>
              <span className="dsp-swatch__token" style={{ color: 'var(--color-text-dark-muted)' }}>
                --text-h3 · PixelOperator Bold
              </span>
              <h3 style={{ fontSize: 'var(--text-h3)' }}>Normal Ice vs. Control-Loss Ice</h3>
            </div>
            <div>
              <span className="dsp-swatch__token" style={{ color: 'var(--color-text-dark-muted)' }}>
                --text-body · Plus Jakarta Sans 16px / 1.6
              </span>
              <p style={{ maxWidth: 640 }}>
                Slide, drift, and chain portals across frozen islands in a fast-paced 2D ice-skating
                action arcade built for both PC precision and mobile touch play.
              </p>
            </div>
          </div>
        </Section>

        <Section
          id="ds-components"
          ground="deep"
          badge="03 · Components"
          title="Buttons, Badges & Cards"
          lead="Tactile 2D bevelled controls with bold ink outlines, hover lift, and click compression."
        >
          <div className="dsp-type-stack">
            <div className="dsp-row">
              <Button variant="primary">Primary Teal</Button>
              <Button variant="accent">Accent Coral</Button>
              <Button variant="ghost">Ghost Light</Button>
              <Button variant="primary" size="sm">
                Small Action
              </Button>
              <Button variant="accent" size="lg">
                Large CTA
              </Button>
            </div>

            <div className="dsp-row">
              <RibbonBadge tone="teal">Teal Badge</RibbonBadge>
              <RibbonBadge tone="coral">Coral Badge</RibbonBadge>
              <RibbonBadge tone="parchment">Parchment Badge</RibbonBadge>
              <RibbonBadge tone="slate">Slate Badge</RibbonBadge>
            </div>

            <div className="dsp-cards">
              <Card tone="slate" interactive>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '0.5rem' }}>Slate Card</h3>
                <p style={{ color: 'var(--color-text-light-muted)' }}>
                  Used on dark abyss sections for feature blocks and media metadata.
                </p>
              </Card>
              <Card tone="parchment" interactive>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '0.5rem' }}>
                  Parchment Card
                </h3>
                <p style={{ color: 'var(--color-text-dark-muted)' }}>
                  Inspired by Banner.png with warm aged edge depth and high-contrast ink text.
                </p>
              </Card>
              <Card tone="teal" interactive>
                <h3 style={{ fontSize: 'var(--text-h3)', marginBottom: '0.5rem' }}>Teal Card</h3>
                <p style={{ color: 'var(--color-text-light-muted)' }}>
                  Frosted sea-teal surface for ice mechanics and highlight callouts.
                </p>
              </Card>
            </div>

            <div className="dsp-row" style={{ paddingTop: 'var(--space-4)' }}>
              <SpriteSheet src={GAME_SPRITES.sealSkate} frames={8} size={96} ariaLabel="Seal skating" />
              <SpriteSheet src={GAME_SPRITES.warriorIdle} frames={8} size={96} ariaLabel="Warrior idle" />
              <img
                src={GAME_SPRITES.bombFishAvatar}
                alt="Bomb Fish"
                width={80}
                height={80}
                className="pixel-art"
              />
              <img
                src={GAME_SPRITES.portal}
                alt="Portal"
                width={96}
                height={72}
                className="pixel-art"
              />
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}
