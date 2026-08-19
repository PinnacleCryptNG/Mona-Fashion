import React from 'react';
import { X, ShieldCheck, Scissors, Truck, FileText } from 'lucide-react';

export type PolicyType = 'custom-order' | 'measurement-disclaimer' | 'delivery' | 'privacy' | null;

interface PolicyModalProps {
  policyType: PolicyType;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ policyType, onClose }) => {
  if (!policyType) return null;

  return (
    <div id="policy-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-[#E3DAC9] shadow-2xl p-6 sm:p-8 relative text-[#1A1815] animate-in fade-in zoom-in-95 duration-150">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#6B5E4B] hover:text-[#1A1815] rounded-full hover:bg-[#EBE4D8] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close policy modal"
        >
          <X className="w-5 h-5" />
        </button>

        {policyType === 'custom-order' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#8C6D37]">
              <Scissors className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-semibold">Nigerian Atelier Terms</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">Custom Order & Bespoke Policy</h3>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#524B40] leading-relaxed">
              <p>
                <strong>1. Individual Bespoke Commissioning:</strong> Every garment created at Mona Fashion is drafted and cut individually to client specifications. Whether you provide your own Aso-Ebi lace or select in-house Swiss Voile / Aso-Oke, production commences upon formal confirmation on WhatsApp.
              </p>
              <p>
                <strong>2. Deposit & Payment:</strong> A 70% commitment deposit is required to begin pattern cutting and beading. The remaining 30% balance is payable upon fitting video confirmation prior to dispatch.
              </p>
              <p>
                <strong>3. 100% Fit Guarantee:</strong> We are committed to perfection. In the rare instance minor adjustments are required upon initial try-on, our Lagos and Abuja salons provide complimentary alterations.
              </p>
              <p>
                <strong>4. Express Owambe Turnaround:</strong> Standard turnaround is 4–8 business days. Express 48–72 hour rush orders for weekend weddings can be scheduled via WhatsApp.
              </p>
            </div>
          </div>
        )}

        {policyType === 'measurement-disclaimer' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#8C6D37]">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-semibold">Measurement Accuracy</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">Measurement & Video Fitting Guide</h3>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#524B40] leading-relaxed">
              <p>
                <strong>1. Measuring Precision:</strong> When supplying measurements through our digital measurement tool or WhatsApp, we recommend having a friend assist you with a flexible cloth measuring tape while wearing the undergarments or shoes you intend to pair with your outfit.
              </p>
              <p>
                <strong>2. Virtual Fitting Assistance:</strong> For clients in the UK, USA, Canada, or outside Lagos/Abuja, our master tailors provide complimentary 5-minute video fitting check-ins via WhatsApp to verify your measurements before cutting.
              </p>
              <p>
                <strong>3. Agbada & Corset Ease:</strong> Our master pattern cutters automatically calculate appropriate ease for corseted snatching or flowing Agbada shoulder drape based on your selected fit preference.
              </p>
            </div>
          </div>
        )}

        {policyType === 'delivery' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#8C6D37]">
              <Truck className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-semibold">Worldwide Delivery</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">Nigerian & Global Diaspora Delivery</h3>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#524B40] leading-relaxed">
              <p>
                <strong>1. Atelier Packaging:</strong> Every completed piece is carefully steamed, protected with breathable garment bags, and packed in luxury keepsake boxes with Fila cap preservation to safeguard embroidery.
              </p>
              <p>
                <strong>2. International Diaspora Express:</strong> We ship globally via DHL Express and FedEx Priority with 3–5 business day delivery to the UK, USA, Canada, Europe, and UAE.
              </p>
              <p>
                <strong>3. Nigerian Domestic Dispatch:</strong> Same-day doorstep dispatch in Lagos and Abuja via dedicated riders; 24-48 hours interstate delivery across Nigeria.
              </p>
            </div>
          </div>
        )}

        {policyType === 'privacy' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-[#8C6D37]">
              <FileText className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-semibold">VIP Discretion</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold">Client Privacy & Discretion</h3>
            
            <div className="space-y-3 text-xs sm:text-sm text-[#524B40] leading-relaxed">
              <p>
                <strong>1. Confidentiality:</strong> Mona Fashion upholds strict discretion regarding client identity, measurements, and bespoke commission designs for VIP and high-profile clientele.
              </p>
              <p>
                <strong>2. Data Usage:</strong> Your phone number and measurements submitted via our digital studio are used solely to facilitate your personal tailoring commission on WhatsApp. We do not sell or distribute client data.
              </p>
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-[#E8E0D2] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#1A1815] text-white text-xs font-semibold hover:bg-[#2C2824] transition-colors min-h-[44px]"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
