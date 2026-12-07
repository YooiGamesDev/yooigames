import { GAME_SPRITES } from '../config/media';
import { Section, SpriteSheet } from '../design-system';
import './sections.css';

export function PlatformsSection() {
  return (
    <Section id="platforms" ground="parchment">
      <div className="id-platforms-head">
        <h2 className="ds-section__title">Platforms &amp; Modes</h2>
        <SpriteSheet
          src={GAME_SPRITES.sealSkate}
          frames={8}
          size={64}
          durationSec={0.85}
          ariaLabel="Ice Drifter skater"
        />
      </div>

      <div className="platforms-grid">
        <div className="platform-block">
          <h3 className="platform-block__title">PC &amp; Mobile</h3>
          <p className="platform-block__desc">
            Keyboard and gamepad controls on desktop, plus a responsive on-screen joystick tuned
            for Android touch play.
          </p>
        </div>

        <div className="platform-block">
          <h3 className="platform-block__title">Offline &amp; Online</h3>
          <p className="platform-block__desc">
            Play solo offline at your own pace, or join online multiplayer sessions through Epic
            Online Services.
          </p>
        </div>
      </div>
    </Section>
  );
}
