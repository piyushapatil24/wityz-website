import { useEffect, useState } from 'react';

// News ki categories (photos: public/images/news)
export const newsCats = {
  energy: 'Energy',
  coal: 'Coal',
  metals: 'Metals & Minerals',
  fertilizers: 'Fertilizers',
  agriculture: 'Agriculture',
  construction: 'Construction',
  shipping: 'Shipping & Trade',
};

export const newsImg = (cat) => `url('${import.meta.env.BASE_URL}images/news/${cat}.jpg')`;

// "3 hours ago" jaisa time
export function timeAgo(date) {
  const min = Math.max(0, Math.round((Date.now() - new Date(date)) / 60000));
  if (min < 60) return min <= 1 ? 'Just now' : `${min} min ago`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} hour${h > 1 ? 's' : ''} ago`;
  const d = Math.round(h / 24);
  if (d < 7) return `${d} day${d > 1 ? 's' : ''} ago`;
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// Topics baari-baari se: pehle har category ki sabse nayi news, phir har ek ki doosri...
export function pickMixed(items, n) {
  const groups = Object.values(items.reduce((g, i) => { (g[i.cat] ??= []).push(i); return g; }, {}));
  const most = Math.max(0, ...groups.map((g) => g.length));
  return Array.from({ length: most }, (_, r) => groups.map((g) => g[r]).filter(Boolean)).flat().slice(0, n);
}

// news.json padhta hai. status: loading / ready / error
export function useNews() {
  const [state, setState] = useState({ status: 'loading', items: [], updated: null });
  useEffect(() => {
    let on = true;
    fetch(import.meta.env.BASE_URL + 'news.json', { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((d) => on && setState({ status: 'ready', items: d.items, updated: d.updated }))
      .catch(() => on && setState({ status: 'error', items: [], updated: null }));
    return () => { on = false; };
  }, []);
  return state;
}
