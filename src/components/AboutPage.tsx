import React from 'react';
import { TEAM, BRAND_INFO } from '../data/fashionData';
import { getGeneralWhatsAppUrl, getFittingAppointmentUrl } from '../utils/whatsapp';
import { Sparkles, Scissors, ShieldCheck, Heart, Award, MapPin, MessageCircle, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onOpenCustomOrder: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenCustomOrder }) => {
  return (
    <div id="about-page" className="py-12 sm:py-20 space-y-24 bg-[#FAF8F5]">
      
      {/* ========================================================================= */}
      {/* 1. HERO BRAND STORY                                                       */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Nigerian Haute Couture Heritage</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1815] leading-tight">
              Where Royal African Heritage Meets Modern Architectural Tailoring.
            </h1>

            <div className="space-y-4 text-xs sm:text-sm text-[#524B40] leading-relaxed font-normal">
              <p>
                Founded in Victoria Island, Lagos by couturier Mona Adeleke, **Mona Fashion** was born from a desire to elevate traditional Nigerian attires onto the global haute couture stage.
              </p>
              <p>
                We believe that an Agbada is not merely a garment, but sovereign architecture draped across the shoulders. An Aso-Ebi gown is not just evening wear, but an intricate fusion of ergonomic steel-boned corsetry, illusion netting, and hand-stitched crystal storytelling.
              </p>
              <p>
                Whether crafting a bridal Aso-Oke ensemble for a traditional Yoruba wedding or shipping a bespoke Senator suit to Atlanta, London, or Toronto, our atelier honors every stitch with uncompromising craftsmanship.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <a
                id="about-book-salon-fitting"
                href={getFittingAppointmentUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#1A1815] text-white text-xs font-semibold hover:bg-[#2C2824] transition-colors flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Book Salon Consultation</span>
              </a>

              <button
                id="about-custom-measurements-btn"
                onClick={onOpenCustomOrder}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#1A1815] text-xs font-semibold text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Scissors className="w-4 h-4 text-[#C9A96E]" />
                <span>Submit Measurements</span>
              </button>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-2xl bg-white aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85"
                alt="Mona Adeleke - Creative Director of Mona Fashion"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#C9A96E] font-bold">Creative Director & Founder</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold">Mona Adeleke</h3>
                <p className="text-xs text-[#D8CEBE]">Trained in Savile Row tailoring & West African ceremonial textile art.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. THE CRAFTSMANSHIP PILLARS                                              */}
      {/* ========================================================================= */}
      <section className="bg-white py-16 border-y border-[#E8E0D2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">The Mona Standards</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[#1A1815]">Our Atelier Craftsmanship Code</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#E3DAC9] space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-[#8C6D37] flex items-center justify-center border border-[#E3DAC9]">
                <Scissors className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A1815]">Bespoke Drape Geometry</h3>
              <p className="text-xs text-[#6B5E4B] leading-relaxed">
                Every Agbada shoulder span, Senator sleeve pitch, and Boubou flare is mathematically proportioned to prevent pulling or bunching.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#E3DAC9] space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-[#8C6D37] flex items-center justify-center border border-[#E3DAC9]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A1815]">Steel-Boned Corsetry</h3>
              <p className="text-xs text-[#6B5E4B] leading-relaxed">
                Our internal corsets utilize flexible spiral steel boning that shapes the waistline cleanly while allowing effortless dancing and breathing.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#E3DAC9] space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-[#8C6D37] flex items-center justify-center border border-[#E3DAC9]">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A1815]">Authentic Textiles</h3>
              <p className="text-xs text-[#6B5E4B] leading-relaxed">
                We partner with generational Oyo handloom weavers, Austrian Swiss Voile mills, and Biella wool spinners for authenticated textiles.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#FAF8F5] border border-[#E3DAC9] space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-[#8C6D37] flex items-center justify-center border border-[#E3DAC9]">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#1A1815]">Fit Guarantee</h3>
              <p className="text-xs text-[#6B5E4B] leading-relaxed">
                100% bespoke fit commitment. If adjustments are ever required, our Lagos and Abuja salons provide complimentary alterations.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ATELIER MASTERS & TEAM                                                 */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">Master Artisans</span>
          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-[#1A1815]">The Hands Behind the Art</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAE2D5]">
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8C6D37] font-bold block">
                    {member.experience}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1A1815]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#7A7265]">{member.role}</p>
                </div>

                <p className="text-xs text-[#524B40] leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
