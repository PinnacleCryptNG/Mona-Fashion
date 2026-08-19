import React, { useState } from 'react';
import { BRAND_INFO } from '../data/fashionData';
import { getFittingAppointmentUrl, buildWhatsAppLink } from '../utils/whatsapp';
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar, Send, Sparkles, CheckCircle2 } from 'lucide-react';

export const ContactLocation: React.FC = () => {
  const [salonCity, setSalonCity] = useState<'lagos' | 'abuja'>('lagos');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceInterest: 'Grand Agbada & Senator Suits',
    preferredDate: '',
    preferredCity: 'Victoria Island, Lagos',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `✨ *PRIVATE ATELIER FITTING REQUEST — MONA FASHION* ✨\n\n👤 *Client:* ${formData.name || 'Valued Client'}\n📱 *WhatsApp:* ${formData.phone || 'In chat'}\n📍 *Preferred Atelier:* ${formData.preferredCity}\n👗 *Service / Attire Interest:* ${formData.serviceInterest}\n📅 *Preferred Fitting Date:* ${formData.preferredDate || 'Earliest available'}\n📝 *Notes:* "${formData.notes || 'No special notes'}"`;
    window.open(buildWhatsAppLink(msg), '_blank');
  };

  return (
    <div id="contact-locations-page" className="py-12 sm:py-20 space-y-16 bg-[#FAF8F5]">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
          <MapPin className="w-3.5 h-3.5" />
          <span>Flagship Salons & Private Fittings</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1815]">
          Visit Our Ateliers in Lagos & Abuja
        </h1>
        <p className="text-xs sm:text-base text-[#6B5E4B] max-w-2xl mx-auto leading-relaxed">
          Experience private haute couture consultations, touch our VIP Swiss lace and Aso-Oke collections, or schedule doorstep measurement pickups across Nigeria and globally.
        </p>
      </section>

      {/* Main Grid: Ateliers & Booking Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Atelier Address Cards & Interactive Map */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Salon City Switcher Tabs */}
            <div className="flex rounded-2xl bg-white p-1.5 border border-[#E3DAC9] shadow-xs">
              <button
                onClick={() => {
                  setSalonCity('lagos');
                  setFormData({ ...formData, preferredCity: 'Victoria Island, Lagos' });
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all min-h-[44px] ${
                  salonCity === 'lagos'
                    ? 'bg-[#1A1815] text-white shadow-sm'
                    : 'text-[#6B5E4B] hover:text-[#1A1815]'
                }`}
              >
                Victoria Island, Lagos
              </button>
              <button
                onClick={() => {
                  setSalonCity('abuja');
                  setFormData({ ...formData, preferredCity: 'Maitama, Abuja' });
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all min-h-[44px] ${
                  salonCity === 'abuja'
                    ? 'bg-[#1A1815] text-white shadow-sm'
                    : 'text-[#6B5E4B] hover:text-[#1A1815]'
                }`}
              >
                Maitama, Abuja
              </button>
            </div>

            {/* Selected Location Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E3DAC9] shadow-sm space-y-6">
              
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#8C6D37] font-bold">
                  {salonCity === 'lagos' ? 'Lagos Flagship Atelier' : 'Abuja Executive Salon'}
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1A1815]">
                  {salonCity === 'lagos' ? 'Adeola Odeku Atelier' : 'Maitama VIP Suite'}
                </h3>
                <p className="text-xs text-[#6B5E4B]">
                  {salonCity === 'lagos'
                    ? 'Plot 14, Adeola Odeku Street, Victoria Island, Lagos State, Nigeria'
                    : '24 Gana Street, Maitama District, Federal Capital Territory, Abuja, Nigeria'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#524B40] pt-4 border-t border-[#F4EFE6]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8C6D37] shrink-0 mt-0.5" />
                  <div>
                    <strong>Hours:</strong>
                    <p className="text-[#6B5E4B]">Mon – Sat: 9:30 AM – 7:30 PM WAT</p>
                    <p className="text-[10px] text-[#A89F91]">Sunday by private booking</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#8C6D37] shrink-0 mt-0.5" />
                  <div>
                    <strong>Concierge:</strong>
                    <p>
                      <a href={`tel:${BRAND_INFO.phone}`} className="hover:text-[#1A1815] font-semibold">
                        {BRAND_INFO.phone}
                      </a>
                    </p>
                    <p className="text-[10px] text-[#A89F91]">{BRAND_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="pt-2">
                <a
                  id="location-whatsapp-btn"
                  href={getFittingAppointmentUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center gap-2 shadow-sm min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with {salonCity === 'lagos' ? 'Lagos' : 'Abuja'} Concierge on WhatsApp</span>
                </a>
              </div>

            </div>

            {/* Interactive Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-[#E3DAC9] shadow-sm h-64 sm:h-72 bg-[#EAE2D5] relative">
              <iframe
                title="Mona Fashion Atelier Map"
                src={
                  salonCity === 'lagos'
                    ? 'https://maps.google.com/maps?q=Adeola%20Odeku%20Street%2C%20Victoria%20Island%2C%20Lagos%2C%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed'
                    : 'https://maps.google.com/maps?q=Gana%20Street%2C%20Maitama%2C%20Abuja%2C%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed'
                }
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              ></iframe>
            </div>

          </div>

          {/* Right Column: Private Fitting & Measurement Appointment Form */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-[#E3DAC9] shadow-sm space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#8C6D37] font-semibold">
                Private Consultation
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1815]">
                Book a Salon Fitting or Video Call
              </h3>
              <p className="text-xs text-[#6B5E4B] leading-relaxed">
                Fill in your details below to instantly dispatch your appointment request to our master tailors via WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1A1815]">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chief Adeleke"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1A1815]">WhatsApp Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 812 000 0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1A1815]">Attire of Interest</label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  >
                    <option value="Grand Agbada & Senator Suits">Grand Agbada & Senator Suits</option>
                    <option value="Aso-Ebi & Owambe Corseted Gowns">Aso-Ebi & Owambe Corseted Gowns</option>
                    <option value="Regal Boubous & Rich Auntie Kaftans">Regal Boubous & Rich Auntie Kaftans</option>
                    <option value="Traditional Bridal & Aso-Oke">Traditional Bridal & Aso-Oke</option>
                    <option value="Virtual Diaspora Measurement Fitting">Virtual Diaspora Video Fitting</option>
                    <option value="Express Owambe Alteration">Express Owambe Alteration</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-[#1A1815]">Preferred Date</label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#1A1815]">Atelier Location</label>
                <select
                  value={formData.preferredCity}
                  onChange={(e) => setFormData({ ...formData, preferredCity: e.target.value })}
                  className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                >
                  <option value="Victoria Island, Lagos">Victoria Island Atelier, Lagos</option>
                  <option value="Maitama, Abuja">Maitama VIP Suite, Abuja</option>
                  <option value="Virtual Video Fitting (Diaspora / UK / USA / Canada)">Virtual WhatsApp Video Call (Diaspora Clients)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-[#1A1815]">Event Details / Fabric Notes</label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your upcoming wedding or event, whether you have fabric, and any style preferences..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-3 rounded-xl border border-[#D5CABB] bg-[#FAF8F5] text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                />
              </div>

              <button
                type="submit"
                id="submit-booking-form-btn"
                className="w-full py-4 px-6 rounded-2xl bg-[#1A1815] text-white text-xs font-semibold hover:bg-[#2C2824] transition-colors flex items-center justify-center gap-2 shadow-md active:scale-95 min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>Submit & Confirm Appointment via WhatsApp</span>
              </button>

            </form>

          </div>

        </div>
      </section>

    </div>
  );
};
