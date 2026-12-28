import { useEffect, useState } from 'react';
import { regions, network, img } from '../content.js';

// Longitude/latitude ko map photo (public/images/world.webp) ke x/y mein badalta hai
const MAP_W = 1232;
const MAP_H = 633;
const S = 1200 / 360;
const miller = (lat) => 1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * lat * (Math.PI / 180))) * (180 / Math.PI);
const project = (lon, lat) => [16 + (lon + 170) * S, 14 + (miller(84.2) - miller(lat)) * S];

// Dubai se kahan-kahan line jaaye: [region, longitude, latitude]
const ROUTES = [
  ['Europe', 4.5, 51.9], ['Asia', 121.5, 31.2], ['Asia', 103.8, 1.4], ['Asia', 72.9, 19],
  ['Africa', 3.4, 6.5], ['Africa', 28, -26.2], ['Americas', -46.3, -23.9], ['Americas', -95.4, 29.8],
];
const HUB = project(55.3, 25.2);
const HOT = { 'Middle East': 'world-me', Asia: 'world-asia', Africa: 'world-africa', Europe: 'world-europe', Americas: 'world-americas' };
// content.js ke network.regions inme aate hain
const GROUPS = { Asia: ['South Asia', 'East & Southeast Asia'], 'Middle East': ['Middle East & GCC'] };
const countries = (r) => network.regions.filter((n) => (GROUPS[r] ?? [r]).includes(n.name)).flatMap((n) => n.countries);

const lines = ROUTES.map(([region, lon, lat]) => {
  const [x, y] = project(lon, lat);
  const up = Math.hypot(x - HUB[0], y - HUB[1]) * 0.28;
  return { region, x, y, d: `M${HUB}Q${(x + HUB[0]) / 2} ${(y + HUB[1]) / 2 - up} ${x} ${y}` };
});

const Pin = () => (
  <svg className="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z" /></svg>
);

// children = heading, text aur buttons (map ke left mein)
export default function WorldMap({ children }) {
  const [kept, setKept] = useState(null); // click kiya hua region
  const [over, setOver] = useState(null); // jis par mouse hai
  const [ready, setReady] = useState(false);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = over ?? kept;

  // Gold wali photos page khulne ke baad load hoti hain
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="wmap">
      <div className="wmap-text">{children}</div>
      <div className={pick ? 'wmap-map picked' : 'wmap-map'}>
        <img
          src={img('world')} srcSet={`${img('world-sm')} 1300w, ${img('world')} 2400w`} sizes="(max-width: 900px) 150vw, 56vw"
          width={MAP_W} height={MAP_H} fetchPriority="high" alt="World map showing trade routes from Dubai"
        />
        {ready && regions.map((r) => <img key={r} className={pick === r ? 'hot on' : 'hot'} src={img(HOT[r])} alt="" />)}
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
          {lines.map((l, i) => (
            <g key={l.d} className={pick === l.region ? 'route on' : 'route'}>
              <path className="glow" d={l.d} pathLength="1" style={{ '--i': i }} />
              <path d={l.d} pathLength="1" style={{ '--i': i }} />
              <circle className="halo" cx={l.x} cy={l.y} r="13" />
              <circle cx={l.x} cy={l.y} r="5" />
              {!calm && (
                <circle className="cargo" r="4.5" opacity="0">
                  <set attributeName="opacity" to="1" begin="0.1s" />
                  <animateMotion dur={`${6 + i * 0.7}s`} repeatCount="indefinite" path={l.d} />
                </circle>
              )}
            </g>
          ))}
          <path className="lead" d={`M${HUB}v120`} />
          <circle className="ring" cx={HUB[0]} cy={HUB[1]} r="26" />
          <circle className="ring late" cx={HUB[0]} cy={HUB[1]} r="26" />
          <circle className="hub" cx={HUB[0]} cy={HUB[1]} r="9" />
        </svg>
        <span className="wmap-hub" style={{ left: `${(HUB[0] / MAP_W) * 100}%`, top: `${((HUB[1] + 112) / MAP_H) * 100}%` }}><Pin />Dubai, UAE</span>
      </div>
      <div className="wmap-list" onPointerLeave={() => setOver(null)}>
        {regions.map((r) => (
          <button
            key={r}
            className={pick === r ? 'on' : ''}
            aria-pressed={kept === r}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOver(r)}
            onClick={() => { setKept(kept === r ? null : r); setOver(null); }}
          >
            <Pin />
            <b>{r}</b>
            <small>{countries(r).join(', ')}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
