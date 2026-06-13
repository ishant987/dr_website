import { useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import ResearchPage from './pages/ResearchPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';
import AppointmentPage from './pages/AppointmentPage';
import type { AppRoute } from './types';

const validRoutes: AppRoute[] = [
  '/',
  '/about-us',
  '/treatments',
  '/research',
  '/resources',
  '/contact-us',
  '/appointment',
  '/about-clinic',
  '/dr-anirban-majumder',
  '/services',
  '/services/diabetes',
  '/services/thyroid',
  '/services/obesity',
  '/services/hormone-disorders',
  '/programmes/dsme-camp',
  '/courses',
  '/research-publications',
  '/contact'
];

function getRouteFromHash(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '').split('?')[0] || '/';
  return validRoutes.includes(hash as AppRoute) ? (hash as AppRoute) : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => getRouteFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const onNavigate = (route: AppRoute) => {
    window.location.hash = route === '/' ? '#/' : `#${route}`;
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentRoute) {
      case '/':
        return <HomePage onNavigate={onNavigate} />;
      case '/about-us':
      case '/about-clinic':
      case '/dr-anirban-majumder':
        return <AboutPage onNavigate={onNavigate} />;
      case '/treatments':
      case '/services':
      case '/services/diabetes':
      case '/services/thyroid':
      case '/services/obesity':
      case '/services/hormone-disorders':
        return <TreatmentsPage onNavigate={onNavigate} currentRoute={currentRoute} />;
      case '/research':
      case '/research-publications':
        return <ResearchPage onNavigate={onNavigate} />;
      case '/resources':
      case '/programmes/dsme-camp':
      case '/courses':
        return <ResourcesPage onNavigate={onNavigate} />;
      case '/contact-us':
      case '/contact':
        return <ContactPage onNavigate={onNavigate} />;
      case '/appointment':
        return <AppointmentPage onNavigate={onNavigate} />;
      default:
        return <HomePage onNavigate={onNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-slate-800">
      <SiteHeader currentRoute={currentRoute} onNavigate={onNavigate} />
      <main>{renderPage()}</main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}
