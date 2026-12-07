import { useEffect, useState } from 'react';
import { DesignSystemPreview } from './design-system/DesignSystemPreview';
import { useSeo } from './hooks/useSeo';
import { IceDriftGamePage } from './pages/IceDriftGamePage';
import { StudioHomePage } from './pages/StudioHomePage';
import { Footer } from './sections/Footer';
import { Navbar, type AppRoute } from './sections/Navbar';

function resolveRouteFromLocation(): AppRoute {
  if (import.meta.env.DEV) {
    const params = new URLSearchParams(window.location.search);
    if (params.has('design-system')) return 'design-system';
  }

  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  if (path === '/icedrifter' || path === '/games/icedrift' || path === '/games/icedrifter') {
    return 'icedrifter';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(resolveRouteFromLocation);

  useEffect(() => {
    const onPopState = () => setRoute(resolveRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useSeo(route);

  const navigate = (nextRoute: AppRoute, hash?: string) => {
    let nextUrl = '/';
    if (nextRoute === 'icedrifter') {
      nextUrl = `/icedrifter${hash ?? ''}`;
    } else if (nextRoute === 'design-system' && import.meta.env.DEV) {
      nextUrl = '/?design-system=1';
    } else {
      nextUrl = `/${hash ?? ''}`;
    }

    if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute(nextRoute);

    if (hash) {
      requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (import.meta.env.DEV && route === 'design-system') {
    return <DesignSystemPreview onBack={() => navigate('home')} />;
  }

  return (
    <>
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main>
        {route === 'icedrifter' ? (
          <IceDriftGamePage onNavigate={navigate} />
        ) : (
          <StudioHomePage onNavigate={navigate} />
        )}
      </main>
      <Footer currentRoute={route} onNavigate={navigate} />
    </>
  );
}

export default App;
