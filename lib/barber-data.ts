export type ServiceCategory = 'all' | 'hair' | 'shave' | 'packages';
export type HairTextureFilter = 'all' | 'coarse' | 'fine' | 'coiled';

export interface BarberService {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  durationMinutes: number;
  price: number;
  summary: string;
  includedRitual: string[];
  recommendedTextures: Exclude<HairTextureFilter, 'all'>[];
}

export interface MasterBarber {
  id: string;
  name: string;
  role: string;
  experienceYears: number;
  chairNumber: string;
  bio: string;
  specialties: string[];
  signatureTool: string;
  availabilityDays: string;
  retentionRate: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  serviceUsed: string;
  barberName: string;
  tenureLabel: string;
  beforeAfterStatement: string;
  quote: string;
}

export interface ApothecaryProduct {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  volume: string;
  price: number;
  notes: string;
  description: string;
  availability: string;
}

export const BARBER_SERVICES: BarberService[] = [
  {
    id: 'architectural-scissor-cut',
    index: '01',
    title: 'Architectural Scissor & Taper Cut',
    category: 'hair',
    categoryLabel: 'Hair Architecture',
    durationMinutes: 45,
    price: 75,
    summary:
      'Bespoke scissor-over-comb structural shaping tailored to cranial bone structure, growth direction, and natural crown fall so the silhouette holds cleanly for 5 to 6 weeks.',
    includedRitual: ['Cranial Consultation', 'Botanical Wash & Scalp Massage', 'Hot Eucalyptus Neck Towel'],
    recommendedTextures: ['coarse', 'fine'],
  },
  {
    id: 'zero-grade-skin-fade',
    index: '02',
    title: 'Zero-Grade Foil Fade & Textured Crop',
    category: 'hair',
    categoryLabel: 'Hair Architecture',
    durationMinutes: 50,
    price: 80,
    summary:
      'Seamless gradient blending from zero-gapped Japanese steel clippers and titanium foil shavers into a hand-textured top with weight removal.',
    includedRitual: ['Precision Foil Finish', 'Razor Line-Up', 'Kaolin Clay Matte Styling'],
    recommendedTextures: ['coarse', 'coiled', 'fine'],
  },
  {
    id: 'hot-towel-straight-razor-shave',
    index: '03',
    title: 'Traditional Hot-Towel Straight-Razor Shave',
    category: 'shave',
    categoryLabel: 'Razor & Beard',
    durationMinutes: 45,
    price: 70,
    summary:
      'Three-stage thermal linen compression with sandalwood pre-shave oil, whipped tallow & glycerin lather applied with silver-tip badger brush, and two-pass feather-blade straight razor glide.',
    includedRitual: ['3 Steamed Linen Towels', 'Two-Pass Straight Razor', 'Cold Alabaster Stone Seal'],
    recommendedTextures: ['coarse', 'fine', 'coiled'],
  },
  {
    id: 'beard-sculpture-conditioning',
    index: '04',
    title: 'Beard Architecture & Steam Conditioning',
    category: 'shave',
    categoryLabel: 'Razor & Beard',
    durationMinutes: 35,
    price: 55,
    summary:
      'Geometric jawline balancing with freehand shear work, cheek and neck straight-razor detailing, and deep cedarwood-bergamot thermal oil infusion.',
    includedRitual: ['Straight-Razor Cheek Line', 'Steam Oil Compression', 'Boar Bristle Tension Blowout'],
    recommendedTextures: ['coarse', 'coiled'],
  },
  {
    id: 'crosby-executive-ritual',
    index: '05',
    title: 'The Crosby Full Executive Ritual',
    category: 'packages',
    categoryLabel: 'Executive Package',
    durationMinutes: 90,
    price: 145,
    summary:
      'Our flagship 90-minute restoration combining the Architectural Haircut, either a Traditional Straight-Razor Shave or Full Beard Sculpture, and a charcoal-clay detoxifying facial compression.',
    includedRitual: ['Full Haircut + Razor Shave', 'Charcoal Botanical Facial', 'Top-Shelf Whisky or Espresso'],
    recommendedTextures: ['coarse', 'fine', 'coiled'],
  },
  {
    id: 'long-hair-shear-layering',
    index: '06',
    title: 'Long-Form Shear Layering & Flow Balance',
    category: 'hair',
    categoryLabel: 'Hair Architecture',
    durationMinutes: 60,
    price: 90,
    summary:
      'Dedicated all-scissor session for collar-length to shoulder-length hair focusing on internal movement, perimeter weight balance, and natural air-dried texture.',
    includedRitual: ['Internal Channel Cutting', 'Argan & Hinoki Conditioning', 'Diffused Natural Finish'],
    recommendedTextures: ['fine', 'coarse'],
  },
];

