import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AnnouncementBanner } from '../common/AnnouncementBanner';
import { AboutCreatorFooterSection } from './AboutCreatorFooterSection';
import { MobileBottomNav } from './MobileBottomNav';
import { AppBackground } from './AppBackground';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative text-slate-900 dark:text-slate-100 transition-colors">
      {/* Dynamic Ambient Background with Aurora Orbs and Dot-Matrix Grid */}
      <AppBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <AnnouncementBanner />
        <Navbar />
        <main className="flex-1 pb-20 md:pb-0">
          <Outlet />
        </main>
        <AboutCreatorFooterSection />
        <Footer />
        <MobileBottomNav />
      </div>
    </div>
  );
};
