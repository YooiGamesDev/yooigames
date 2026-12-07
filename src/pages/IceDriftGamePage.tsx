import { GameplaySection } from '../sections/GameplaySection';
import { Hero } from '../sections/Hero';
import type { AppRoute } from '../sections/Navbar';
import { PlatformsSection } from '../sections/PlatformsSection';
import { TrailerSection } from '../sections/TrailerSection';
import { WorldSection } from '../sections/WorldSection';
import './IceDrifterPage.css';

interface IceDriftGamePageProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function IceDriftGamePage({ onNavigate }: IceDriftGamePageProps) {
  return (
    <div className="icedrifter-page">
      <Hero onBackToStudio={() => onNavigate('home')} />
      <TrailerSection />
      <WorldSection />
      <GameplaySection />
      <PlatformsSection />
    </div>
  );
}
