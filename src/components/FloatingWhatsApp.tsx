import React, { useState } from 'react';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';
import { BRAND_INFO } from '../data/fashionData';
import { getGeneralWhatsAppUrl, buildWhatsAppLink } from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickText, setQuickText] = useState('');

  const handleSendQuick = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = quickText.trim() || `Hello Mona Fashion Concierge, I would like to inquire about bespoke tailoring.`;
    window.open(buildWhatsAppLink(msg), '_blank');
    setIsOpen(false);
    setQuickText('');
  };

  return (
    <div id="floating-whatsapp-widget" className="fixed bottom-6 right-6 z-40">
      
      {/* Quick Chat Bubble Card */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-[#FAF8F5] rounded-2xl border border-[#E3DAC9] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 duration-200 text-[#1A1815]">
          
          {/* Header */}
          <div className="bg-[#1A1815] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#C9A96E]/20 text-[#C9A96E] flex items-center justify-center font-serif text-lg font-bold border border-[#C9A96E]/40">
                  M
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#1A1815]"></span>
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold">Mona Fashion Concierge</h4>
                <p className="text-[10px] text-[#25D366] flex items-center gap-1 font-medium">
                  <span>●</span> Master Tailors Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-[#A89F91] hover:text-white rounded-lg"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#F4EFE6]/50 space-y-3 text-xs">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-[#E3DAC9] shadow-sm text-[#524B40] space-y-1">
              <p className="font-serif text-xs font-semibold text-[#1A1815]">
                Welcome to Mona Fashion Digital Atelier ✨
              </p>
              <p className="text-[11px] leading-relaxed">
                How may we assist you with bespoke evening gowns, kaftans, tailored suits, or custom measurements today?
              </p>
              <span className="text-[9px] text-[#A89F91] block text-right font-mono">Just now</span>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="space-y-1.5 pt-1">
              <button
                type="button"
                onClick={() => setQuickText('Hello, I would like to inquire about pricing and fabrics for a custom evening gown.')}
                className="w-full text-left p-2 rounded-xl bg-white border border-[#E3DAC9] text-[11px] text-[#524B40] hover:bg-[#FAF8F5] transition-colors"
              >
                👗 Evening Gown & Kaftan Inquiry
              </button>
              <button
                type="button"
                onClick={() => setQuickText('Hello, I would like to book a private fitting appointment for a bespoke suit.')}
                className="w-full text-left p-2 rounded-xl bg-white border border-[#E3DAC9] text-[11px] text-[#524B40] hover:bg-[#FAF8F5] transition-colors"
              >
                👔 Book Bespoke Fitting Appointment
              </button>
            </div>
          </div>

          {/* Input & Send Form */}
          <form onSubmit={handleSendQuick} className="p-3 bg-white border-t border-[#E8E0D2] flex gap-2">
            <input
              type="text"
              placeholder="Type your bespoke request..."
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
            />
            <button
              type="submit"
              className="p-2 bg-[#25D366] text-white rounded-xl hover:bg-[#1EBE5D] transition-colors flex items-center justify-center shrink-0 shadow-sm"
              title="Send to WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Floating Action Button */}
      <button
        id="floating-whatsapp-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1A1815] text-white shadow-2xl hover:bg-[#2C2824] transition-all duration-300 hover:scale-105 active:scale-95 border border-[#C9A96E]/30 group"
        aria-label="Open WhatsApp Concierge"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#25D366]" />
        </div>
        <span className="text-xs font-semibold tracking-wide hidden sm:inline">
          WhatsApp Atelier
        </span>
      </button>

    </div>
  );
};
