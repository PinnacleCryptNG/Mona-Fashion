import React, { useState } from 'react';
import { SERVICES, LOOKBOOK_ITEMS } from '../data/fashionData';
import { ServiceItem, LookbookItem } from '../types';
import { getServiceWhatsAppUrl, getLookbookWhatsAppUrl, getFittingAppointmentUrl } from '../utils/whatsapp';
import { Scissors, MessageCircle, Sparkles, Clock, CheckCircle2, Search, ArrowRight, Filter, ShieldCheck } from 'lucide-react';

interface ServicesLookbookProps {
  onSelectForCustomOrder: (item: LookbookItem) => void;
  onOpenCustomOrderGeneral: () => void;
}

export const ServicesLookbook: React.FC<ServicesLookbookProps> = ({
  onSelectForCustomOrder,
  onOpenCustomOrderGeneral,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Luxury Agbada & Regalia',
    'Corseted Aso-Ebi & Gowns',
    'Regal Boubou & Bubu',
    'Traditional Bridal & Aso-Oke',
    'Senator & Contemporary Suits',
    'Iro & Buba / Native Sets',
  ];

  const filteredItems = LOOKBOOK_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.fabricInfo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="services-lookbook-page" className="py-12 sm:py-20 space-y-20">
      
      {/* ========================================================================= */}
      {/* 1. BESPOKE SERVICES & PRICING MENU                                        */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Atelier Menu & Tailoring Services</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
            Nigerian Bespoke Tailoring Services
          </h1>
          <p className="text-xs sm:text-base text-[#6B5E4B] max-w-2xl mx-auto leading-relaxed">
            Whether providing your own Aso-Ebi wedding fabric or selecting from our in-house VIP Swiss Voile, Aso-Oke, and Italian Wool collection, our master tailors guarantee perfection.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`bg-white rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl ${
                service.isSignature
                  ? 'border-[#C9A96E] ring-1 ring-[#C9A96E]/40'
                  : 'border-[#E3DAC9] hover:border-[#C9A96E]'
              }`}
            >
              {/* Image & Signature Header */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE2D5]">
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                
                {service.isSignature && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#C9A96E] text-[#1A1815] text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    Signature Nigerian Couture
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] uppercase tracking-wider text-[#C9A96E] font-semibold block">
                    {service.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight drop-shadow-xs">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#524B40] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2 pt-2 border-t border-[#F4EFE6]">
                    {service.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#6B5E4B]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6D37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="pt-4 border-t border-[#E8E0D2] space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#A89F91] block">Price Guide</span>
                      <span className="font-serif text-base sm:text-lg font-bold text-[#1A1815]">
                        {service.startingPriceNaira}
                      </span>
                      <span className="text-[11px] text-[#7A7265] ml-1">({service.startingPriceUSD})</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase tracking-wider text-[#A89F91] block">Turnaround</span>
                      <span className="text-xs font-semibold text-[#8C6D37] flex items-center gap-1 justify-end">
                        <Clock className="w-3 h-3" />
                        {service.turnaround}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      id={`service-fitting-btn-${service.id}`}
                      href={getFittingAppointmentUrl(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors flex items-center justify-center gap-1 text-center min-h-[44px]"
                    >
                      <span>Book Salon Fitting</span>
                    </a>

                    <a
                      id={`service-wa-btn-${service.id}`}
                      href={getServiceWhatsAppUrl(service)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-1 shadow-sm min-h-[44px]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Order on WA</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 2. FULL INTERACTIVE NIGERIAN LOOKBOOK & STYLES GALLERY                    */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-10 border-t border-[#E8E0D2]">
        
        {/* Header */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
            <Filter className="w-3.5 h-3.5" />
            <span>2026 Collection Catalogue</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
            Curated Styles Lookbook
          </h2>
          <p className="text-xs sm:text-sm text-[#6B5E4B] max-w-2xl mx-auto leading-relaxed">
            Browse our full repertoire of Agbadas, corseted party gowns, rich Boubous, and traditional bridal sets. Click any attire to submit custom measurements or chat with our master tailors.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-3xl border border-[#E3DAC9] shadow-xs">
          
          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Agbada, Velvet, Corset, Bridal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
            />
          </div>

          {/* Categories Horizontal Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1A1815] text-white shadow-sm'
                    : 'bg-[#FAF8F5] border border-[#E3DAC9] text-[#524B40] hover:border-[#1A1815]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-[#E3DAC9] p-8 space-y-3">
              <p className="font-serif text-xl text-[#1A1815]">No styles match "{searchQuery}"</p>
              <p className="text-xs text-[#6B5E4B]">
                Looking for a custom design not listed? Send us your photo on WhatsApp!
              </p>
              <button
                onClick={onOpenCustomOrderGeneral}
                className="mt-2 px-6 py-2.5 rounded-full bg-[#1A1815] text-white text-xs font-semibold hover:bg-[#2C2824]"
              >
                Open Custom Order Studio
              </button>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                id={`lookbook-card-${item.id}`}
                className="group bg-white rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-[#C9A96E]"
              >
                {/* Photo */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#EAE2D5]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#1A1815]/85 text-white text-[9px] uppercase tracking-wider font-medium">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-base font-semibold text-[#1A1815] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6B5E4B] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-[11px] text-[#8C6D37] font-medium line-clamp-1">
                      🧵 {item.fabricInfo}
                    </p>

                    <div className="pt-2 flex items-baseline justify-between border-t border-[#F4EFE6]">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#A89F91] block">Price Guide</span>
                        <span className="font-serif text-sm font-bold text-[#1A1815]">
                          {item.priceGuideNaira}
                        </span>
                        <span className="text-[10px] text-[#7A7265] ml-1">({item.priceGuideUSD})</span>
                      </div>
                      <span className="text-[10px] font-medium text-[#7A7265]">{item.turnaround}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      id={`lookbook-measure-${item.id}`}
                      onClick={() => onSelectForCustomOrder(item)}
                      className="py-2.5 px-2 rounded-xl border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors flex items-center justify-center gap-1 min-h-[44px]"
                    >
                      <Scissors className="w-3.5 h-3.5 text-[#C9A96E]" />
                      <span>Custom Fit</span>
                    </button>

                    <a
                      id={`lookbook-wa-${item.id}`}
                      href={getLookbookWhatsAppUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-1 shadow-sm min-h-[44px]"
                      title="Order via WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </a>
                  </div>

                </div>

              </div>
            ))
          )}
        </div>

      </section>

    </div>
  );
};
