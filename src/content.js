// =====================================================
//  WITYZ GLOBAL COMMODITIES — website ka saara text
//  Text badalna ho toh sirf yeh file edit karo.
// =====================================================

// img = badi photo
const base = import.meta.env?.BASE_URL ?? '/';
export const img = (name) => base + 'images/' + name + '.webp';
// imgSmall = card ke liye chhoti photo
export const imgSmall = (name) => base + 'images/' + name + '-sm.webp';
export const site = {
  name: 'WITYZ Global Commodities',
  short: 'WITYZ',
  tagline: 'Sourcing Today for a Stronger Tomorrow',
  slogan: 'Commodities for a Better Tomorrow',
  email: 'info@wityz.com',
  address: 'Dubai, United Arab Emirates',
};

// Footer ke social icons: apne page ka link '' ke andar daalo
export const social = {
  LinkedIn: '',
  Instagram: '',
  Facebook: '',
  X: '',
  WhatsApp: '', // jaise https://wa.me/9715XXXXXXXX
};

export const home = {
  heroTitle: 'Connecting Markets',
  heroHighlight: 'Across the World',
  heroText:
    'A Dubai-based international trading company sourcing and supplying energy, metals, fertilizers, agricultural and bulk commodities to buyers worldwide.',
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


// ===== CONTACT PAGE =====
export const contact = {
  // Web3Forms ki free key yahan paste karo (Step 5 dekho).
  // Khaali rahegi toh form visitor ka email app khol dega.
  web3formsKey: '',
  hours: 'Sunday – Thursday, 9:00 AM – 6:00 PM (GST)',
  inquiryTypes: ['I want to buy', 'I want to supply', 'Partnership', 'Other'],
};


// ===== PRIVACY POLICY PAGE =====
// Website mein kuch naya jodo jo data leta ho (analytics, chat, form service) toh yahan bhi likho.
export const privacy = {
  updated: '24 December 2026',
  sections: [
    {
      title: 'Who we are',
      text: ['WITYZ Global Commodities ("WITYZ", "we") is a commodity trading company based in Dubai, United Arab Emirates. This policy covers wityz.com and the inquiries and applications you send us through it.'],
    },
    {
      title: 'What we collect',
      text: ['We receive the details you choose to send us:'],
      list: [
        'Contact details: your name, position, email address and phone or WhatsApp number.',
        'Company details: company name, business type, country, city, website and trade licence or registration number.',
        'Trade details: commodity, quantity, route, transport, delivery terms and any message you write.',
      ],
    },
    {
      title: 'How we use it',
      list: [
        'To reply to your inquiry and prepare quotations.',
        'To review your application and check company details.',
        'To look for a suitable buyer, supplier, shipping company or trade partner for you.',
        'To meet our legal and compliance duties.',
      ],
    },
    {
      title: 'Who we share it with',
      text: [
        'If you apply through Connect a Company, we may share your company and trade details with suitable companies to make an introduction. The form asks for your agreement before you submit it.',
        'We may also share details with service providers who help us run our email and website, and with authorities when the law requires it. We do not sell your personal details.',
      ],
    },
    {
      title: 'Cookies and other services',
      text: ['We do not set our own cookies or use visitor tracking on this website. Some outside services receive technical information, such as your IP address, when a page loads:'],
      list: [
        'GitHub Pages hosts this website.',
        'Google Fonts provides the lettering.',
        'TradingView provides the charts on the Market Prices page and may use its own cookies there.',
      ],
    },
    {
      title: 'Links to other websites',
      text: ['Our News and Market Prices pages link to other websites. Their own privacy policies apply once you open them.'],
    },
    {
      title: 'Where your details are handled',
      text: ['We work with companies in many countries, so your details may be handled outside your own country, including by the services and companies described above.'],
    },
    {
      title: 'How long we keep it',
      text: ['We keep your details for as long as we need them for your inquiry, our business relationship or our legal duties. After that we delete them.'],
    },
    {
      title: 'Your rights',
      text: ['Depending on the law that applies to you, you can ask us to show you the details we hold, correct them, delete them or stop using them. You can also withdraw your agreement at any time. This does not change what we did before you withdrew it.'],
    },
    {
      title: 'Changes to this policy',
      text: ['When we change this policy, we will publish the new version here and update the date at the top.'],
    },
  ],
};


// ===== CONNECT PAGE — company application form =====
export const connect = {
  businessTypes: ['Producer / Manufacturer', 'Trader', 'Importer', 'Exporter', 'Distributor', 'End User', 'Shipping / Logistics', 'Other'],
  targets: [
    { title: 'Buyer', text: 'We have goods to sell' },
    { title: 'Supplier', text: 'We need goods' },
    { title: 'Shipping company', text: 'We need our cargo moved' },
    { title: 'Trade partner', text: 'We want a long-term partner' },
  ],
  modes: [
    { title: 'Sea', text: 'Ship' },
    { title: 'Air', text: 'Cargo flight' },
    { title: 'Road', text: 'Truck' },
    { title: 'Rail', text: 'Train' },
    { title: 'Not sure', text: 'Advise us' },
  ],
  frequency: ['One time', 'Every month', 'Every quarter', 'Yearly contract'],
  cargo: ['Dry bulk', 'Liquid bulk / tanker', 'Container', 'Bags or pallets', 'Oversized cargo', 'Not sure'],
  incoterms: ['EXW', 'FCA', 'FOB', 'CFR', 'CIF', 'DAP', 'DDP', 'Not sure'],
  how: [
    { title: 'You apply', text: 'Share your company, commodity and route.' },
    { title: 'We review', text: 'Our desk checks the details and may ask for documents.' },
    { title: 'We look for a match', text: 'We approach suitable companies in our network.' },
    { title: 'You are introduced', text: 'When both sides agree, we connect you.' },
  ],
};


// ===== PRODUCTS PAGE — har product ki short jaankari =====
export const productInfo = {
  // 1. Energy & Petroleum
  'Crude Oil': 'Light, medium and heavy crude grades supplied to refineries on spot and term contracts.',
  'Petroleum Products': 'Refined fuels including diesel (EN590), gasoline, jet fuel and naphtha.',
  'LNG': 'Liquefied natural gas cargoes for power generation, industry and city gas networks.',
  'LPG': 'Propane, butane and mixed LPG for domestic, commercial and industrial use.',
  'Bitumen': 'Penetration and viscosity grade bitumen for road construction and waterproofing.',
  'Fuel Oil': 'High and low sulphur fuel oil for power plants, industry and marine bunkering.',

  // 2. Coal
  'Coal': 'A broad range of coal grades for power, cement and industrial applications.',
  'Coking Coal': 'Metallurgical coal for steel production, supplied to specified quality parameters.',
  'Thermal Coal': 'Steam coal in various calorific values (GAR/NAR) for power generation.',

  // 3. Metals & Minerals
  'Iron Ore': 'Iron ore fines, lumps and pellets for steel mills and pellet plants.',
  'Steel Products': 'HR/CR coils, rebars, billets, plates, pipes and structural steel.',
  'Copper': 'Copper cathodes, concentrates, wire rods and scrap.',
  'Aluminium': 'Primary aluminium ingots, billets and alloys for manufacturing.',
  'Gold': 'Gold bullion and doré, traded in compliance with international standards.',
  'Other Minerals': 'Manganese, chrome, bauxite, gypsum and other industrial minerals.',

  // 4. Fertilizers
  'Fertilizers': 'A complete range of nitrogen, phosphate and potash fertilizers.',
  'Urea': 'Granular and prilled urea (46% N) for agriculture and industrial use.',
  'DAP / MAP': 'Diammonium and monoammonium phosphate for high-yield crop nutrition.',
  'NPK Fertilizer': 'Compound NPK fertilizers in multiple grades for balanced nutrition.',

  // 5. Construction
  'Cement': 'Ordinary Portland Cement (OPC), clinker and blended cements in bulk and bags.',
  'Industrial Raw Materials': 'Gypsum, limestone, slag, aggregates and other construction inputs.',

  // 6. Petrochemicals
  'Petrochemicals': 'Polymers (PE, PP, PVC), methanol, base oils and chemical feedstocks.',

  // 7. Agricultural Products
  'Agricultural Products': 'Food and feed commodities sourced from leading producing regions.',
  'Grains': 'Barley, pulses, soybeans and other grains for food and feed industries.',
  'Wheat': 'Milling and feed wheat with full quality certification.',
  'Corn / Maize': 'Yellow and white maize for animal feed, starch and food processing.',
  'Rice': 'Basmati and non-basmati rice varieties for global food markets.',
  'Sugar': 'ICUMSA 45 refined sugar and raw sugar for food and beverage industries.',
  'Vegetable Oils': 'Sunflower, palm, soybean and rapeseed oils — crude and refined.',

  // 8. Bulk Commodities
  'Other Bulk Commodities': 'Dry and liquid bulk cargoes sourced and shipped on request.',
};

// ===== GLOBAL NETWORK PAGE =====
// ⚠️ Yeh EXAMPLE countries hain — apne asli markets ke hisaab se badlo
export const network = {
  hub: {
    city: 'Dubai, United Arab Emirates',
    text: 'Our headquarters sits at the crossroads of East and West — giving us direct access to the Gulf, Asia, Africa and Europe through world-class ports, free zones and trade-finance networks.',
  },
  regions: [
    {
      name: 'Middle East & GCC',
      role: 'Headquarters & regional hub',
      countries: ['United Arab Emirates', 'Saudi Arabia', 'Oman', 'Qatar', 'Kuwait', 'Bahrain'],
    },
    {
      name: 'South Asia',
      role: 'Key buyer & supplier markets',
      countries: ['India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal'],
    },
    {
      name: 'East & Southeast Asia',
      role: 'Manufacturing & demand centres',
      countries: ['China', 'Indonesia', 'Malaysia', 'Vietnam', 'Singapore'],
    },
    {
      name: 'Africa',
      role: 'Growth markets & resource origins',
      countries: ['Egypt', 'Kenya', 'Nigeria', 'South Africa', 'Tanzania'],
    },
    {
      name: 'Europe',
      role: 'Industrial & agricultural trade',
      countries: ['Turkey', 'Netherlands', 'Romania', 'Spain', 'Georgia'],
    },
    {
      name: 'Americas',
      role: 'Agricultural & energy origins',
      countries: ['Brazil', 'United States', 'Argentina', 'Colombia'],
    },
  ],
  capabilities: [
    { title: 'Supplier Network', text: 'Relationships with qualified producers, refiners, mines and mills in major origin markets.' },
    { title: 'Buyer Network', text: 'Industrial end-users, distributors and government agencies across growing economies.' },
    { title: 'Logistics Partners', text: 'Shipping lines, charterers, freight forwarders and port agents for seamless movement.' },
    { title: 'Inspection & Compliance', text: 'Independent surveyors and full documentation to international trade standards.' },
  ],
};

// ===== SOURCING & SUPPLY PAGE =====
export const sourcing = {
  intro: [
    'WITYZ manages the complete commodity supply chain — from identifying the right origin to delivering at the buyer\u2019s port or warehouse.',
    'Every transaction is backed by qualified suppliers, independent inspection, secure trade-finance instruments and experienced logistics partners.',
  ],
  steps: [
    { title: 'Requirement & Inquiry', text: 'We understand your product, specification, quantity, destination and timeline.' },
    { title: 'Sourcing & Supplier Qualification', text: 'We identify and verify reliable producers, refiners and mills in the right origin markets.' },
    { title: 'Offer & Contract', text: 'Transparent offers and clear contracts covering price, quality, delivery and payment terms.' },
    { title: 'Quality Inspection', text: 'Independent surveyors verify quality and quantity at loading, with full certification.' },
    { title: 'Logistics & Shipping', text: 'Vessel chartering, freight booking, port handling and complete shipping documentation.' },
    { title: 'Delivery & After-Sales', text: 'On-time delivery at destination, with ongoing support for repeat and long-term supply.' },
  ],
  shippingTerms: [
    { code: 'FOB', name: 'Free On Board' },
    { code: 'CFR', name: 'Cost and Freight' },
    { code: 'CIF', name: 'Cost, Insurance and Freight' },
    { code: 'DAP', name: 'Delivered At Place' },
  ],
  paymentTerms: [
    'Letter of Credit (LC)',
    'Documentary Collection',
    'Telegraphic Transfer (TT)',
    'Terms agreed per contract',
  ],
  quality: [
    'Independent third-party inspection at loading port',
    'Certificate of Origin, Quality and Quantity',
    'Full shipping documentation (B/L, invoice, packing list)',
    'KYC and compliance checks on all counterparties',
    'Adherence to international trade and sanctions regulations',
    'Traceable sourcing from qualified producers',
  ],
};


// ===== PARTNERS PAGE =====
export const partners = {
  buyers: {
    title: 'For Buyers',
    text: 'Industrial end-users, distributors and government agencies looking for a dependable source of commodities.',
    benefits: [
      'Access to multiple qualified origins',
      'Competitive, market-driven pricing',
      'Consistent quality with independent inspection',
      'Flexible Incoterms and payment structures',
      'Reliable volumes for spot and long-term contracts',
    ],
    cta: 'Become a Buyer',
  },
  suppliers: {
    title: 'For Suppliers',
    text: 'Producers, refiners, mines, mills and manufacturers looking to reach new international markets.',
    benefits: [
      'Access to buyers across our trade regions',
      'Professional, transparent contracting',
      'Secure trade-finance instruments',
      'Logistics and documentation support',
      'Long-term offtake opportunities',
    ],
    cta: 'Become a Supplier',
  },
  industries: [
    'Oil Refineries & Energy Companies',
    'Power Plants & Utilities',
    'Steel Mills & Foundries',
    'Cement & Construction Companies',
    'Fertilizer Distributors & Agri-businesses',
    'Food Processors & FMCG',
    'Chemical & Plastics Manufacturers',
    'Government & Public Sector Buyers',
  ],
  steps: [
    { title: 'Get in Touch', text: 'Send us your company details and what you buy or supply.' },
    { title: 'Verification', text: 'We complete a quick KYC and understand your requirements in detail.' },
    { title: 'Start Trading', text: 'Receive offers or orders and begin a long-term partnership.' },
  ],
};

// ===== HOMEPAGE: SAWAAL-JAWAAB =====
// Payment ya delivery terms badlo toh upar sourcing mein bhi badalna
export const faq = [
  { q: 'What should I send to get a quotation?', a: 'Tell us the product and specification, the quantity, the destination port or city, and when you need it. If you prefer certain delivery or payment terms, mention those too.' },
  { q: 'Which delivery terms do you work with?', a: 'We commonly work on FOB, CFR, CIF and DAP. The final term is agreed in each contract.' },
  { q: 'How are payments handled?', a: 'By Letter of Credit (LC), Documentary Collection or Telegraphic Transfer (TT), as agreed per contract.' },
  { q: 'How is quality checked?', a: 'Independent surveyors verify quality and quantity at the loading port. You receive certificates of origin, quality and quantity with the shipping documents.' },
  { q: 'How do I become a supplier?', a: 'Send us your company details and what you supply. We complete a KYC check, understand your offer in detail and then begin trading.' },
];
