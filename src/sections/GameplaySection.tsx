import { GAME_SCREENSHOTS, GAME_SPRITES } from '../config/media';
import { Section, SpriteSheet } from '../design-system';
import './sections.css';

const IDLE_CAST = [
  { name: 'Seal', src: GAME_SPRITES.sealIdle, frames: 8, size: 84, dur: 1.0 },
  { name: 'Bomb Fish', src: GAME_SPRITES.bombFishIdle, frames: 8, size: 84, dur: 0.95 },
  { name: 'Paddle Shark', src: GAME_SPRITES.paddleSharkIdle, frames: 8, size: 84, dur: 0.95 },
  { name: 'Harpoon Shark', src: GAME_SPRITES.harpoonSharkIdle, frames: 8, size: 84, dur: 0.95 },
  { name: 'Turtle', src: GAME_SPRITES.turtleIdle, frames: 10, size: 88, dur: 1.1 },
];

export function GameplaySection() {
  return (
    <Section id="gameplay" ground="slate" title="In the Game">
      <div className="shot-grid">
        <article className="shot-item">
          <div className="shot-item__frame">
            <img src={GAME_SCREENSHOTS.sharkAmbush} alt="Dodging shark enemies on ice" />
          </div>
          <div className="shot-item__body">
            <div className="shot-item__head">
              <SpriteSheet
                src={GAME_SPRITES.bombFishIdle}
                frames={8}
                size={44}
                durationSec={0.95}
              />
              <h3 className="shot-item__title">Dodge Patrols</h3>
            </div>
            <p className="shot-item__desc">
              Read enemy timing and weave past Paddle Sharks, Harpoon Sharks, and Bomb Fish.
            </p>
          </div>
        </article>

        <article className="shot-item">
          <div className="shot-item__frame">
            <img src={GAME_SCREENSHOTS.snowBridge} alt="Skating across narrow snow bridges" />
          </div>
          <div className="shot-item__body">
            <div className="shot-item__head">
              <SpriteSheet
                src={GAME_SPRITES.sealSkate}
                frames={8}
                size={44}
                durationSec={0.85}
              />
              <h3 className="shot-item__title">Hold Your Line</h3>
            </div>
            <p className="shot-item__desc">
              Cross narrow ice bridges and tight corners across handcrafted island courses.
            </p>
          </div>
        </article>

        <article className="shot-item">
          <div className="shot-item__frame">
            <img src={GAME_SCREENSHOTS.icePath} alt="Portals, save points, and islands" />
          </div>
          <div className="shot-item__body">
            <div className="shot-item__head">
              <img
                src={GAME_SPRITES.portal}
                alt=""
                aria-hidden="true"
                width={42}
                height={32}
                className="pixel-art"
              />
              <h3 className="shot-item__title">Chain Portals</h3>
            </div>
            <p className="shot-item__desc">
              Link portals, save points, and direction changers to reach the goal.
            </p>
          </div>
        </article>
      </div>

      {/* Animated Idle Characters Strip */}
      <div className="id-cast-strip" aria-label="Ice Drifter animated characters">
        <h3 className="id-cast-strip__title">Characters &amp; Enemies</h3>
        <div className="id-cast-grid">
          {IDLE_CAST.map((char) => (
            <div key={char.name} className="id-cast-card">
              <div className="id-cast-card__stage">
                <SpriteSheet
                  src={char.src}
                  frames={char.frames}
                  size={char.size}
                  durationSec={char.dur}
                  ariaLabel={`${char.name} idle animation`}
                />
              </div>
              <span className="id-cast-card__name">{char.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
