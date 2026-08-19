export type NavigationTab = 'home' | 'lookbook' | 'services' | 'about' | 'faq' | 'contact';

export interface LookbookItem {
  id: string;
  title: string;
  category: 'Luxury Agbada & Regalia' | 'Regal Boubou & Bubu' | 'Corseted Aso-Ebi & Gowns' | 'Traditional Bridal & Aso-Oke' | 'Senator & Contemporary Suits' | 'Iro & Buba / Native Sets';
  description: string;
  priceGuideNaira: string;
  priceGuideUSD: string;
  fabricInfo: string;
  turnaround: string;
  imageUrl: string;
  secondaryImages?: string[];
  tags: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  startingPriceNaira: string;
  startingPriceUSD: string;
  turnaround: string;
  image: string;
  features: string[];
  isSignature?: boolean;
}

export interface FabricItem {
  id: string;
  name: string;
  origin: string;
  description: string;
  image: string;
  recommendedFor: string;
  texture: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  experience: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  roleOrCity: string;
  comment: string;
  rating: number;
  garmentTitle: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Timelines & Turnaround' | 'Fabrics & Sourcing' | 'Measurements & Fitting' | 'Owambe & Aso-Ebi' | 'Delivery & Diaspora';
}

export interface CustomOrderState {
  selectedLookbookId?: string;
  selectedStyleName: string;
  category: string;
  fabricPreference: string;
  colorPreference: string;
  occasion: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  deliveryCity: string;
  targetDate: string;
  unit: 'cm' | 'inches';
  measurements: {
    bust: string;
    waist: string;
    hip: string;
    shoulder: string;
    sleeve: string;
    garmentLength: string;
    trouserLength: string;
    neck: string;
    agbadaSpan?: string;
    capSize?: string;
  };
  fitPreference: 'Fitted / Structured' | 'Regular Comfort' | 'Relaxed / Flowing';
  specialInstructions: string;
}
