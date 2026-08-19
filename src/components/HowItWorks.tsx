import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/fashionData';
import { MessageCircle, Scissors, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

interface HowItWorksProps {
  onOpenCustomOrder: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onOpenCustomOrder }) => {
  return (
    <section id="how-it-works-section" className="py-20 bg-[#F4EFE6] border-t border-[#E8E0D2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
            <Scissors className="w-3.5 h-3.5" />
            <span>The Bespoke Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
            How Bespoke Tailoring Works
          </h2>
          <p className="text-sm sm:text-base text-[#6B5E4B] leading-relaxed">
            From first inspiration to the final hand-stitched hem, we make bespoke haute couture completely seamless, transparent, and personal.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOW_IT_WORKS_STEPS.map((step, idx) => (
            <div
              key={step.step}
              id={`step-card-${step.step}`}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#E3DAC9] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              {/* Step Number Monogram */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-3xl font-bold text-[#8C6D37]/40 tracking-tight">
                  {step.step}
                </span>
                <span className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#E3DAC9] flex items-center justify-center text-xs font-semibold text-[#8C6D37]">
                  {idx + 1}
                </span>
              </div>

              <div className="space-y-2 flex-1">
                <h3 className="font-serif text-xl font-semibold text-[#1A1815]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#6B5E4B] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EBE1] flex items-center gap-1.5 text-[11px] text-[#8C6D37] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8C6D37]" />
                <span>Zero hassle WhatsApp flow</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive CTA Banner */}
        <div className="mt-12 p-8 rounded-2xl bg-[#1A1815] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-[#C9A96E] font-semibold">
              Have a sketch, photo, or special event?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light">
              Let's tailor your dream silhouette together.
            </h3>
            <p className="text-xs sm:text-sm text-[#A89F91] max-w-xl">
              Send us your measurements or style reference directly via WhatsApp for an immediate consultation and fabric recommendation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              id="how-it-works-measure-btn"
              onClick={onOpenCustomOrder}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-white/40 text-xs font-medium text-white hover:bg-white hover:text-[#1A1815] transition-colors flex items-center justify-center gap-2"
            >
              <Scissors className="w-3.5 h-3.5 text-[#C9A96E]" />
              <span>Use Measurement Guide</span>
            </button>

            <a
              id="how-it-works-wa-btn"
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#C9A96E] text-[#1A1815] text-xs font-semibold hover:bg-[#D9BD88] transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#1A1815]" />
              <span>Start on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
