import { GAME_SCREENSHOTS } from '../config/media';
import { Section } from '../design-system';
import './sections.css';

export function WorldSection() {
  return (
    <Section id="world" ground="parchment">
      <div className="editorial-split">
        <div className="editorial-split__body">
          <span className="editorial-split__kicker">Ice Physics</span>
          <h2 className="editorial-split__title">Three Surfaces. One Run.</h2>
          <p className="editorial-split__desc">
            Every tile changes your traction. Use grass to stop and aim, carve turns on normal ice,
            and commit to your trajectory across control-loss ice.
          </p>
        </div>

        <div className="editorial-split__media">
          <img
            src={GAME_SCREENSHOTS.icePath}
            alt="Ice Drifter grass, normal ice, and control-loss ice"
          />
        </div>
      </div>

      <div className="surface-rows">
        <div className="surface-row surface-row--grass">
          <h3 className="surface-row__title">Grass</h3>
          <p className="surface-row__desc">
            Full grip for clean stops, sharp pivots, and lining up your next slide.
          </p>
        </div>
        <div className="surface-row surface-row--ice1">
          <h3 className="surface-row__title">Normal Ice</h3>
          <p className="surface-row__desc">
            Carry momentum through turns while dodging patrols and narrow island edges.
          </p>
        </div>
        <div className="surface-row surface-row--ice2">
          <h3 className="surface-row__title">Control-Loss Ice</h3>
          <p className="surface-row__desc">
            Pure momentum across direction changers, deadzones, and warp portals.
          </p>
        </div>
      </div>
    </Section>
  );
}
