import heroVillaImg from '../assets/images/hero_luxury_villa_1796643582253.jpg';
import house3MarlaImg from '../assets/images/property_3_marla_modern_1796643582550.jpg';
import house5MarlaImg from '../assets/images/property_5_marla_villa_1796643583501.jpg';
import furnishedInteriorImg from '../assets/images/property_furnished_interior_1796643583978.jpg';
import communityBoulevardImg from '../assets/images/about_anayaa_architecture_1796643584307.jpg';

export const BUSINESS_INFO = {
  brandName: 'ANAYAA HOMES',
  legalName: 'Anayaa Homes Pvt Ltd',
  officeAddress:
    '61 Block A, Omega Residencia, near Al Rehman Garden Phase 2, near Faizpur Interchange, Lahore, Pakistan.',
  shortAddress: '61 Block A, Omega Residencia, Faizpur Interchange, Lahore',
  phoneDisplay: '+92 324 5230094',
  phoneHref: 'tel:+923245230094',
  whatsappNumber: '923245230094',
  whatsappHref: 'https://wa.me/923245230094',
  workingHours: 'Mon – Sun: 10:00 AM – 8:00 PM',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_MEDIA = {
  image: heroVillaImg,
  alt: 'Contemporary white double-storey luxury villa with swimming pool under clear blue sky',
};

export const ABOUT_MEDIA = {
  image: communityBoulevardImg,
  alt: 'Upscale gated residential avenue with modern double-storey villas at golden hour',
};

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: '3-marla-houses',
    index: '01',
    title: '3 Marla Double Storey Houses',
    summary:
      'Thoughtfully planned family residences built with A-grade solid brick masonry, modern facades, and efficient dual-floor layouts.',
    detail: '3 Bedrooms · 3–4 Baths · Car Porch · Double Kitchen',
  },
  {
    id: '5-marla-houses',
    index: '02',
    title: '5 Marla Double Storey Houses',
    summary:
      'Spacious contemporary homes featuring travertine elevations, grand TV lounges, stylish wood cabinetry, and terrace living.',
    detail: '4 Bedrooms · 5 Baths · Drawing & Dining · Spacious Porch',
  },
  {
    id: 'furnished-houses',
    index: '03',
    title: 'Fully Furnished Houses',
    summary:
      'Move-in-ready residences curated with custom sofa sets, designer lighting, curtains, inverter appliances, and luxury interiors.',
    detail: 'Turnkey Interiors · Appliances Ready · Immediate Possession',
  },
  {
    id: 'cash-purchase',
    index: '04',
    title: 'Cash Purchase',
    summary:
      'Direct, transparent cash transactions with complete society file verification, registry clarity, and immediate key handover.',
    detail: 'Instant Transfer · Verified Title · Zero Hidden Fees',
  },
  {
    id: 'installment-plans',
    index: '05',
    title: 'Installment Plans',
    summary:
      'Flexible monthly and quarterly installment schedules structured for salaried professionals, business owners, and overseas Pakistanis.',
    detail: 'Flexible Booking · Easy Monthly Plan · Early Possession',
  },
  {
    id: 'buying-selling-plots',
    index: '06',
    title: 'Buying and Selling Plots',
    summary:
      'Strategic residential and commercial plot brokerage across prime blocks with fair market valuation and swift transfer handling.',
    detail: 'On-Ground Possession Plots · High ROI Corridors',
  },
];

export type PropertyCategory =
  | 'All Properties'
  | '3 Marla Houses'
  | '5 Marla Houses'
  | 'Fully Furnished'
  | 'Residential Plots';

