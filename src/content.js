// =====================================================
//  WITYZ GLOBAL COMMODITIES — website ka saara text
//  Text badalna ho toh sirf yeh file edit karo.
// =====================================================

// Images ka format. JPG mein badlo toh yahan '.jpg' likh dena.
const EXT = '.png';
export const img = (name) => '/images/' + name + EXT;

export const site = {
  name: 'WITYZ Global Commodities',
  short: 'WITYZ',
  tagline: 'Sourcing Today for a Stronger Tomorrow',
  slogan: 'Commodities for a Better Tomorrow',
  email: 'info@wityz.com',
  address: 'Dubai, United Arab Emirates',
};

export const home = {
  heroTitle: 'Connecting Markets',
  heroHighlight: 'Across the World',
  heroText:
    'WITYZ Global Commodities is a Dubai-based international trading company sourcing and supplying energy, metals, fertilizers, agricultural and bulk commodities to buyers across the globe.',
  aboutTitle: 'A trusted partner in global commodity trade',
  aboutText: [
    'From our base in Dubai — one of the world\u2019s leading trade hubs — WITYZ connects reliable producers with industrial buyers, distributors and governments worldwide.',
    'We combine global sourcing, strict quality control and efficient logistics to deliver the right commodity, at the right price, on time.',
  ],
};

// 4 core strengths
export const pillars = [
  { title: 'Global Sourcing', text: 'Access to trusted producers and suppliers across key markets.' },
  { title: 'Reliable Supply', text: 'Consistent volumes and on-time delivery you can plan around.' },
  { title: 'Competitive Pricing', text: 'Market-driven pricing backed by strong supplier relationships.' },
  { title: 'Long-term Partnership', text: 'We build lasting relationships, not one-off transactions.' },
];

// 8 business verticals
export const verticals = [
  {
    id: 'energy', no: 1, title: 'Energy & Petroleum',
    tagline: 'Fuelling a Sustainable Tomorrow', image: img('energy'),
    text: 'Crude oil and refined petroleum products for refineries, power and industry.',
    products: ['Crude Oil', 'Petroleum Products', 'LNG', 'LPG', 'Bitumen', 'Fuel Oil'],
  },
  {
    id: 'coal', no: 2, title: 'Coal',
    tagline: 'Powering Industries Worldwide', image: img('coal'),
    text: 'Thermal and coking coal for power generation, steel and cement plants.',
    products: ['Coal', 'Coking Coal', 'Thermal Coal'],
  },
  {
    id: 'metals', no: 3, title: 'Metals & Minerals',
    tagline: 'Building a Stronger Future', image: img('metals'),
    text: 'Ferrous and non-ferrous metals, precious metals and industrial minerals.',
    products: ['Iron Ore', 'Steel Products', 'Copper', 'Aluminium', 'Gold', 'Other Minerals'],
  },
  {
    id: 'fertilizers', no: 4, title: 'Fertilizers',
    tagline: 'Nourishing a Greener Tomorrow', image: img('fertilizers'),
    text: 'Nitrogen, phosphate and compound fertilizers for agriculture worldwide.',
    products: ['Fertilizers', 'Urea', 'DAP / MAP', 'NPK Fertilizer'],
  },
  {
    id: 'construction', no: 5, title: 'Construction',
    tagline: 'Materials for a Better Tomorrow', image: img('construction'),
    text: 'Cement and industrial raw materials for infrastructure and real estate.',
    products: ['Cement', 'Industrial Raw Materials'],
  },
  {
    id: 'petrochemicals', no: 6, title: 'Petrochemicals',
    tagline: 'Driving a Brighter, Cleaner Future', image: img('petrochemicals'),
    text: 'Polymers and chemical feedstocks for manufacturing and processing industries.',
    products: ['Petrochemicals'],
  },
  {
    id: 'agriculture', no: 7, title: 'Agricultural Products',
    tagline: 'From Farms to a Healthier World', image: img('agriculture'),
    text: 'Grains, sugar and edible oils supplied to food processors and distributors.',
    products: ['Agricultural Products', 'Grains', 'Wheat', 'Corn / Maize', 'Rice', 'Sugar', 'Vegetable Oils'],
  },
  {
    id: 'bulk', no: 8, title: 'Bulk Commodities',
    tagline: 'Delivering Value Globally', image: img('bulk'),
    text: 'Dry and liquid bulk cargo handled end-to-end, from loading port to destination.',
    products: ['Other Bulk Commodities'],
  },
];

// Supply chain — 4 steps
export const process = [
  { title: 'Sourcing', text: 'We identify and qualify reliable producers in key origin markets.' },
  { title: 'Quality Assurance', text: 'Independent inspection and documentation at every stage.' },
  { title: 'Logistics & Shipping', text: 'Optimised freight, chartering and port handling worldwide.' },
  { title: 'Delivery & Support', text: 'On-time delivery and after-sales support at destination.' },
];

// Markets — apne asli markets ke hisaab se badal sakte ho
export const regions = ['Middle East', 'Asia', 'Africa', 'Europe', 'Americas'];


// ===== ABOUT US PAGE =====
export const about = {
  intro:
    'WITYZ Global Commodities is an international trading company headquartered in Dubai, United Arab Emirates, specialising in the sourcing and supply of essential commodities across eight business verticals.',
  profile: [
    'We connect producers and manufacturers with buyers across the Middle East, Asia, Africa, Europe and the Americas — offering a single, dependable partner for energy, metals, fertilizers, construction materials, petrochemicals, agricultural and bulk commodities.',
    'Our team combines deep market knowledge with disciplined risk management, transparent documentation and efficient logistics, so every transaction is handled professionally from contract to delivery.',
  ],
  vision:
    'To be a globally trusted commodities partner, connecting markets and powering industries for a stronger, more sustainable tomorrow.',
  mission:
    'To deliver quality commodities reliably and competitively, through ethical trade, strong partnerships and an efficient international supply chain.',
  values: [
    { title: 'Integrity', text: 'Transparent, ethical dealings in every contract and conversation.' },
    { title: 'Reliability', text: 'We deliver what we promise — on specification and on schedule.' },
    { title: 'Quality', text: 'Independent inspection and strict standards at every stage.' },
    { title: 'Partnership', text: 'Long-term relationships built on trust and mutual growth.' },
  ],
  whyDubai: [
    'Strategic location between East and West',
    'World-class ports, free zones and logistics',
    'Strong banking and trade-finance ecosystem',
    'Access to markets across three continents',
  ],
};