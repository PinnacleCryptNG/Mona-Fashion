import { BRAND_INFO } from '../data/fashionData';
import { CustomOrderState, LookbookItem, ServiceItem } from '../types';

/**
 * Builds a direct WhatsApp click-to-chat URL with properly encoded text.
 */
export function buildWhatsAppLink(message: string, customPhone?: string): string {
  const phone = customPhone || BRAND_INFO.whatsappNumber;
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${phone}?text=${encoded}`;
}

/**
 * Quick general concierge inquiry
 */
export function getGeneralWhatsAppUrl(): string {
  const msg = `Hello Mona Fashion Atelier Lagos/Abuja! 🇳🇬✨\n\nI am visiting your website and would like to inquire about bespoke tailoring, Aso-Ebi couture, and placing an order.`;
  return buildWhatsAppLink(msg);
}

/**
 * Lookbook Item specific inquiry
 */
export function getLookbookWhatsAppUrl(item: LookbookItem): string {
  const msg = `Hello Mona Fashion! 🪡🇳🇬\n\nI would like to order / inquire about the *${item.title}* (${item.category}).\n• Price Guide: ${item.priceGuideNaira} (${item.priceGuideUSD})\n• Fabric: ${item.fabricInfo}\n• Turnaround: ${item.turnaround}\n\nCould you please advise on fabric availability, color options, and my measurement booking? Thank you!`;
  return buildWhatsAppLink(msg);
}

/**
 * Service specific inquiry
 */
export function getServiceWhatsAppUrl(service: ServiceItem): string {
  const msg = `Hello Mona Fashion Atelier! 🇳🇬✨\n\nI am interested in booking your *${service.title}* service (${service.startingPriceNaira} / ${service.startingPriceUSD}, turnaround approx ${service.turnaround}).\n\nI would like to discuss my event date, fabric options, and measurement fitting.`;
  return buildWhatsAppLink(msg);
}

/**
 * Private atelier fitting appointment request
 */
export function getFittingAppointmentUrl(serviceTitle?: string): string {
  const serviceText = serviceTitle ? ` for "${serviceTitle}"` : '';
  const msg = `Hello Mona Fashion Concierge! 🏛️🇳🇬\n\nI would like to schedule a private fitting consultation${serviceText} at your Victoria Island (Lagos) / Maitama (Abuja) Atelier, or via video call.\n\nPlease let me know your available slots this week.`;
  return buildWhatsAppLink(msg);
}

/**
 * Formats a comprehensive custom bespoke order with Nigerian client measurements
 */
export function formatCustomOrderMessage(order: CustomOrderState): string {
  const lines: string[] = [
    `✨ *NEW NIGERIAN BESPOKE TAILORING INQUIRY — MONA FASHION* ✨`,
    ``,
    `👤 *Client Name:* ${order.clientName || 'Valued Client'}`,
    `📱 *WhatsApp Number:* ${order.clientPhone || 'Provided in chat'}`,
  ];

  if (order.clientEmail) {
    lines.push(`✉️ *Email:* ${order.clientEmail}`);
  }
  if (order.deliveryCity) {
    lines.push(`📍 *Delivery Location:* ${order.deliveryCity}`);
  }
  if (order.targetDate) {
    lines.push(`📅 *Event / Owambe Date:* ${order.targetDate}`);
  }

  lines.push(
    ``,
    `👗 *DESIGN & FABRIC SELECTION:*`,
    `• *Style / Design:* ${order.selectedStyleName || 'Custom Bespoke Creation'}`,
    `• *Category:* ${order.category}`,
    `• *Fabric Preference:* ${order.fabricPreference || 'Client providing fabric / Designer to source'}`,
    `• *Color Scheme:* ${order.colorPreference || 'As pictured / Custom colorway'}`,
    `• *Occasion / Owambe:* ${order.occasion || 'Wedding / Special Event'}`,
    `• *Fit Silhouette:* ${order.fitPreference}`,
    ``,
    `📏 *MEASUREMENTS (${order.unit.toUpperCase()}):*`
  );

  const m = order.measurements;
  if (m.bust) lines.push(`• Bust / Chest: ${m.bust} ${order.unit}`);
  if (m.waist) lines.push(`• Waist (Natural / Snatch): ${m.waist} ${order.unit}`);
  if (m.hip) lines.push(`• Hips: ${m.hip} ${order.unit}`);
  if (m.shoulder) lines.push(`• Shoulder Width: ${m.shoulder} ${order.unit}`);
  if (m.sleeve) lines.push(`• Sleeve Length: ${m.sleeve} ${order.unit}`);
  if (m.garmentLength) lines.push(`• Garment / Gown / Agbada Length: ${m.garmentLength} ${order.unit}`);
  if (m.trouserLength) lines.push(`• Trouser Length / Outseam: ${m.trouserLength} ${order.unit}`);
  if (m.neck) lines.push(`• Neck Circumference: ${m.neck} ${order.unit}`);
  if (m.agbadaSpan) lines.push(`• Agbada Hand-to-Hand Span: ${m.agbadaSpan} ${order.unit}`);
  if (m.capSize) lines.push(`• Fila Cap Head Circumference: ${m.capSize} ${order.unit}`);

  const hasAnyMeasurement = Object.values(m).some((val) => val && val.trim() !== '');
  if (!hasAnyMeasurement) {
    lines.push(`• (Measurements to be finalized during WhatsApp video fitting)`);
  }

  if (order.specialInstructions && order.specialInstructions.trim()) {
    lines.push(
      ``,
      `📝 *SPECIAL NOTES & OWAMBE FIT PREFERENCES:*`,
      `"${order.specialInstructions.trim()}"`
    );
  }

  lines.push(
    ``,
    `---`,
    `_Generated via Mona Fashion Nigerian Digital Atelier_`
  );

  return lines.join('\n');
}

export function getCustomOrderWhatsAppUrl(order: CustomOrderState): string {
  const message = formatCustomOrderMessage(order);
  return buildWhatsAppLink(message);
}
