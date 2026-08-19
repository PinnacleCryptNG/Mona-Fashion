import React from 'react';
import { LOOKBOOK_ITEMS } from '../data/fashionData';
import { LookbookItem } from '../types';
import { getLookbookWhatsAppUrl } from '../utils/whatsapp';
import { MessageCircle, Scissors, ArrowRight, Sparkles, Star } from 'lucide-react';

interface FeaturedCollectionProps {
  onSelectForCustomOrder: (item: LookbookItem) => void;
  onExploreFullLookbook: () => void;
}

export const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({
  onSelectForCustomOrder,
  onExploreFullLookbook,
}) => {
  const featuredItems = LOOKBOOK_ITEMS.filter((item) => item.featured);

  return (
    <section id="featured-collection-section" className="py-16 sm:py-24 bg-white border-b border-[#E8E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E0D2] pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nigerian Couture Signatures</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
              Curated Masterpieces
            </h2>
            <p className="text-xs sm:text-sm text-[#6B5E4B] max-w-xl leading-relaxed">
              Explore our most requested Agbada regalia, Owambe corseted gowns, and bridal Aso-Oke ensembles. Tailored to your custom measurements or crafted from your own fabric.
            </p>
          </div>

          <button
            id="view-all-lookbook-btn"
            onClick={onExploreFullLookbook}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#1A1815] hover:text-[#8C6D37] transition-colors group self-start md:self-auto py-2 min-h-[44px]"
          >
            <span>Explore All Attires</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              id={`featured-item-${item.id}`}
              className="group bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-[#C9A96E]"
            >
              {/* Image Canvas */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE2D5]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1A1815]/85 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-medium">
                  {item.category}
                </div>

                {/* Turnaround Badge */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#1A1815] text-[10px] font-semibold">
                  {item.turnaround}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-[#1A1815] line-clamp-1">
                      {item.title}
                    </span>
                  </div>

                  <p className="text-xs text-[#6B5E4B] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="text-[11px] text-[#8C6D37] font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]"></span>
                    <span className="line-clamp-1">{item.fabricInfo}</span>
                  </div>

                  <div className="pt-2 flex items-baseline justify-between border-t border-[#E8E0D2]">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#A89F91] block">Price Guide</span>
                      <span className="font-serif text-sm sm:text-base font-bold text-[#1A1815]">
                        {item.priceGuideNaira}
                      </span>
                      <span className="text-[10px] text-[#7A7265] ml-1">({item.priceGuideUSD})</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    id={`featured-measure-btn-${item.id}`}
                    onClick={() => onSelectForCustomOrder(item)}
                    className="py-2.5 px-3 rounded-xl border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                  >
                    <Scissors className="w-3.5 h-3.5 text-[#C9A96E]" />
                    <span>Measure</span>
                  </button>

                  <a
                    id={`featured-whatsapp-btn-${item.id}`}
                    href={getLookbookWhatsAppUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-1.5 shadow-sm min-h-[44px]"
                    title="Order via WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order</span>
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