export const MASTER_BARBERS: MasterBarber[] = [
  {
    id: 'julian-vance',
    name: 'Julian Vance',
    role: 'Founder & Master Barber',
    experienceYears: 16,
    chairNumber: 'Chair 01',
    bio: 'Trained on Savile Row in London before opening Aurum & Blade on Crosby Street in 2018. Specializes in all-scissor architectural tailoring and classic wet shaves.',
    specialties: ['Scissor-Over-Comb Tailoring', 'Executive Contours', 'Straight-Razor Wet Shaves'],
    signatureTool: 'Mizutani Acroleaf Wide K-50 Shears',
    availabilityDays: 'Tue – Sat · 09:00 – 19:00',
    retentionRate: '99.1%',
  },
  {
    id: 'mateo-rossi',
    name: 'Mateo Rossi',
    role: 'Principal Barber & Fade Architect',
    experienceYears: 11,
    chairNumber: 'Chair 02',
    bio: 'Milan-born craft barber known for microscopic fade transitions, textured Mediterranean crops, and razor-sharp beard geometry.',
    specialties: ['Zero-Grade Skin Fades', 'Beard Sculpture', 'Coarse Hair Weight Removal'],
    signatureTool: 'Feather Artist Club DX Wood Razor',
    availabilityDays: 'Wed – Sun · 10:00 – 20:00',
    retentionRate: '98.4%',
  },
  {
    id: 'marcus-thorne',
    name: 'Marcus Thorne',
    role: 'Senior Master Barber',
    experienceYears: 13,
    chairNumber: 'Chair 03',
    bio: 'Specialist in coiled textures, precision taper work, and long-form shear layering with a focus on effortless grow-out between 5-week intervals.',
    specialties: ['Coiled & Textured Tapers', 'Long-Form Shear Work', 'Hot-Towel Facial Rituals'],
    signatureTool: 'Hikari Ray Cosmos 6.5" Japanese Steel',
    availabilityDays: 'Mon – Fri · 09:00 – 18:30',
    retentionRate: '97.9%',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'testimonial-1',
    clientName: 'Henrik Lindqvist',
    role: 'Managing Partner',
    organization: 'Vanguard Architectural Studio',
    serviceUsed: 'Architectural Scissor & Taper Cut',
    barberName: 'Julian Vance',
    tenureLabel: 'Client Since 2019 · 42 Visits',
    beforeAfterStatement:
      'Extended haircut lifespan from 2.5 weeks to a clean 5.5-week grow-out cycle without cowlick flaring at the crown.',
    quote:
      'Most shops rely on heavy styling paste to hide uneven blending. Julian maps the crown direction so my hair sits naturally in place four weeks later with zero product.',
  },
  {
    id: 'testimonial-2',
    clientName: 'Devon Stirling',
    role: 'VP of Brand Strategy',
    organization: 'Mercer Capital Group',
    serviceUsed: 'The Crosby Full Executive Ritual',
    barberName: 'Mateo Rossi',
    tenureLabel: 'Client Since 2021 · 29 Visits',
    beforeAfterStatement:
      'Eliminated chronic razor burn along the lower neck while cutting daily morning grooming down to under 3 minutes.',
    quote:
      'Mateo’s straight-razor beard line and hot-towel ritual before board weeks is unmatched in Manhattan. The cold alabaster stone compression completely eliminated post-shave irritation.',
  },
  {
    id: 'testimonial-3',
    clientName: 'Rafael Morales',
    role: 'Creative Director',
    organization: 'Atelier Mono NYC',
    serviceUsed: 'Zero-Grade Foil Fade & Textured Crop',
    barberName: 'Marcus Thorne',
    tenureLabel: 'Client Since 2020 · 36 Visits',
    beforeAfterStatement:
      'Transitioned from rushed 20-minute chain cuts to a consistent 50-minute structural fade with zero visible transition steps.',
    quote:
      'You never feel rushed out of the chair. Every appointment starts on the minute with an espresso and ends with a hot eucalyptus towel and surgical-grade edge work.',
  },
];

export const APOTHECARY_PRODUCTS: ApothecaryProduct[] = [
  {
    id: 'beard-oil-04',
    code: 'FORMULA NO. 04',
    name: 'Sandalwood & Bergamot Beard Oil',
    subtitle: 'Cold-Pressed Jojoba & Argan Conditioning',
    volume: '100 ml / 3.4 fl. oz.',
    price: 48,
    notes: 'Mysore Sandalwood · Calabrian Bergamot · Vetiver Root',
    description:
      'Lightweight non-comedogenic botanical oil formulated in small batches to soften coarse facial hair and hydrate the underlying skin barrier without residue.',
    availability: 'In Studio Stock',
  },
  {
    id: 'styling-pomade-07',
    code: 'FORMULA NO. 07',
    name: 'Kaolin & Beeswax Matte Styling Pomade',
    subtitle: 'Firm Architectural Hold · Zero Shine',
    volume: '85 g / 3.0 oz.',
    price: 38,
    notes: 'White Kaolin Clay · Raw Beeswax · Hinoki Cypress',
    description:
      'Water-soluble mineral clay pomade engineered for reworked texture, natural volume, and humidity resistance throughout a 14-hour day.',
    availability: 'In Studio Stock',
  },
  {
    id: 'aftershave-serum-12',
    code: 'FORMULA NO. 12',
    name: 'Post-Shave Botanical Recovery Serum',
    subtitle: 'Alcohol-Free Barrier Soothing Emulsion',
    volume: '30 ml / 1.0 fl. oz.',
    price: 42,
    notes: 'Blue Chamomile · Tasmanian Pepperberry · Niacinamide',
    description:
      'Calms straight-razor micro-abrasions on contact, sealing pores and restoring neutral pH after thermal towel shaving rituals.',
    availability: 'Limited Batch',
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '09:30',
  '10:30',
  '11:45',
  '13:15',
  '14:30',
  '16:00',
  '17:15',
  '18:30',
];

export const LOUNGE_POURS = [
  'Double Ristretto Espresso',
  'Japanese Single Malt (Neat)',
  'Cold-Pressed Yuzu & Hinoki Tonic',
  'Kyoto Slow-Drip Cold Brew',
];
