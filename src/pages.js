// Har page ka Google title aur description.
// Naya page banao toh yahan ek line zaroor jodo: build ke time isi list se
// har page ki apni HTML file aur sitemap.xml banti hai (vite.config.js dekho).
import { verticals, productInfo } from './content.js';
import { slug } from './products.js';

const brand = 'WITYZ Global Commodities';

const entry = (path, title, description) => [path, { title: `${title} | ${brand}`, description }];

export const pages = {
  '/': {
    title: `${brand} | International Commodity Trading, Dubai`,
  }, // description index.html mein hai
  '/about': {
    title: `About Us | ${brand}`,
    description: 'Learn about WITYZ Global Commodities, an international commodity trading company based in Dubai, United Arab Emirates.',
  },
  '/commodities': {
    title: `Our Commodities | ${brand}`,
    description: 'Energy and petroleum, coal, metals and minerals, fertilizers, construction materials, petrochemicals, agricultural and bulk commodities from Dubai.',
  },
  '/products': {
    title: `Products | ${brand}`,
    description: 'Browse the products WITYZ trades, including crude oil, coal, iron ore, steel, copper, urea, cement, polymers, wheat, rice and sugar.',
  },
  '/global-network': {
    title: `Global Network | ${brand}`,
    description: 'From Dubai, WITYZ serves commodity buyers and suppliers across the Middle East, Asia, Africa, Europe and the Americas.',
  },
  '/sourcing-supply': {
    title: `Sourcing & Supply | ${brand}`,
    description: 'How WITYZ sources and supplies commodities, from finding the right producer to shipping and delivery.',
  },
  '/partners': {
    title: `Partners | ${brand}`,
    description: 'Buy from WITYZ or supply with us. See how commodity buyers and suppliers can work with our Dubai trading desk.',
  },
  '/connect': {
    title: `Connect a Company | ${brand}`,
    description: 'Looking for a commodity buyer, supplier or shipping company? Apply with your company, product and route for an introduction by WITYZ.',
  },
  '/market-prices': {
    title: `Commodity Market Prices | ${brand}`,
    description: 'Commodity prices and charts for oil, gas, coal, metals, fertilizers and grains, with monthly World Bank data.',
  },
  '/news': {
    title: `Commodity News | ${brand}`,
    description: 'The latest news on energy, metals, agriculture, construction materials and shipping, updated through the day.',
  },
  '/contact': {
    title: `Contact Us | ${brand}`,
    description: 'Send a business inquiry to WITYZ Global Commodities in Dubai to buy, supply or partner with us.',
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${brand}`,
    description: 'How WITYZ Global Commodities collects, uses and shares the details you send through this website.',
  },
  // Har vertical aur har commodity ka page (content.js se khud banta hai)
  ...Object.fromEntries(verticals.flatMap((v) => [
    entry('/commodities/' + v.id, v.title, `${v.text} Send your requirement to our Dubai trading desk.`),
    ...v.products.map((p) => entry('/products/' + slug(p), p === v.title ? `${p}: Types and Uses` : p, `${productInfo[p]} See types, uses, specifications and shipping, and request a quote.`)),
  ])),
};
