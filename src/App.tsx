import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedCollection } from './components/FeaturedCollection';
import { HowItWorks } from './components/HowItWorks';
import { FabricShowcase } from './components/FabricShowcase';
import { AboutPage } from './components/AboutPage';
import { ServicesLookbook } from './components/ServicesLookbook';
import { AtelierFAQ } from './components/AtelierFAQ';
import { Testimonials } from './components/Testimonials';
import { InstagramFeed } from './components/InstagramFeed';
import { ContactLocation } from './components/ContactLocation';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { CustomOrderModal } from './components/CustomOrderModal';
import { PolicyModal, PolicyType } from './components/PolicyModal';
import { NavigationTab, LookbookItem } from './types';
import { BRAND_INFO } from './data/fashionData';
import { getGeneralWhatsAppUrl } from './utils/whatsapp';
import { MessageCircle, Scissors, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [isCustomOrderOpen, setIsCustomOrderOpen] = useState<boolean>(false);
  const [selectedLookbookForOrder, setSelectedLookbookForOrder] = useState<LookbookItem | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  // Helper to open custom order modal for a specific style
  const handleSelectForCustomOrder = (item: LookbookItem) => {
    setSelectedLookbookForOrder(item);
    setIsCustomOrderOpen(true);
  };

  // Helper to open general custom order modal
  const handleOpenGeneralCustomOrder = () => {
    setSelectedLookbookForOrder(null);
    setIsCustomOrderOpen(true);
  };

  // Scroll to top when active tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1815] selection:bg-[#C9A96E] selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCustomOrder={handleOpenGeneralCustomOrder}
      />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        
        {/* ========================================================================= */}
        {/* 1. HOME VIEW                                                              */}
        {/* ========================================================================= */}
        {activeTab === 'home' && (
          <div className="animate-in fade-in duration-200">
            {/* Hero Section */}
            <Hero
              onExploreLookbook={() => setActiveTab('lookbook')}
              onOpenCustomOrder={handleOpenGeneralCustomOrder}
              onNavigateServices={() => setActiveTab('services')}
            />

            {/* Featured Fashion Showpieces */}
            <FeaturedCollection
              onSelectForCustomOrder={handleSelectForCustomOrder}
              onExploreFullLookbook={() => setActiveTab('lookbook')}
            />

            {/* How It Works (Bespoke 4-Step Journey) */}
            <HowItWorks onOpenCustomOrder={handleOpenGeneralCustomOrder} />

            {/* Heritage Fabrics Library */}
            <FabricShowcase />

            {/* Atelier FAQ Section */}
            <AtelierFAQ />

            {/* Testimonials & Social Proof */}
            <Testimonials />

            {/* Social Media Behind-the-Scenes Feed */}
            <InstagramFeed />

            {/* Conversion Banner */}
            <section className="py-16 bg-[#1A1815] text-white relative overflow-hidden border-t border-[#2C2824]">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#C9A96E] text-xs uppercase tracking-widest font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Begin Your Nigerian Couture Journey</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight">
                  Have an Owambe, Wedding, or Gala Coming Up?
                </h2>
                <p className="text-xs sm:text-base text-[#D8CEBE] max-w-2xl mx-auto leading-relaxed">
                  Chat directly with Mona Fashion's master couturiers on WhatsApp. We provide instant fabric swatches, design advice, and express turnaround across Nigeria & worldwide.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <a
                    id="cta-banner-wa-btn"
                    href={getGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-semibold hover:bg-[#1EBE5D] transition-all shadow-xl active:scale-95 min-h-[48px]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>

                  <button
                    id="cta-banner-measure-btn"
                    onClick={handleOpenGeneralCustomOrder}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-white/40 text-white text-xs sm:text-sm font-medium hover:bg-white hover:text-[#1A1815] transition-colors min-h-[48px]"
                  >
                    <Scissors className="w-4 h-4 text-[#C9A96E]" />
                    <span>Enter Body Measurements</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ========================================================================= */}
        {/* 2. ATELIER FAQ VIEW                                                       */}
        {/* ========================================================================= */}
        {activeTab === 'faq' && (
          <div className="animate-in fade-in duration-200">
            <AtelierFAQ />
            <Testimonials />
          </div>
        )}

        {/* ========================================================================= */}
        {/* 3. ABOUT & ATELIER VIEW                                                   */}
        {/* ========================================================================= */}
        {activeTab === 'about' && (
          <div className="animate-in fade-in duration-200">
            <AboutPage onOpenCustomOrder={handleOpenGeneralCustomOrder} />
            <AtelierFAQ />
            <Testimonials />
            <InstagramFeed />
          </div>
        )}

        {/* ========================================================================= */}
        {/* 4. SERVICES & LOOKBOOK VIEW                                               */}
        {/* ========================================================================= */}
        {(activeTab === 'services' || activeTab === 'lookbook') && (
          <div className="animate-in fade-in duration-200">
            <ServicesLookbook
              onSelectForCustomOrder={handleSelectForCustomOrder}
              onOpenCustomOrderGeneral={handleOpenGeneralCustomOrder}
            />
            <FabricShowcase />
            <AtelierFAQ />
            <Testimonials />
          </div>
        )}

        {/* ========================================================================= */}
        {/* 5. CONTACT & MAP VIEW                                                     */}
        {/* ========================================================================= */}
        {activeTab === 'contact' && (
          <div className="animate-in fade-in duration-200">
            <ContactLocation />
            <AtelierFAQ />
            <InstagramFeed />
          </div>
        )}

      </main>

      {/* Persistent Floating WhatsApp Concierge Widget */}
      <FloatingWhatsApp />

      {/* Custom Order & Measurement Studio Modal */}
      <CustomOrderModal
        isOpen={isCustomOrderOpen}
        onClose={() => setIsCustomOrderOpen(false)}
        initialLookbookItem={selectedLookbookForOrder}
      />

      {/* Policy & Terms Modal */}
      <PolicyModal
        policyType={activePolicy}
        onClose={() => setActivePolicy(null)}
      />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenCustomOrder={handleOpenGeneralCustomOrder}
        onOpenPolicy={(type) => setActivePolicy(type)}
      />

    </div>
  );
}
