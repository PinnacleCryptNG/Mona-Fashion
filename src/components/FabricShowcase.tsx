import React from 'react';
import { FABRICS } from '../data/fashionData';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { Sparkles, Compass, MessageCircle, Layers, Check } from 'lucide-react';

export const FabricShowcase: React.FC = () => {
  const handleInquireFabric = (fabricName: string) => {
    const msg = `Hello Mona Fashion Atelier! 🇳🇬✨\n\nI am browsing your Luxury Fabric Library and would like to see high-resolution video swatches and color availability for *${fabricName}*.\n\nCould you please share what colorways you currently have in the Lagos/Abuja salon?`;
    window.open(buildWhatsAppLink(msg), '_blank');
  };

  return (
    <section id="fabrics-section" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#E8E0D2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Materials & Heritage Textiles</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
            Nigerian & Global Luxury Fabrics
          </h2>
          <p className="text-xs sm:text-base text-[#6B5E4B] max-w-2xl mx-auto leading-relaxed">
            The soul of Nigerian haute couture lies in the weight, luster, and authenticity of the textile. From handloom Oyo Aso-Oke to Vienna Swiss Voile and Biella wools.
          </p>
        </div>

        {/* Fabrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FABRICS.map((fabric) => (
            <div
              key={fabric.id}
              id={`fabric-card-${fabric.id}`}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-[#C9A96E]"
            >
              {/* Image Banner */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE2D5]">
                <img
                  src={fabric.image}
                  alt={fabric.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Provenance Origin Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1A1815]/90 backdrop-blur-sm text-white text-[10px] tracking-wide flex items-center gap-1.5 font-medium">
                  <Compass className="w-3 h-3 text-[#C9A96E]" />
                  <span>{fabric.origin}</span>
                </div>
              </div>

              {/* Fabric Specs */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <h3 className="font-serif text-lg font-bold text-[#1A1815]">
                    {fabric.name}
                  </h3>
                  <p className="text-xs text-[#524B40] leading-relaxed">
                    {fabric.description}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#F4EFE6] text-xs">
                    <div className="flex items-start gap-1.5 text-[#8C6D37]">
                      <span className="font-semibold text-[#1A1815]">Best For:</span>
                      <span>{fabric.recommendedFor}</span>
                    </div>
                    <div className="text-[11px] text-[#7A7265] italic">
                      Texture: {fabric.texture}
                    </div>
                  </div>
                </div>

                {/* Inquiry CTA */}
                <div className="pt-2">
                  <button
                    id={`fabric-inquiry-btn-${fabric.id}`}
                    onClick={() => handleInquireFabric(fabric.name)}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Request Swatch Video on WhatsApp</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
