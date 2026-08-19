import React from 'react';
import { TESTIMONIALS } from '../data/fashionData';
import { Star, Quote, Sparkles, CheckCircle2, MapPin, Scissors } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials-section" className="py-16 sm:py-24 bg-[#F5F0E6] border-t border-[#E8E0D2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/80 border border-[#E3DAC9] text-xs uppercase tracking-widest text-[#8C6D37] font-semibold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Praise & Verified Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#171615] tracking-tight">
            Loved by Discerning Clients Across Lagos, Abuja & Diaspora
          </h2>
          <p className="text-xs sm:text-base text-[#6B5E4B] leading-relaxed">
            Real stories from brides, wedding guests, dignitaries, and diaspora clients who trust Mona Fashion for their most significant milestones.
          </p>
        </div>

        {/* Testimonials 3-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              id={`testimonial-card-${test.id}`}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E3DAC9] shadow-xs flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300 relative group"
            >
              
              <div className="space-y-4">
                
                {/* Rating & Verified Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-[#2E7D32] bg-[#E8F5E9] px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3 h-3 text-[#2E7D32]" />
                    <span>Verified Commission</span>
                  </span>
                </div>

                {/* Review Quote Body - Clean, High-Contrast, Elegant Typography */}
                <p className="text-sm sm:text-[15px] text-[#2C2720] font-normal leading-relaxed">
                  "{test.comment}"
                </p>

              </div>

              {/* Author & Commissioned Garment Info */}
              <div className="pt-6 border-t border-[#F0EBE1] mt-6 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-[#171615]">
                      {test.clientName}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-[#7A7265] mt-0.5">
                      <MapPin className="w-3 h-3 text-[#8C6D37] shrink-0" />
                      <span>{test.roleOrCity}</span>
                    </div>
                  </div>
                </div>

                {/* Garment Tag */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FAF8F5] border border-[#E8E0D2] text-[11px] font-medium text-[#6B5E4B]">
                  <Scissors className="w-3 h-3 text-[#8C6D37]" />
                  <span className="truncate">{test.garmentTitle}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-12 pt-8 border-t border-[#E8E0D2] grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#171615] block">4.9 / 5.0</span>
            <span className="text-[11px] text-[#7A7265] uppercase tracking-wider font-semibold">Client Satisfaction</span>
          </div>
          <div className="p-3">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#171615] block">1,800+</span>
            <span className="text-[11px] text-[#7A7265] uppercase tracking-wider font-semibold">Bespoke Attires Tailored</span>
          </div>
          <div className="p-3">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#171615] block">100%</span>
            <span className="text-[11px] text-[#7A7265] uppercase tracking-wider font-semibold">Fit Guarantee</span>
          </div>
          <div className="p-3">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#171615] block">38+</span>
            <span className="text-[11px] text-[#7A7265] uppercase tracking-wider font-semibold">Countries Shipped via DHL</span>
          </div>
        </div>

      </div>
    </section>
  );
};
