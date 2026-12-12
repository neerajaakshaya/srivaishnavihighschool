/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NavigateOptions, PageId } from './data/schoolData';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { TeamPage } from './pages/TeamPage';
import { TransportationPage } from './pages/TransportationPage';

const VALID_PAGES: PageId[] = [
  'home',
  'facilities',
  'team',
  'transportation',
  'gallery',
  'admissions',
  'contact',
];

function parseHash(): { page: PageId; sectionId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { page: 'home' };
  const [pagePart, sectionPart] = raw.split('#');
  if (VALID_PAGES.includes(pagePart as PageId)) {
    return { page: pagePart as PageId, sectionId: sectionPart || undefined };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<{ page: PageId; sectionId?: string }>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'Sri Vaishnavi High School — Magapet, Mulugu District',
      facilities: 'Facilities — Sri Vaishnavi High School',
      team: 'Our Team — Sri Vaishnavi High School',
      transportation: 'Transportation — Sri Vaishnavi High School',
      gallery: 'Photo Gallery — Sri Vaishnavi High School',
      admissions: 'Admissions — Sri Vaishnavi High School',
      contact: 'Contact Us — Sri Vaishnavi High School',
    };
    document.title = titles[route.page];

    if (route.sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(route.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [route]);

  const handleNavigate = useCallback(({ page, sectionId }: NavigateOptions) => {
    const nextHash = sectionId ? `#/${page}#${sectionId}` : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute({ page, sectionId });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar currentPage={route.page} onNavigate={handleNavigate} />

      {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
      {route.page === 'facilities' && <FacilitiesPage onNavigate={handleNavigate} />}
      {route.page === 'team' && <TeamPage onNavigate={handleNavigate} />}
      {route.page === 'transportation' && <TransportationPage onNavigate={handleNavigate} />}
      {route.page === 'gallery' && <GalleryPage onNavigate={handleNavigate} />}
      {route.page === 'admissions' && <AdmissionsPage onNavigate={handleNavigate} />}
      {route.page === 'contact' && <ContactPage />}

      <Footer currentPage={route.page} onNavigate={handleNavigate} />
    </div>
  );
}
