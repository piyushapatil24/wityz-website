import { useEffect, useRef } from 'react';

// Photo ke upar hamesha chalte particles. Har commodity ka apna andaaz:
// spark = chingari, grain = girte daane, bubble = uthte bulbule, wave = samundar ki lehrein, star = taare
const KIND = { energy: 'spark', coal: 'spark', metals: 'spark', fertilizers: 'grain', construction: 'grain', agriculture: 'grain', petrochemicals: 'bubble', bulk: 'wave' };
const COLORS = {
  coal: ['#ff9d3c', '#ffcf6b'], fertilizers: ['#ffffff', '#e9f0dc'], construction: ['#e9e2d2', '#cfc6b2'], petrochemicals: ['#9fd0ff', '#f0cd72'],
};

export default function Live({ of = 'star', amount = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const pen = canvas.getContext('2d');
    const kind = KIND[of] ?? 'star';
    const colors = COLORS[of] ?? ['#ffe2a0', '#f0cd72'];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1;
    let W = 0, H = 0, dpr = 1, bits = [], frame = 0, near = false, last = 0, time = 0;

    const make = (fresh) => ({
      x: Math.random() * W, y: fresh ? Math.random() * H : kind === 'grain' ? -12 : H + 12,
      z: 0.45 + Math.random(), spin: Math.random() * 6.28, color: colors[Math.random() < 0.5 ? 0 : 1],
    });
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      bits = Array.from({ length: Math.min(90, Math.round((W * H) / 9000) + 14) * amount }, () => make(true));
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000) * calm;
      last = now;
      time += dt;
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      pen.clearRect(0, 0, W, H);
      if (kind === 'wave') {
        for (let n = 0; n < 5; n++) {
          pen.beginPath();
          for (let x = 0; x <= W; x += 12) pen.lineTo(x, H - 14 - n * 17 + Math.sin(x / (90 + n * 26) + time * (1.5 - n * 0.17)) * (7 + n * 1.6));
          pen.strokeStyle = `rgba(${n % 2 ? '159,208,255' : '240,205,114'},${0.6 - n * 0.09})`;
          pen.lineWidth = 2;
          pen.stroke();
        }
      }
      bits.forEach((b, i) => {
        const blink = 0.55 + 0.45 * Math.sin(time * 3 * b.z + b.spin);
        const sway = Math.sin(time * 1.3 * b.z + b.spin);
        pen.fillStyle = pen.strokeStyle = b.color;
        pen.beginPath();
        if (kind === 'grain') {
          b.y += 62 * b.z * dt;
          b.x += sway * 14 * dt;
          pen.globalAlpha = 0.85;
          pen.ellipse(b.x, b.y, 2.1 * b.z, 4.4 * b.z, b.spin + time * b.z * 1.6, 0, 7);
          pen.fill();
        } else if (kind === 'bubble') {
          b.y -= 36 * b.z * dt;
          b.x += sway * 12 * dt;
          pen.globalAlpha = 0.7;
          pen.lineWidth = 1.4;
          pen.arc(b.x, b.y, 3 + 5 * b.z, 0, 7);
          pen.stroke();
        } else {
          const speed = kind === 'spark' ? 58 : 9;
          b.y -= speed * b.z * dt;
          b.x += (sway * (kind === 'spark' ? 24 : 5) + (kind === 'wave' ? 14 : 0)) * dt;
          const r = (kind === 'spark' ? 1.7 : 1.1) * b.z;
          pen.globalAlpha = blink * 0.22;
          pen.arc(b.x, b.y, r * 3.6, 0, 7);
          pen.fill();
          pen.globalAlpha = blink;
          pen.beginPath();
          pen.arc(b.x, b.y, r, 0, 7);
          pen.fill();
        }
        if (b.y < -14 || b.y > H + 14 || b.x > W + 14) bits[i] = make(false);
      });
      pen.globalAlpha = 1;
      frame = requestAnimationFrame(tick);
    };
    const go = () => {
      const run = near && !document.hidden;
      if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
      if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
    };

    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; go(); });
    ro.observe(canvas);
    io.observe(canvas);
    document.addEventListener('visibilitychange', go);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', go); };
  }, [of, amount]);

  return <canvas className="particles" ref={ref} aria-hidden="true" />;
}
