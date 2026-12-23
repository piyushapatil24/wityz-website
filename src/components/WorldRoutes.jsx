import { useEffect, useRef } from 'react';
import { WORLD_DOTS } from '../worldDots.js';

// Map ka area (longitude / latitude)
const LON_MIN = -170, LON_MAX = 180, LAT_TOP = 75, LAT_BOTTOM = -58;
const RATIO = 2.6; // width : height

// Trade hubs [longitude, latitude]
const HUBS = {
  dubai: [55.27, 25.2],
  rotterdam: [4.48, 51.92],
  mumbai: [72.88, 19.07],
  singapore: [103.82, 1.35],
  shanghai: [121.47, 31.23],
  lagos: [3.38, 6.52],
  mombasa: [39.67, -4.04],
  santos: [-46.33, -23.96],
  houston: [-95.37, 29.76],
};

// Kaunsa hub kis se connect hoga
const ROUTES = [
  ['dubai', 'rotterdam'], ['dubai', 'shanghai'], ['dubai', 'singapore'],
  ['dubai', 'mumbai'], ['dubai', 'lagos'], ['dubai', 'mombasa'],
  ['rotterdam', 'houston'], ['lagos', 'santos'],
];

// Land ke dots ek seedhi grid mein banao
const GRID = 1.5;
const LAND = [];
for (const [lat, step, runs] of WORLD_DOTS) {
  if (lat > LAT_TOP || lat < LAT_BOTTOM) continue;
  for (let lon = LON_MIN; lon < LON_MAX; lon += GRID) {
    const i = Math.floor((lon + 180) / step);
    for (let k = 0; k < runs.length; k += 2) {
      if (i >= runs[k] && i < runs[k] + runs[k + 1]) { LAND.push([lon, lat]); break; }
    }
  }
}

export default function WorldRoutes() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current, cv = canvasRef.current, ctx = cv.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, raf = 0, visible = true;
    const start = performance.now();
    const mapLayer = document.createElement('canvas');

    const xy = ([lon, lat]) => [((lon - LON_MIN) / (LON_MAX - LON_MIN)) * W, ((LAT_TOP - lat) / (LAT_TOP - LAT_BOTTOM)) * H];

    // Dots ek baar alag canvas par draw karo (fast)
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = box.clientWidth * dpr; H = W / RATIO;
      cv.width = mapLayer.width = W; cv.height = mapLayer.height = H;
      const m = mapLayer.getContext('2d');
      const r = Math.max(0.8, W / 640);
      m.fillStyle = 'rgba(255,255,255,0.75)';
      for (const p of LAND) {
        const [x, y] = xy(p);
        m.beginPath(); m.arc(x, y, r, 0, 7); m.fill();
      }
    };
    const ro = new ResizeObserver(resize); ro.observe(box); resize();
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(box);

    const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
    // Curve ka ek point (quadratic bezier)
    const at = (a, c, b, t) => [
      (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
      (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
    ];

    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden || !W) return;
      const T = (now - start) / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = reduce ? 1 : ease(T / 1.2);
      ctx.drawImage(mapLayer, 0, 0);

      ROUTES.forEach(([from, to], i) => {
        const a = xy(HUBS[from]), b = xy(HUBS[to]);
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - d * 0.35];
        const prog = reduce ? 1 : ease((T - 0.8 - i * 0.35) / 1.4);
        if (prog <= 0) return;

        // Gold line
        ctx.strokeStyle = 'rgba(227,197,126,0.9)';
        ctx.lineWidth = 1.3 * dpr;
        ctx.shadowColor = 'rgba(227,197,126,0.9)';
        ctx.shadowBlur = 6 * dpr;
        ctx.beginPath();
        for (let s = 0; s <= 40; s++) {
          const p = at(a, c, b, (s / 40) * prog);
          s ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.stroke();

        // Line par chalti roshni
        if (!reduce) {
          const t = prog < 1 ? prog : ((T * 0.3 + i * 0.27) % 1);
          const p = at(a, c, b, t);
          ctx.fillStyle = '#fff';
          ctx.shadowBlur = 12 * dpr;
          ctx.beginPath(); ctx.arc(p[0], p[1], 2 * dpr, 0, 7); ctx.fill();
        }
      });

      // Hubs (glowing gold points)
      ctx.shadowColor = 'rgba(243,217,143,1)';
      for (const k in HUBS) {
        const [x, y] = xy(HUBS[k]);
        const main = k === 'dubai';
        const pulse = reduce ? 0 : (T * 0.6 + x / W) % 1;
        ctx.shadowBlur = 0;
        ctx.strokeStyle = `rgba(243,217,143,${0.7 * (1 - pulse)})`;
        ctx.lineWidth = dpr;
        ctx.beginPath(); ctx.arc(x, y, (main ? 4 : 3) * dpr + pulse * 12 * dpr, 0, 7); ctx.stroke();
        ctx.shadowBlur = 14 * dpr;
        ctx.fillStyle = main ? '#fff6dc' : '#f3d98f';
        ctx.beginPath(); ctx.arc(x, y, (main ? 4 : 3) * dpr, 0, 7); ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(draw);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return (
    <div className="hero-map" ref={boxRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
