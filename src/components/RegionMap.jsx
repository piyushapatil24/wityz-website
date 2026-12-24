import { useState } from 'react';
import { regions, network } from '../content.js';
import { shapes } from '../worldMap.js';
import { MAP_H, MAP_W, project } from '../mapProject.js';

const DUBAI = project(55.3, 25.2);

// Region ka naam map par kahan likhna hai [longitude, latitude]
const places = {
  Americas: { label: [-99, 44] },
  Europe: { label: [22, 53] },
  Africa: { label: [18, 14] },
  Asia: { label: [101, 41] },
  'Middle East': { label: [73, 0] },
};

// Dubai se nikalne wali gold lines [region, longitude, latitude]
const routes = [
  ['Americas', -95, 31], ['Americas', -48, -19], ['Europe', 5, 50], ['Africa', 25, -25], ['Asia', 119, 31], ['Oceania', 134, -24],
].map(([region, lon, lat]) => ({ region, end: project(lon, lat), d: route(project(lon, lat)) }));

// Global Network page ki list se countries lo
const groups = { Asia: ['South Asia', 'East & Southeast Asia'], 'Middle East': ['Middle East & GCC'] };
const countries = (r) => network.regions
  .filter((n) => (groups[r] ?? [r]).includes(n.name))
  .flatMap((n) => n.countries).join(', ');

const pos = ([x, y]) => ({ left: (x / MAP_W) * 100 + '%', top: (y / MAP_H) * 100 + '%' });

function route([x, y]) {
  const lift = Math.hypot(x - DUBAI[0], y - DUBAI[1]) * 0.3;
  return `M${DUBAI}Q${(x + DUBAI[0]) / 2} ${(y + DUBAI[1]) / 2 - lift} ${x} ${y}`;
}

export default function RegionMap() {
  const [picked, setPicked] = useState(null);
  const [hover, setHover] = useState(null);
  const active = hover ?? picked;
  const toggle = (r) => setPicked(picked === r ? null : r);
  const mouse = (r) => ({
    onPointerEnter: (e) => e.pointerType === 'mouse' && setHover(r),
    onPointerLeave: () => setHover(null),
    onClick: () => toggle(r),
  });
  const tone = (r) => (active === r ? ' on' : active ? ' off' : '');

  return (
    <div className="rmap">
      <div className="rmap-map">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label={'World map showing the regions WITYZ serves: ' + regions.join(', ')}>
          <defs>
            <linearGradient id="rmapGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={MAP_H}>
              <stop offset="0" stopColor="#ecd394" />
              <stop offset="1" stopColor="#b98d35" />
            </linearGradient>
          </defs>
          <path className={'rmap-land' + (active ? ' off' : '')} d={shapes.Oceania} />
          {regions.map((r) => <path key={r} className={'rmap-land pick' + tone(r)} d={shapes[r]} {...mouse(r)} />)}
          <g pointerEvents="none">
            {routes.map(({ region, end, d }, i) => (
              <g key={d} className={'rmap-route' + tone(region)}>
                <path className="edge" d={d} />
                <path className="line" d={d} />
                {/* Line par chalti hui chamak */}
                <path className="shine glow" d={d} pathLength="100" style={{ animationDelay: i * -0.55 + 's' }} />
                <path className="shine" d={d} pathLength="100" style={{ animationDelay: i * -0.55 + 's' }} />
                <circle className="halo" cx={end[0]} cy={end[1]} r="11" />
                <circle className="end" cx={end[0]} cy={end[1]} r="5" />
              </g>
            ))}
          </g>
          <path className="rmap-lead" d={`M${DUBAI}L${project(...places['Middle East'].label)}`} />
        </svg>
        <span className="rmap-hq" style={pos(DUBAI)} />
        {regions.filter((r) => places[r]).map((r) => (
          <span key={r} className={'rmap-label' + tone(r)} style={pos(project(...places[r].label))} aria-hidden="true" {...mouse(r)}>{r}</span>
        ))}
      </div>
      <div className="rmap-tabs">
        {regions.map((r) => (
          <button key={r} aria-pressed={picked === r} className={active === r ? 'on' : ''} {...mouse(r)}>{r}</button>
        ))}
      </div>
      <p className="rmap-info" aria-live="polite">
        {active ? <><b>{active}:</b> {countries(active)}</> : <><b>Headquarters:</b> {network.hub.city}</>}
      </p>
    </div>
  );
}
