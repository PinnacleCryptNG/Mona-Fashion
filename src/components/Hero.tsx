import React from 'react';
import { MessageCircle, ArrowRight, Scissors, Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/fashionData';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

interface HeroProps {
  onExploreLookbook: () => void;
  onOpenCustomOrder: () => void;
  onNavigateServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreLookbook,
  onOpenCustomOrder,
  onNavigateServices,
}) => {
  return (
    <section id="hero-section" className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 bg-[#FAF8F5]">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Atelier Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E3DAC9] text-xs text-[#7A6F5D] tracking-wide shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#8C6D37]"></span>
              <span className="uppercase tracking-[0.18em] text-[10px] sm:text-[11px] font-semibold text-[#171615]">
                Victoria Island & Maitama · 2026 Collection
              </span>
            </div>

            {/* Editorial Headline */}
            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.15] text-[#171615] tracking-tight">
                Royal Nigerian Regalia, <br className="hidden sm:inline" />
                <span className="italic font-normal text-[#8C6D37]">Bespoke Tailoring</span> & Owambe Couture.
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-[#5C5549] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Step into quintessential Nigerian luxury. From grand 3-piece Agbada regalia and snatched corseted Aso-Ebi gowns to handwoven Oyo Aso-Oke and Duchess silk Boubous — crafted to your exact proportions in Lagos and Abuja.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              
              <a
                id="hero-whatsapp-order-btn"
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#171615] text-white text-xs sm:text-sm font-medium hover:bg-[#2C2824] transition-all duration-200 shadow-md group active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>Order on WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-[#C9A96E] group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                id="hero-custom-measurement-btn"
                onClick={onOpenCustomOrder}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white border border-[#D5CABB] text-xs sm:text-sm font-medium text-[#171615] hover:border-[#171615] hover:bg-[#FAF8F5] transition-all duration-200 shadow-2xs"
              >
                <Scissors className="w-4 h-4 text-[#8C6D37]" />
                <span>Submit Measurements</span>
              </button>

              <button
                id="hero-explore-lookbook-btn"
                onClick={onExploreLookbook}
                className="w-full sm:w-auto text-xs font-semibold uppercase tracking-[0.18em] text-[#6B5E4B] hover:text-[#171615] transition-colors py-3 px-3 underline underline-offset-8"
              >
                View Collection
              </button>
            </div>

            {/* 3 Pillars */}
            <div className="pt-6 border-t border-[#E8E0D2] grid grid-cols-3 gap-4 text-left">
              <div className="space-y-1">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#171615] block">
                  Send Your Fabric
                </span>
                <p className="text-[10px] sm:text-[11px] text-[#6E6659] leading-tight">
                  Drop off Aso-Ebi or we source VIP Swiss lace
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#171615] block">
                  Express Turnaround
                </span>
                <p className="text-[10px] sm:text-[11px] text-[#6E6659] leading-tight">
                  48–72 hour rush options for weekend weddings
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#171615] block">
                  Worldwide DHL
                </span>
                <p className="text-[10px] sm:text-[11px] text-[#6E6659] leading-tight">
                  Tracked express to UK, US, Canada & Europe
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Hero Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden border border-[#E3DAC9] bg-white shadow-xl aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=1200&q=90"
                  alt="Mona Fashion Royal Nigerian Velvet Boubou & Agbada Model"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171615]/80 via-transparent to-transparent"></div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E3DAC9]/80 shadow-md text-[#171615]">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#8C6D37] font-bold block">
                        Signature Owambe Gown
                      </span>
                      <h2 className="font-serif text-sm sm:text-base font-semibold text-[#171615]">
                        The Emerald Velvet Corset
                      </h2>
                      <p className="text-[11px] text-[#6B5E4B]">Swarovski Crystals · Steel Boned Snatch</p>
                    </div>
                    <a
                      id="hero-floating-card-wa"
                      href={getGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-[#171615] text-white hover:bg-[#8C6D37] transition-colors shadow-xs"
                      title="Inquire on WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    </a>
                  </div>
                </div>

                {/* Top Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#171615]/85 backdrop-blur-sm text-white text-[10px] font-medium tracking-widest uppercase">
                  Mona Atelier · Lagos & Abuja
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
