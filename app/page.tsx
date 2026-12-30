'use client';

import { useState } from 'react';
import { Header, MobileMenu } from '@/components/ui/header';
import { NavTabs, FeaturedBanner, WinnersSection, PastCampaignsSection, WhatsAppCard, Footer } from '@/components/home';
import { CAMPAIGN_FEATURED } from '@/lib/constants';

export default function Home() {
  const [activeTab, setActiveTab] = useState('campanhas');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePurchase = () => {
    window.location.href = '/purchase';
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white">
      <Header onMenuClick={() => setMobileMenuOpen(true)} />
      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="pb-24 max-w-2xl mx-auto">
        <FeaturedBanner campaign={CAMPAIGN_FEATURED} onPurchase={handlePurchase} />
        <WinnersSection />
        <PastCampaignsSection />
        <WhatsAppCard />
        <Footer />
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-50 sm:hidden">
        <button
          onClick={handlePurchase}
          className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-red-600/30 flex items-center justify-center gap-2 uppercase tracking-tighter"
        >
          ADQUIRIR COTAS
        </button>
      </div>
    </div>
  );
}
