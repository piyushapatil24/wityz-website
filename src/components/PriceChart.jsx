import { useState } from 'react';
import { money, monthName } from '../prices.js';

// 3-5 saaf numbers wali lines (jaise 80, 100, 120)
function ticks(lo, hi) {
  const raw = (hi - lo) / 3 || hi / 3;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((n) => n * pow).find((s) => s >= raw);
  const from = Math.floor(lo / step);
  const to = Math.ceil(hi / step);
  return Array.from({ length: to - from + 1 }, (_, i) => (from + i) * step);
}

// Points ke beech mulayam line; asli numbers se upar-neeche nahi jaati
function smooth(p) {
  const s = p.slice(1).map((b, i) => (b[1] - p[i][1]) / (b[0] - p[i][0]));
  const m = p.map((_, i) => {
    if (!i || i === p.length - 1) return s[i ? i - 1 : 0];
    return s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i]);
  });
  return p.slice(1).reduce((d, b, i) => {
    const [ax, ay] = p[i];
    const t = (b[0] - ax) / 3;
    return `${d}C${ax + t} ${ay + m[i] * t} ${b[0] - t} ${b[1] - m[i + 1] * t} ${b[0]} ${b[1]}`;
  }, `M${p[0]}`);
}

export default function PriceChart({ item }) {
  const [at, setAt] = useState(null);
  const h = item.history;
  const vals = h.map((p) => p[1]);
  const lines = ticks(Math.min(...vals), Math.max(...vals));
  const [lo, hi] = [lines[0], lines.at(-1)];
  const x = (i) => (i / (h.length - 1)) * 100;
  const y = (v) => 100 - ((v - lo) / (hi - lo)) * 100;
  const path = smooth(h.map((p, i) => [x(i), y(p[1])]));
  const i = at ?? h.length - 1;
  const mid = Math.floor((h.length - 1) / 2);

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const n = Math.round(((e.clientX - r.left) / r.width) * (h.length - 1));
    setAt(Math.min(h.length - 1, Math.max(0, n)));
  };
  const keys = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setAt(Math.min(h.length - 1, Math.max(0, i + step)));
  };

  return (
    <div className="pchart">
      <div
        className="pchart-plot" tabIndex={0} role="img"
        aria-label={`${item.name}, monthly average price. ` + h.map(([m, v]) => `${monthName(m)} ${money(v)}`).join(', ')}
        onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onKeyDown={keys}
      >
        {lines.map((t) => (
          <span className="pchart-line" key={t} style={{ top: y(t) + '%' }}>
            <i>{hi >= 100 ? Math.round(t).toLocaleString('en-US') : +t.toFixed(1)}</i>
          </span>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <linearGradient id="pfill" x2="0" y2="1"><stop stopColor="#e3c57e" stopOpacity="0.38" /><stop offset="1" stopColor="#e3c57e" stopOpacity="0" /></linearGradient>
          <path d={`${path}L100 100L0 100Z`} fill="url(#pfill)" />
          <path className="pchart-glow" d={path} vectorEffect="non-scaling-stroke" />
          <path d={path} fill="none" stroke="#e3c57e" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {at !== null && <span className="pchart-hair" style={{ left: x(i) + '%' }} />}
        <span className={at === null ? 'pchart-dot live' : 'pchart-dot'} style={{ left: x(i) + '%', top: y(h[i][1]) + '%' }} />
        {at !== null && (
          <span className="pchart-tip" style={{ left: x(i) + '%', transform: `translateX(-${x(i)}%)` }}>
            <b>{money(h[i][1])}</b> {monthName(h[i][0])}
          </span>
        )}
      </div>
      <div className="pchart-x">
        {[0, mid, h.length - 1].map((n) => <span key={n}>{monthName(h[n][0])}</span>)}
      </div>
    </div>
  );
}
