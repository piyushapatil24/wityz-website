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

export const quoteLink = (product) => '/contact?commodity=' + encodeURIComponent(product);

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
