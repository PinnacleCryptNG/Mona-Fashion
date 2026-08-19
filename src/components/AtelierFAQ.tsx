import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/fashionData';
import { FAQItem } from '../types';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { HelpCircle, ChevronDown, MessageCircle, Sparkles, Search, ShieldCheck, Clock, Layers, Truck } from 'lucide-react';

export const AtelierFAQ: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Timelines & Turnaround',
    'Fabrics & Sourcing',
    'Measurements & Fitting',
    'Owambe & Aso-Ebi',
    'Delivery & Diaspora',
  ];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="atelier-faq-section" className="py-16 md:py-24 bg-[#FAF8F5] border-t border-[#E8E0D2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
            Atelier FAQ & Bespoke Guide
          </h2>
          <p className="text-sm sm:text-base text-[#6B5E4B] max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our Nigerian bespoke tailoring process, sending your own Aso-Ebi fabric, measurement accuracy, and worldwide diaspora shipping.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4">
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#A89F91] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search timelines, Swiss lace, measurements, diaspora shipping..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full border border-[#D5CABB] bg-white text-xs sm:text-sm text-[#1A1815] focus:outline-none focus:border-[#1A1815] shadow-sm"
            />
          </div>

          {/* Category Pills */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1A1815] text-white shadow-sm'
                    : 'bg-white border border-[#D5CABB] text-[#524B40] hover:border-[#1A1815]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-[#E3DAC9] p-6 space-y-2">
              <p className="font-serif text-lg text-[#1A1815]">No answers found for "{searchQuery}"</p>
              <p className="text-xs text-[#6B5E4B]">Have a specific inquiry? Speak with our head tailor directly on WhatsApp.</p>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D37] hover:underline pt-2"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;

              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="bg-white rounded-2xl border border-[#E3DAC9] overflow-hidden transition-all duration-200 shadow-sm hover:border-[#8C6D37]/60"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-[#8C6D37]">
                        {faq.category}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-[#1A1815] leading-snug">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E3DAC9] flex items-center justify-center shrink-0 text-[#1A1815] transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#1A1815] text-[#C9A96E]' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-xs sm:text-sm text-[#524B40] leading-relaxed border-t border-[#F4EFE6] mt-1 pt-4 animate-in fade-in duration-150">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Confidence Assurance Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
          <div className="p-4 rounded-2xl bg-white border border-[#E3DAC9] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#8C6D37] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-[#1A1815]">100% Fit Guarantee</h4>
              <p className="text-[11px] text-[#6B5E4B]">Complimentary adjustments on all bespoke commissions.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E3DAC9] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#8C6D37] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-[#1A1815]">Express Owambe Rush</h4>
              <p className="text-[11px] text-[#6B5E4B]">48–72 hour emergency weekend event turnaround.</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E3DAC9] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4EFE6] text-[#8C6D37] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-[#1A1815]">Diaspora Doorstep Delivery</h4>
              <p className="text-[11px] text-[#6B5E4B]">Fast DHL Express to UK, USA, Canada & Europe.</p>
            </div>
          </div>
        </div>

        {/* WhatsApp Direct Help Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#1A1815] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
              Still have questions about your fabric or event?
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-normal">
              Speak directly with our Victoria Island atelier concierge.
            </h3>
            <p className="text-xs text-[#A89F91]">
              Average response time on WhatsApp: under 10 minutes.
            </p>
          </div>

          <a
            id="faq-whatsapp-cta"
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center gap-2 shrink-0 shadow-md active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp Now</span>
          </a>
        </div>

      </div>
    </section>
  );
};
