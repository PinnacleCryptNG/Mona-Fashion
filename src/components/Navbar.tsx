import React, { useState } from 'react';
import { MessageCircle, Menu, X, Scissors, ChevronRight, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/fashionData';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { NavigationTab } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  onOpenCustomOrder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenCustomOrder,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'lookbook', label: 'Lookbook' },
    { id: 'services', label: 'Services' },
    { id: 'faq', label: 'FAQ' },
    { id: 'about', label: 'The Atelier' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tab: NavigationTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Main Header with New Logo Component & Refined Typography */}
      <header id="main-header" className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20">
            
            {/* Bespoke Logo with stylized emblem and clean typography */}
            <button
              id="brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="group focus:outline-none shrink-0"
              aria-label="Mona Fashion Home"
            >
              <Logo variant="dark" size="md" />
            </button>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-links" className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-xs uppercase tracking-[0.15em] transition-all relative py-2 whitespace-nowrap min-h-[44px] inline-flex items-center ${
                    activeTab === item.id
                      ? 'text-[#171615] font-bold'
                      : 'text-[#665E52] hover:text-[#171615] font-medium'
                  }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <span className="absolute bottom-1.5 left-0 w-full h-[2px] bg-[#C5A059]" />
                  )}
                </button>
              ))}
            </nav>

            {/* Right Action CTA Buttons (Desktop) */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                id="header-custom-order-btn"
                onClick={onOpenCustomOrder}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#D5CABB] text-xs font-medium text-[#171615] hover:border-[#171615] hover:bg-white transition-all shadow-2xs whitespace-nowrap min-h-[44px]"
              >
                <Scissors className="w-3.5 h-3.5 text-[#8C6D37]" />
                <span>Custom Fit</span>
              </button>

              <a
                id="header-whatsapp-order-btn"
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#171615] text-white text-xs font-medium hover:bg-[#2C2824] transition-all shadow-sm group whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

            {/* Mobile Actions: Call, WhatsApp, Menu Toggle */}
            <div className="flex lg:hidden items-center gap-1.5">
              <a
                id="mobile-quick-call"
                href={`tel:${BRAND_INFO.phone}`}
                className="p-2.5 rounded-full bg-white border border-[#D5CABB] text-[#171615] min-w-[44px] min-h-[44px] hidden min-[400px]:flex items-center justify-center"
                aria-label="Call Atelier"
              >
                <Phone className="w-4 h-4 text-[#8C6D37]" />
              </a>

              <a
                id="mobile-quick-whatsapp"
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#171615] text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Order on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
              </a>

              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl text-[#171615] hover:bg-[#EBE4D8] focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-[#171615]" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className="lg:hidden border-t border-[#E8E0D2] bg-[#FAF8F5] px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-150">
            <div className="space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors flex items-center justify-between min-h-[44px] ${
                    activeTab === item.id
                      ? 'bg-[#EFE9DF] text-[#171615] font-bold'
                      : 'text-[#524B40] hover:bg-[#F2ECE2]'
                  }`}
                >
                  <span className="uppercase tracking-wider text-xs font-semibold">{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#A89F91]" />
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E8E0D2] space-y-2">
              <button
                id="mobile-drawer-custom-order"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCustomOrder();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#171615] text-xs font-medium text-[#171615] hover:bg-[#171615] hover:text-white transition-colors min-h-[44px]"
              >
                <Scissors className="w-3.5 h-3.5 text-[#8C6D37]" />
                <span>Submit Measurements Studio</span>
              </button>

              <a
                id="mobile-drawer-whatsapp-btn"
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#171615] text-white text-xs font-medium hover:bg-[#2C2824] shadow-md transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Chat & Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
