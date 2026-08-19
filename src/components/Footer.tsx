import React from 'react';
import { BRAND_INFO } from '../data/fashionData';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { NavigationTab } from '../types';
import { PolicyType } from './PolicyModal';
import { MessageCircle, Scissors, Instagram, MapPin, Phone, Mail, Clock, ArrowUp, HelpCircle } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  setActiveTab: (tab: NavigationTab) => void;
  onOpenCustomOrder: () => void;
  onOpenPolicy: (type: PolicyType) => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onOpenCustomOrder,
  onOpenPolicy,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (tab: NavigationTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#171615] text-[#D8CEBE] border-t border-[#2C2824] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Footer: Brand Philosophy & Quick Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#2C2824] items-center">
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start">
              <Logo variant="light" size="lg" />
            </div>
            <p className="text-xs sm:text-sm text-[#A89F91] max-w-xl font-normal leading-relaxed">
              Grand Agbada Regalia, Corseted Aso-Ebi Gowns, Handwoven Aso-Oke Bridal Ensembles, and Regal Silk Boubous crafted in Lagos and Abuja for discerning clients worldwide.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-3.5">
            <button
              id="footer-custom-measurements-btn"
              onClick={onOpenCustomOrder}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#C5A059]/50 text-xs font-medium text-[#C5A059] hover:bg-[#C5A059] hover:text-[#171615] transition-colors flex items-center justify-center gap-2 min-h-[44px]"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>Measurement Studio</span>
            </button>

            <a
              id="footer-whatsapp-order-btn"
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-2 shadow-lg min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Middle Footer: 4 Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
          
          {/* Column 1: Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-white">
              Atelier Pages
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="hover:text-white transition-colors py-1 block text-left"
                >
                  Home & Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('lookbook')}
                  className="hover:text-white transition-colors py-1 block text-left"
                >
                  Lookbook & 2026 Attires
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="hover:text-white transition-colors py-1 block text-left"
                >
                  Bespoke Services & Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('faq')}
                  className="hover:text-white text-[#C5A059] font-medium transition-colors py-1 block text-left flex items-center gap-1.5"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Atelier FAQ & Guide</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="hover:text-white transition-colors py-1 block text-left"
                >
                  About the Designer & Artisans
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="hover:text-white transition-colors py-1 block text-left"
                >
                  Atelier Map & Fittings
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Offerings */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-white">
              Couture Specialities
            </h3>
            <ul className="space-y-2.5 text-[#A89F91]">
              <li>Grand 3-Piece Agbada Regalia</li>
              <li>Snatched Waist Corseted Aso-Ebi</li>
              <li>Rich Auntie Duchess Silk Boubous</li>
              <li>Handwoven Oyo Aso-Oke Bridal Sets</li>
              <li>Imperial George Ceremonial Wrappers</li>
              <li>Executive Senator Kaftan Suits</li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-white">
              Salons & Direct Contact
            </h3>
            <div className="space-y-3 text-[#A89F91]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href={`tel:${BRAND_INFO.phone}`} className="hover:text-white transition-colors">
                  {BRAND_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A059] hover:underline"
                >
                  Lagos/Abuja WhatsApp Concierge
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Mon – Sat: 9:30 AM – 7:30 PM WAT</span>
              </div>
            </div>
          </div>

          {/* Column 4: Client Policies & Socials */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-white">
              Atelier Policies
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => onOpenPolicy('custom-order')}
                  className="hover:text-white transition-colors text-left py-1 block"
                >
                  Custom Order & Tailoring Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('measurement-disclaimer')}
                  className="hover:text-white transition-colors text-left py-1 block"
                >
                  Measurement Accuracy Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('delivery')}
                  className="hover:text-white transition-colors text-left py-1 block"
                >
                  Worldwide DHL Shipping Terms
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-white transition-colors text-left py-1 block"
                >
                  Client Privacy & VIP Discretion
                </button>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C5A059] hover:text-white font-medium min-h-[44px]"
              >
                <Instagram className="w-4 h-4" />
                <span>{BRAND_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 border-t border-[#2C2824] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7265]">
          <p>© {new Date().getFullYear()} Mona Fashion Nigerian Haute Couture. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#A89F91] hover:text-[#C5A059] transition-colors py-2 min-h-[44px]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
