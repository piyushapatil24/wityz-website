import { useEffect, useState } from 'react';

export const priceCats = {
  energy: 'Energy',
  coal: 'Coal',
  metals: 'Metals & Minerals',
  fertilizers: 'Fertilizers',
  agriculture: 'Agriculture',
};

// Inka free market price nahi milta, isliye "Price on request"
export const onRequest = ['Cement', 'Steel Products', 'Bitumen', 'LPG', 'Fuel Oil', 'Coking Coal', 'Petrochemicals', 'NPK Fertilizer'];

export const quoteLink = (product, quantity, to) => '/contact?' + new URLSearchParams({ commodity: product, ...(quantity && { quantity }), ...(to && { to }) });

export const money = (v) =>
  '$' + v.toLocaleString('en-US', v < 1000
    ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    : { maximumFractionDigits: 0 });

export function monthName(m, month = 'short') {
  return new Date(m + '-15').toLocaleDateString('en-GB', { month, year: 'numeric' });
}

export const latest = (item) => item.history.at(-1);

// Pichhle mahine se kitna % badla
export function change(item) {
  const [a, b] = item.history.slice(-2).map((h) => h[1]);
  return ((b - a) / a) * 100;
}

export function usePrices() {
  const [data, setData] = useState({ status: 'loading', month: null, items: [] });
  useEffect(() => {
    let on = true;
    fetch(import.meta.env.BASE_URL + 'prices.json', { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((d) => on && setData({ status: 'ready', ...d }))
      .catch(() => on && setData({ status: 'error', month: null, items: [] }));
    return () => { on = false; };
  }, []);
  return data;
}

// Jin commodities ka apna free market rate nahi hai, unke page par yeh milte-julte rate dikhte hain
const related = {
  'Petroleum Products': ['Crude Oil (Brent)', 'Crude Oil (WTI)', 'Crude Oil (Dubai)'],
  'LPG': ['Crude Oil (Brent)', 'LNG (Japan)'],
  'Bitumen': ['Crude Oil (Brent)', 'Crude Oil (Dubai)'],
  'Fuel Oil': ['Crude Oil (Brent)', 'Crude Oil (Dubai)'],
  'Coal': ['Thermal Coal (Australia)', 'Thermal Coal (South Africa)'],
  'Coking Coal': ['Thermal Coal (Australia)', 'Iron Ore (CFR)'],
  'Steel Products': ['Iron Ore (CFR)', 'Zinc', 'Thermal Coal (Australia)'],
  'NPK Fertilizer': ['Urea', 'DAP', 'Potash (MOP)'],
  'Cement': ['Thermal Coal (Australia)', 'Crude Oil (Brent)'],
  'Industrial Raw Materials': ['Thermal Coal (Australia)', 'Iron Ore (CFR)'],
  'Petrochemicals': ['Crude Oil (Brent)', 'LNG (Japan)'],
  'Agricultural Products': ['Wheat (US HRW)', 'Corn / Maize', 'Rice (Thai 5%)', 'Sugar (World)', 'Soybeans', 'Palm Oil'],
  'Other Bulk Commodities': ['Iron Ore (CFR)', 'Thermal Coal (Australia)', 'Wheat (US HRW)'],
};

// own = true: isi commodity ka rate. false: sirf milte-julte rate
export function ratesFor(name, items) {
  const own = items.filter((i) => i.product === name);
  if (own.length) return { own: true, list: own };
  return { own: false, list: (related[name] ?? []).map((n) => items.find((i) => i.name === n)).filter(Boolean) };
}

// TradingView par jinka live rate milta hai: [symbol, unit]
export const live = {
  'Crude Oil': [['TVC:UKOIL', 'Brent, US dollars per barrel'], ['TVC:USOIL', 'WTI, US dollars per barrel']],
  'Petroleum Products': [['CAPITALCOM:GASOLINE', 'gasoline, US dollars per gallon'], ['CAPITALCOM:HEATINGOIL', 'heating oil (diesel benchmark), US dollars per gallon']],
  'LNG': [['CAPITALCOM:NATURALGAS', 'US natural gas, US dollars per MMBtu']],
  'Copper': [['CAPITALCOM:COPPER', 'US dollars per pound']],
  'Aluminium': [['PEPPERSTONE:ALUMINIUM', 'US dollars per tonne']],
  'Gold': [['TVC:GOLD', 'US dollars per troy ounce']],
  'Other Minerals': [['CAPITALCOM:NICKEL', 'nickel, US dollars per tonne'], ['TVC:SILVER', 'silver, US dollars per troy ounce']],
  'Wheat': [['OANDA:WHEATUSD', 'US dollars per bushel']],
  'Corn / Maize': [['OANDA:CORNUSD', 'US dollars per bushel']],
  'Grains': [['OANDA:SOYBNUSD', 'soybeans, US dollars per bushel']],
  'Sugar': [['OANDA:SUGARUSD', 'raw sugar, US dollars per pound']],
  'Vegetable Oils': [['CAPITALCOM:SOYBEANOIL', 'soybean oil, US cents per pound']],
};
