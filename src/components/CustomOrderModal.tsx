import React, { useState, useEffect } from 'react';
import { LookbookItem, CustomOrderState } from '../types';
import { getCustomOrderWhatsAppUrl, formatCustomOrderMessage } from '../utils/whatsapp';
import { X, Scissors, MessageCircle, Copy, Check, Sparkles, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface CustomOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLookbookItem?: LookbookItem | null;
}

export const CustomOrderModal: React.FC<CustomOrderModalProps> = ({
  isOpen,
  onClose,
  initialLookbookItem,
}) => {
  const [step, setStep] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const [orderState, setOrderState] = useState<CustomOrderState>({
    selectedLookbookId: initialLookbookItem?.id,
    selectedStyleName: initialLookbookItem?.title || '',
    category: initialLookbookItem?.category || 'Corseted Aso-Ebi & Gowns',
    fabricPreference: initialLookbookItem ? initialLookbookItem.fabricInfo : 'Client providing own Aso-Ebi fabric',
    colorPreference: '',
    occasion: 'Wedding / Owambe Party',
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    deliveryCity: 'Lagos, Nigeria',
    targetDate: '',
    unit: 'inches',
    measurements: {
      bust: '',
      waist: '',
      hip: '',
      shoulder: '',
      sleeve: '',
      garmentLength: '',
      trouserLength: '',
      neck: '',
      agbadaSpan: '',
      capSize: '',
    },
    fitPreference: 'Fitted / Structured',
    specialInstructions: '',
  });

  // Keep state synced when initialLookbookItem changes
  useEffect(() => {
    if (initialLookbookItem) {
      setOrderState((prev) => ({
        ...prev,
        selectedLookbookId: initialLookbookItem.id,
        selectedStyleName: initialLookbookItem.title,
        category: initialLookbookItem.category,
        fabricPreference: initialLookbookItem.fabricInfo,
      }));
    }
  }, [initialLookbookItem]);

  if (!isOpen) return null;

  const handleMeasurementChange = (field: keyof CustomOrderState['measurements'], value: string) => {
    setOrderState((prev) => ({
      ...prev,
      measurements: {
        ...prev.measurements,
        [field]: value,
      },
    }));
  };

  const handleCopySummary = () => {
    const text = formatCustomOrderMessage(orderState);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleOpenWhatsApp = () => {
    const url = getCustomOrderWhatsAppUrl(orderState);
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div
      id="custom-order-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm overflow-y-auto"
    >
      <div
        id="custom-order-modal-container"
        className="bg-[#FAF8F5] w-full max-w-3xl rounded-3xl border border-[#E3DAC9] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200 text-[#1A1815]"
      >
        
        {/* Modal Header */}
        <div className="bg-[#1A1815] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#2C2824] shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C9A96E]/20 border border-[#C9A96E]/40 text-[#C9A96E] flex items-center justify-center">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-semibold">
                Nigerian Bespoke Measurement Studio
              </h3>
              <p className="text-xs text-[#D8CEBE]">
                Step {step} of 3 — Personalized Atelier Order & Sizing
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#A89F91] hover:text-white rounded-full hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Tabs */}
        <div className="bg-[#F4EFE6] px-6 py-3 border-b border-[#E8E0D2] flex items-center justify-between text-xs font-medium shrink-0">
          <button
            onClick={() => setStep(1)}
            className={`flex items-center gap-1.5 py-1 ${step === 1 ? 'text-[#1A1815] font-bold border-b-2 border-[#1A1815]' : 'text-[#7A7265]'}`}
          >
            <span className="w-5 h-5 rounded-full bg-[#1A1815] text-white text-[10px] flex items-center justify-center">1</span>
            <span>Style & Fabric</span>
          </button>

          <span className="text-[#C9A96E]">→</span>

          <button
            onClick={() => setStep(2)}
            className={`flex items-center gap-1.5 py-1 ${step === 2 ? 'text-[#1A1815] font-bold border-b-2 border-[#1A1815]' : 'text-[#7A7265]'}`}
          >
            <span className="w-5 h-5 rounded-full bg-[#1A1815] text-white text-[10px] flex items-center justify-center">2</span>
            <span>Body Measurements</span>
          </button>

          <span className="text-[#C9A96E]">→</span>

          <button
            onClick={() => setStep(3)}
            className={`flex items-center gap-1.5 py-1 ${step === 3 ? 'text-[#1A1815] font-bold border-b-2 border-[#1A1815]' : 'text-[#7A7265]'}`}
          >
            <span className="w-5 h-5 rounded-full bg-[#1A1815] text-white text-[10px] flex items-center justify-center">3</span>
            <span>Review & WhatsApp</span>
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1 space-y-6">
          
          {/* ========================================================================= */}
          {/* STEP 1: STYLE, FABRIC & CLIENT INFO                                       */}
          {/* ========================================================================= */}
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Attire Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Attire Silhouette *
                  </label>
                  <select
                    value={orderState.category}
                    onChange={(e) => setOrderState({ ...orderState, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  >
                    <option value="Luxury Agbada & Regalia">Luxury Agbada & 3-Piece Regalia</option>
                    <option value="Corseted Aso-Ebi & Gowns">Corseted Aso-Ebi & Owambe Gowns</option>
                    <option value="Regal Boubou & Bubu">Regal Boubou & Rich Auntie Silk Kaftan</option>
                    <option value="Traditional Bridal & Aso-Oke">Traditional Bridal & Handwoven Aso-Oke</option>
                    <option value="Senator & Contemporary Suits">Senator & Executive Kaftan Suit</option>
                    <option value="Iro & Buba / Native Sets">Modern Iro & Buba / Native Sets</option>
                  </select>
                </div>

                {/* Specific Style Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Specific Style / Design Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Emerald Velvet Corset Gown or Custom Concept"
                    value={orderState.selectedStyleName}
                    onChange={(e) => setOrderState({ ...orderState, selectedStyleName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

              </div>

              {/* Fabric Source & Preference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Fabric Source *
                  </label>
                  <select
                    value={orderState.fabricPreference}
                    onChange={(e) => setOrderState({ ...orderState, fabricPreference: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  >
                    <option value="Client providing own Aso-Ebi fabric">I will send / drop off my own Aso-Ebi fabric</option>
                    <option value="Atelier to source Austrian Swiss Voile Lace">Atelier to source: Austrian Swiss Voile Lace</option>
                    <option value="Atelier to source Handwoven Heritage Aso-Oke">Atelier to source: Handwoven Heritage Aso-Oke</option>
                    <option value="Atelier to source Italian Wool/Cashmere">Atelier to source: Italian Wool/Cashmere (Agbada)</option>
                    <option value="Atelier to source Heavy Duchess Silk / Velvet">Atelier to source: Heavy Duchess Silk / Velvet</option>
                    <option value="Atelier to source Beaded French Lace">Atelier to source: 3D Crystal Beaded French Lace</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Colorway / Theme
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Royal Emerald Green & Gold, Champagne, Burgundy"
                    value={orderState.colorPreference}
                    onChange={(e) => setOrderState({ ...orderState, colorPreference: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>
              </div>

              {/* Client Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E8E0D2]">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Folashade Adeleke"
                    value={orderState.clientName}
                    onChange={(e) => setOrderState({ ...orderState, clientName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +234 812 000 0000"
                    value={orderState.clientPhone}
                    onChange={(e) => setOrderState({ ...orderState, clientPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Delivery City / Country
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lagos, Abuja, London, Atlanta"
                    value={orderState.deliveryCity}
                    onChange={(e) => setOrderState({ ...orderState, deliveryCity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>
              </div>

              {/* Event Date & Fit Preference */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Owambe / Event Date (Target Delivery)
                  </label>
                  <input
                    type="date"
                    value={orderState.targetDate}
                    onChange={(e) => setOrderState({ ...orderState, targetDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                    Fit Silhouette
                  </label>
                  <select
                    value={orderState.fitPreference}
                    onChange={(e) => setOrderState({ ...orderState, fitPreference: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  >
                    <option value="Fitted / Structured">Fitted / Snatched Corset (High Definition)</option>
                    <option value="Regular Comfort">Regular Tailored Comfort</option>
                    <option value="Relaxed / Flowing">Relaxed / Fluid Drape (Boubou & Kaftan)</option>
                  </select>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 2: BODY MEASUREMENTS                                                 */}
          {/* ========================================================================= */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              
              {/* Unit Toggle & Guidance */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-[#E3DAC9]">
                <div className="flex items-center gap-2 text-xs text-[#6B5E4B]">
                  <Sparkles className="w-4 h-4 text-[#8C6D37]" />
                  <span>Don't have exact numbers? Enter approximations or verify on WhatsApp video call.</span>
                </div>

                <div className="flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#D5CABB]">
                  <button
                    type="button"
                    onClick={() => setOrderState({ ...orderState, unit: 'inches' })}
                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${orderState.unit === 'inches' ? 'bg-[#1A1815] text-white shadow-xs' : 'text-[#7A7265]'}`}
                  >
                    Inches (")
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderState({ ...orderState, unit: 'cm' })}
                    className={`px-3 py-1 text-xs rounded-lg font-medium transition-colors ${orderState.unit === 'cm' ? 'bg-[#1A1815] text-white shadow-xs' : 'text-[#7A7265]'}`}
                  >
                    Centimeters (cm)
                  </button>
                </div>
              </div>

              {/* Measurements Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs">
                
                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Bust / Chest ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 38"' : 'e.g. 96 cm'}
                    value={orderState.measurements.bust}
                    onChange={(e) => handleMeasurementChange('bust', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Waist / Snatch ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 30"' : 'e.g. 76 cm'}
                    value={orderState.measurements.waist}
                    onChange={(e) => handleMeasurementChange('waist', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Hips ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 42"' : 'e.g. 106 cm'}
                    value={orderState.measurements.hip}
                    onChange={(e) => handleMeasurementChange('hip', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Shoulder Width ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 16"' : 'e.g. 40 cm'}
                    value={orderState.measurements.shoulder}
                    onChange={(e) => handleMeasurementChange('shoulder', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Sleeve Length ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 24"' : 'e.g. 60 cm'}
                    value={orderState.measurements.sleeve}
                    onChange={(e) => handleMeasurementChange('sleeve', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Gown / Agbada Length ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 58"' : 'e.g. 147 cm'}
                    value={orderState.measurements.garmentLength}
                    onChange={(e) => handleMeasurementChange('garmentLength', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Trouser Length ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 41"' : 'e.g. 104 cm'}
                    value={orderState.measurements.trouserLength}
                    onChange={(e) => handleMeasurementChange('trouserLength', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Neck Circumference ({orderState.unit})</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 16"' : 'e.g. 40 cm'}
                    value={orderState.measurements.neck}
                    onChange={(e) => handleMeasurementChange('neck', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Agbada Span (Wrist to Wrist)</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 62"' : 'e.g. 157 cm'}
                    value={orderState.measurements.agbadaSpan}
                    onChange={(e) => handleMeasurementChange('agbadaSpan', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-[#1A1815] block">Fila Cap Size (Head Circum.)</label>
                  <input
                    type="text"
                    placeholder={orderState.unit === 'inches' ? 'e.g. 22.5"' : 'e.g. 57 cm'}
                    value={orderState.measurements.capSize}
                    onChange={(e) => handleMeasurementChange('capSize', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                  />
                </div>

              </div>

              {/* Special Instructions */}
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#6B5E4B]">
                  Special Instructions / Owambe Styling Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Extra corset boning for tight waist cinch, detachable cape, matching auto-gele, or high neckline..."
                  value={orderState.specialInstructions}
                  onChange={(e) => setOrderState({ ...orderState, specialInstructions: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D5CABB] bg-white text-xs text-[#1A1815] focus:outline-none focus:border-[#1A1815]"
                />
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* STEP 3: REVIEW & WHATSAPP GENERATION                                      */}
          {/* ========================================================================= */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              
              <div className="p-4 rounded-2xl bg-white border border-[#E3DAC9] space-y-3">
                <div className="flex items-center justify-between border-b border-[#F4EFE6] pb-2">
                  <span className="font-serif text-sm font-bold text-[#1A1815]">
                    {orderState.selectedStyleName || orderState.category}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#1A1815] text-white">
                    {orderState.fitPreference}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-[#524B40]">
                  <div><strong>Client:</strong> {orderState.clientName || 'Valued Client'}</div>
                  <div><strong>WhatsApp:</strong> {orderState.clientPhone || 'Not provided yet'}</div>
                  <div><strong>Fabric:</strong> {orderState.fabricPreference}</div>
                  <div><strong>Delivery:</strong> {orderState.deliveryCity}</div>
                </div>

                <div className="pt-2 border-t border-[#F4EFE6] text-xs text-[#7A7265] space-y-1 font-mono">
                  <div><strong>Units:</strong> {orderState.unit.toUpperCase()}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 text-[11px]">
                    {orderState.measurements.bust && <span>Bust: {orderState.measurements.bust}</span>}
                    {orderState.measurements.waist && <span>Waist: {orderState.measurements.waist}</span>}
                    {orderState.measurements.hip && <span>Hip: {orderState.measurements.hip}</span>}
                    {orderState.measurements.shoulder && <span>Shoulder: {orderState.measurements.shoulder}</span>}
                    {orderState.measurements.garmentLength && <span>Length: {orderState.measurements.garmentLength}</span>}
                    {orderState.measurements.trouserLength && <span>Trouser: {orderState.measurements.trouserLength}</span>}
                  </div>
                </div>
              </div>

              {/* Real WhatsApp Action Confirmation Card */}
              <div className="p-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                <div className="text-xs text-[#1A1815] space-y-1">
                  <p className="font-bold">Next: Chat with our Master Tailors on WhatsApp</p>
                  <p className="text-[#524B40]">
                    Clicking "Send Order on WhatsApp" will launch WhatsApp with your full formatted measurements and design specifications pre-filled.
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#FAF8F5] px-5 sm:px-8 py-4 border-t border-[#E8E0D2] flex items-center justify-between shrink-0">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl border border-[#D5CABB] text-xs font-semibold text-[#1A1815] hover:bg-[#F2ECE2] transition-colors flex items-center gap-1.5 min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <div></div>
          )}

          <div className="flex items-center gap-3">
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-xl bg-[#1A1815] text-white text-xs font-semibold hover:bg-[#2C2824] transition-colors flex items-center gap-1.5 shadow-sm min-h-[44px]"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="px-3.5 py-2.5 rounded-xl border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-white transition-colors flex items-center gap-1.5 min-h-[44px]"
                  title="Copy details to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                </button>

                <button
                  id="submit-measurements-whatsapp-btn"
                  onClick={handleOpenWhatsApp}
                  className="px-6 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-semibold hover:bg-[#1EBE5D] transition-colors flex items-center gap-2 shadow-md active:scale-95 min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order on WhatsApp</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