export interface PropertyItem {
  id: string;
  title: string;
  category: Exclude<PropertyCategory, 'All Properties'>;
  location: 'Omega Residencia' | 'Al Rehman Garden Phase 2' | 'Al Jalil Garden';
  size: string;
  paymentType: 'Cash & Installments' | 'Installment Plan' | 'Cash Purchase';
  priceLabel: string;
  specs: string;
  bedrooms?: number;
  bathrooms?: number;
  storeys?: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
}

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'omega-5-marla-villa',
    title: 'Contemporary 5 Marla Double Storey Residence',
    category: '5 Marla Houses',
    location: 'Omega Residencia',
    size: '5 Marla',
    paymentType: 'Cash & Installments',
    priceLabel: 'PKR 1.85 Crore',
    specs: '4 Beds · 5 Baths · Double Storey · Brand New',
    bedrooms: 4,
    bathrooms: 5,
    storeys: 'Double Storey',
    image: house5MarlaImg,
    imageAlt: '5 Marla contemporary white stone double-storey house in Omega Residencia Lahore',
    description:
      'Architect-designed 5 Marla double-storey home in Block A of Omega Residencia, steps from main boulevard, landscaped parks, and Anayaa Homes head office.',
    highlights: [
      'Natural travertine & sleek contemporary elevation',
      'Dual fitted kitchens with solid ash wood doors',
      'Tiled car porch for large sedan and SUV',
      'Available on cash purchase or tailored installment schedule',
    ],
  },
  {
    id: 'al-rehman-3-marla-modern',
    title: 'Modern 3 Marla Double Storey Family Home',
    category: '3 Marla Houses',
    location: 'Al Rehman Garden Phase 2',
    size: '3 Marla',
    paymentType: 'Installment Plan',
    priceLabel: 'PKR 1.15 Crore',
    specs: '3 Beds · 4 Baths · Double Storey · Easy Plan',
    bedrooms: 3,
    bathrooms: 4,
    storeys: 'Double Storey',
    image: house3MarlaImg,
    imageAlt: '3 Marla double-storey modern house with wood louver accents in Al Rehman Garden Phase 2',
    description:
      'Newly constructed 3 Marla double-storey house with warm vertical wood louver elevation, sunlit bedrooms, and immediate utility connections.',
    highlights: [
      'A+ solid brick construction with concealed wiring',
      '2 minutes from Faizpur Interchange & Main Sharaqpur Road',
      'Flexible down payment and monthly installment plan',
      'Complete society transfer & possession guarantee',
    ],
  },
  {
    id: 'al-jalil-furnished-luxury',
    title: 'Designer Fully Furnished 5 Marla Home',
    category: 'Fully Furnished',
    location: 'Al Jalil Garden',
    size: '5 Marla',
    paymentType: 'Cash Purchase',
    priceLabel: 'PKR 2.15 Crore',
    specs: '4 Beds · 5 Baths · Turnkey Furnished · Move-In Ready',
    bedrooms: 4,
    bathrooms: 5,
    storeys: 'Double Storey',
    image: furnishedInteriorImg,
    imageAlt: 'Luxury fully furnished contemporary living room with marble floors and brass lighting',
    description:
      'Exquisitely furnished double-storey home in Al Jalil Garden delivered with custom lounge seating, Italian-style marble tiles, designer lighting, and full curtains.',
    highlights: [
      'Complete bespoke furniture package included',
      'Concealed ceiling lights, chandeliers & feature media wall',
      'Gated 24/7 security and underground electricity',
      'Ready for immediate family occupancy or high rental yield',
    ],
  },
  {
    id: 'omega-3-marla-installments',
    title: '3 Marla Designer House on Installments',
    category: '3 Marla Houses',
    location: 'Omega Residencia',
    size: '3 Marla',
    paymentType: 'Installment Plan',
    priceLabel: 'PKR 1.08 Crore',
    specs: '3 Beds · 3 Baths · Double Storey · 24-Month Plan',
    bedrooms: 3,
    bathrooms: 3,
    storeys: 'Double Storey',
    image: house3MarlaImg,
    imageAlt: 'Brand new 3 Marla double-storey house on installments in Omega Residencia Lahore',
    description:
      'Smartly designed 3 Marla home ideal for young families seeking an affordable entry into a gated, secure Lahore housing community.',
    highlights: [
      'Booking from 35% down payment with easy installments',
      'Master bedroom terrace with tempered glass railing',
      'Close to Jamia Mosque, commercial market & park',
      'Zero hidden society transfer charges',
    ],
  },
  {
    id: 'al-jalil-5-marla-corner',
    title: '5 Marla Park-Facing Luxury Villa',
    category: '5 Marla Houses',
    location: 'Al Jalil Garden',
    size: '5 Marla',
    paymentType: 'Cash & Installments',
    priceLabel: 'PKR 1.95 Crore',
    specs: '4 Beds · 5 Baths · Park Facing · Double Storey',
    bedrooms: 4,
    bathrooms: 5,
    storeys: 'Double Storey',
    image: house5MarlaImg,
    imageAlt: 'Park facing 5 Marla luxury contemporary villa in Al Jalil Garden Lahore',
    description:
      'Prime park-facing 5 Marla double-storey residence combining clean architectural lines, spacious lounges, and direct M-2 Motorway access.',
    highlights: [
      'Open green park view with 40-ft carpeted street',
      'Premium sanitary fittings & Spanish-style floor tiles',
      'Dedicated powder room and servant quarter access',
      'Ideal for overseas Pakistanis and end-user families',
    ],
  },
  {
    id: 'al-rehman-prime-plots',
    title: 'Possession Residential Plots (3 & 5 Marla)',
    category: 'Residential Plots',
    location: 'Al Rehman Garden Phase 2',
    size: '3 & 5 Marla',
    paymentType: 'Cash & Installments',
    priceLabel: 'From PKR 36 Lac',
    specs: 'On-Ground Possession · Registry Ready · Prime Blocks',
    image: communityBoulevardImg,
    imageAlt: 'Gated residential boulevard with developed plots and homes near Faizpur Interchange',
    description:
      'Verified residential plots ready for immediate construction or long-term capital appreciation across Omega Residencia, Al Rehman Garden Phase 2, and Al Jalil Garden.',
    highlights: [
      '100% clear title and on-ground demarcation',
      'Corner, park-facing & main boulevard options available',
      'Full buy-and-sell advisory with transparent commission',
      'Direct assistance for custom house construction',
    ],
  },
];

