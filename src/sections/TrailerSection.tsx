import { GAME_VIDEOS } from '../config/media';
import { Section, VideoStage } from '../design-system';

export function TrailerSection() {
  return (
    <Section
      id="trailer"
      ground="slate"
      title="Trailer & Clips"
      lead="Watch gameplay straight from Ice Drifter."
    >
      <VideoStage clips={GAME_VIDEOS} />
    </Section>
  );
}