export interface LocationItem {
  name: 'Omega Residencia' | 'Al Rehman Garden Phase 2' | 'Al Jalil Garden';
  corridor: string;
  driveTime: string;
  description: string;
  highlights: string[];
  image: string;
}

export const LOCATIONS: LocationItem[] = [
  {
    name: 'Omega Residencia',
    corridor: 'Main Sharaqpur Road · Faizpur Interchange',
    driveTime: 'Head Office Location · Block A',
    description:
      'Home to Anayaa Homes Pvt Ltd head office at 61 Block A. A rapidly thriving gated society offering wide carpeted roads, uninterrupted utilities, parks, and high-value 3 & 5 Marla homes.',
    highlights: [
      'Direct access to Faizpur Interchange & M-2 Motorway',
      'Fully developed residential blocks with active families',
      '3 & 5 Marla houses available on cash and installments',
    ],
    image: communityBoulevardImg,
  },
  {
    name: 'Al Rehman Garden Phase 2',
    corridor: 'Near Faizpur Interchange · Lahore',
    driveTime: '3 Min from Faizpur Interchange',
    description:
      'One of Lahore’s most established family communities featuring schools, hospitals, commercial zones, lush parks, and steady capital appreciation for homeowners and investors.',
    highlights: [
      'Immediate connection to Lahore Ring Road & GT Road',
      'Thriving commercial markets and educational campuses',
      'Strong rental demand for 3 & 5 Marla double-storey homes',
    ],
    image: house5MarlaImg,
  },
  {
    name: 'Al Jalil Garden',
    corridor: 'Main Jaranwala / Sharaqpur Road · M-2',
    driveTime: 'Opposite Faizpur Interchange',
    description:
      'A premier flagship housing community with underground electrification, grand mosque, theme parks, and modern infrastructure tailored for refined family living.',
    highlights: [
      '24/7 gated security & underground utility network',
      'Signature blocks with high-end furnished & new villas',
      'Prime resale liquidity for residential plots & homes',
    ],
    image: house3MarlaImg,
  },
];

export const WHY_CHOOSE_US = [
  {
    index: '01',
    title: 'Verified Legal & File Transparency',
    description:
      'Every house and plot undergoes strict registry, society allotment, and possession verification before reaching our clients.',
  },
  {
    index: '02',
    title: 'Cash & Custom Installment Flexibility',
    description:
      'Whether paying full cash for rapid transfer or choosing structured installments, we tailor payment terms around your budget.',
  },
  {
    index: '03',
    title: 'Superior Double-Storey Craftsmanship',
    description:
      'We curate and deliver residences built with A-grade steel, solid brickwork, modern elevations, and lasting interior finishes.',
  },
  {
    index: '04',
    title: 'Dedicated On-Ground Site Visits',
    description:
      'Visit our office at 61 Block A, Omega Residencia for guided tours across Omega Residencia, Al Rehman Garden Phase 2, and Al Jalil Garden.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Muhammad Tariq Mahmood',
    role: 'Homeowner · 5 Marla Double Storey, Omega Residencia',
    quote:
      'Anayaa Homes handled our entire 5 Marla purchase in Block A with complete clarity. From inspecting construction quality to finalizing the society transfer, there were zero surprises and we moved in within three weeks.',
  },
  {
    name: 'Ayesha & Kamran Siddiqui',
    role: 'Buyers · 3 Marla Installment Plan, Al Rehman Garden Phase 2',
    quote:
      'We wanted a newly built 3 Marla double-storey home on a manageable installment schedule near Faizpur Interchange. Their team structured a clear payment plan and guided us through every milestone.',
  },
  {
    name: 'Chaudhry Bilal Akram',
    role: 'Overseas Investor · Fully Furnished Residence, Al Jalil Garden',
    quote:
      'Buying property from abroad usually feels stressful, but Anayaa Homes shared live video walkthroughs, verified every document, and delivered a turnkey furnished house ready for immediate family use.',
  },
];
