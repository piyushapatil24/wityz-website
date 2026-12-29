// Ghoomti hui 3D Earth (WebGL). Earth.jsx isse chalata hai.
// Zameen ka naksha: public/images/globe.webp (safed = zameen, kaala = samundar)

// Bade shehar: longitude latitude size
const CITIES = `55.3 25.2 10,51.5 25.3 5,48 29.4 5,46.7 24.7 7,39.2 21.5 5,58.4 23.6 4,44.4 33.3 6,51.4 35.7 7,59.6 36.3 3,35.5 33.9 4,31.2 30 9,32.5 15.6 4,38.7 9 4,36.8 -1.3 5,39.3 -6.8 4,3.4 6.5 7,7.5 9 4,-.2 5.6 4,-17.4 14.7 4,-7.6 33.6 5,3 36.7 5,10.2 36.8 4,13.2 32.9 4,15.3 -4.3 5,13.2 -8.8 4,28 -26.2 7,18.4 -33.9 5,31 -29.9 4,28.3 -15.4 3,47.5 -18.9 3,28.9 41 9,32.9 39.9 5,27.1 38.4 4,23.7 38 5,26.1 44.4 5,23.3 42.7 4,20.5 44.8 4,19 47.5 4,16.4 48.2 5,14.4 50.1 4,21 52.2 5,18.6 54.4 3,13.4 52.5 6,10 53.5 5,11.6 48.1 5,8.7 50.1 5,7 51.4 8,4.9 52.4 7,4.4 50.8 6,2.3 48.9 9,4.8 45.7 4,5.4 43.3 4,-.1 51.5 9,-2.2 53.5 6,-3.2 55.9 3,-6.3 53.3 3,-3.7 40.4 6,2.2 41.4 5,-9.1 38.7 4,9.2 45.5 7,12.5 41.9 5,14.3 40.9 4,12.6 55.7 4,18.1 59.3 4,10.7 59.9 3,24.9 60.2 4,24.1 56.9 3,27.6 53.9 4,30.5 50.4 6,30.7 46.5 3,37.6 55.8 10,30.3 59.9 6,49.1 55.8 4,60.6 56.8 4,73.4 55 3,82.9 55 4,49.9 40.4 4,69.2 41.3 5,71.4 51.2 2,76.9 43.2 4,69.2 34.5 3,67 24.9 7,74.3 31.5 7,73 33.6 5,77.2 28.6 10,75.8 26.9 5,72.6 23 6,72.9 19.1 9,73.9 18.5 6,79.1 21.1 4,80.9 26.8 5,85.1 25.6 4,88.4 22.6 8,78.5 17.4 7,77.6 13 7,80.3 13.1 7,76.3 10 5,83.3 17.7 3,79.9 6.9 4,90.4 23.8 7,85.3 27.7 3,96.2 16.8 4,100.5 13.8 7,106.7 10.8 6,105.8 21 5,101.7 3.1 5,103.8 1.35 6,106.8 -6.2 8,112.7 -7.3 5,121 14.6 7,104 30.6 6,106.5 29.6 6,113.3 23.1 9,114.2 22.3 7,116.4 39.9 8,121.5 31.2 9,120.4 36.1 5,114.3 30.6 6,108.9 34.3 5,123.4 41.8 5,126.6 45.8 4,87.6 43.8 3,127 37.6 9,129 35.2 5,139.7 35.7 10,135.5 34.7 8,136.9 35.2 5,130.4 33.6 5,141.4 43.1 4,121.5 25 6,151.2 -33.9 7,145 -37.8 7,153 -27.5 5,115.9 -32 4,174.8 -36.8 4,-74 40.7 10,-71 42.4 6,-75.2 40 6,-77 38.9 6,-84.4 33.7 7,-80.2 25.8 6,-81.7 28.4 4,-82.9 40 5,-83 42.3 6,-87.6 41.9 9,-90.2 38.6 5,-93.3 45 5,-94.6 39 4,-90 30 4,-95.4 29.8 8,-96.8 32.8 8,-97.7 30.3 4,-105 39.7 5,-112 33.4 5,-111.9 40.7 4,-115.1 36.2 4,-118.2 34 10,-122.4 37.8 7,-122.3 47.6 5,-123.1 49.3 4,-114 51 4,-79.4 43.7 6,-73.6 45.5 5,-99.1 19.4 9,-103.3 20.7 5,-100.3 25.7 5,-90.5 14.6 4,-79.5 9 4,-74.1 4.7 6,-66.9 10.5 5,-77 -12 6,-78.5 -.2 4,-70.7 -33.4 6,-58.4 -34.6 8,-46.6 -23.5 9,-43.2 -22.9 7,-38.5 -13 4,-34.9 -8 4,-51.2 -30 4,-47.9 -15.8 4,-69.9 18.5 4`
  .split(',').map((s) => s.trim().split(' ').map(Number));

// Trade ki lines: kahan se kahan
const DXB = [55.3, 25.2];
const ROUTES = [
  [DXB, [4.5, 51.9]], [DXB, [121.5, 31.2]], [DXB, [103.8, 1.4]], [DXB, [72.9, 19.1]], [DXB, [3.4, 6.5]], [DXB, [31, -29.9]], [DXB, [28.9, 41]],
  [DXB, [-74, 40.7]], [DXB, [-46.6, -23.5]], [[-95.4, 29.8], [4.5, 51.9]], [[-95.4, 29.8], [-46.6, -23.5]], [[-118.2, 34], [139.7, 35.7]],
  [[139.7, 35.7], [103.8, 1.4]], [[151.2, -33.9], [121.5, 31.2]], [[121.5, 31.2], [-122.4, 37.8]], [[-74, 40.7], [-0.1, 51.5]],
];

const RAD = Math.PI / 180;
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

// Har roshni: x y z size | chamak phase kism (0 shehar, 1 line, 2 chalta cargo)
function lights(image) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const bell = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.283 * rnd());
  const map = document.createElement('canvas');
  [map.width, map.height] = [1024, 512];
  const pen = map.getContext('2d', { willReadFrequently: true });
  pen.drawImage(image, 0, 0, 1024, 512);
  const px = pen.getImageData(0, 0, 1024, 512).data;
  const onLand = (lon, lat) => px[(Math.floor((90 - lat) / 180 * 512) * 1024 + (Math.floor((lon + 180) / 360 * 1024) & 1023)) * 4] > 110;

  const out = [];
  const city = (lon, lat, size, glow) => { if (onLand(lon, lat)) out.push(...vec(lon, lat), size, glow, rnd(), 0); };
  for (const [lon, lat, z] of CITIES) {
    const k = 1 / Math.cos(lat * RAD);
    out.push(...vec(lon, lat), 5 + z * 0.9, 0.34, rnd(), 0); // shehar ki halki chamak
    for (let i = 0; i < z * z * 0.9 + 14; i++) { const d = 0.16 + z * 0.045; city(lon + bell() * d * k, lat + bell() * d, 1.1 + rnd() * 1.3, 0.4 + rnd() * 0.6); }
    for (let i = 0; i < z * 10; i++) { const d = 1 + z * 0.16; city(lon + bell() * d * k, lat + bell() * d, 0.9 + rnd() * 0.9, 0.2 + rnd() * 0.5); }
  }
  // Paas ke shehar jodti sadkein
  CITIES.forEach(([a, b], i) => CITIES.slice(i + 1).forEach(([c, d]) => {
    const far = Math.hypot((a - c) * Math.cos(b * RAD), b - d);
    if (far > 9) return;
    for (let n = 0; n < far * 9; n++) { const f = rnd(); city(a + (c - a) * f + bell() * 0.06, b + (d - b) * f + bell() * 0.06, 0.9 + rnd() * 0.6, 0.2 + rnd() * 0.35); }
  }));
  // Trade routes: zameen se thode upar
  ROUTES.forEach(([from, to], r) => {
    const a = vec(...from), b = vec(...to);
    const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
    const n = Math.round(w * 150);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const [p, q] = [Math.sin((1 - t) * w) / Math.sin(w), Math.sin(t * w) / Math.sin(w)];
      const up = 1 + Math.sin(t * Math.PI) * w * 0.07;
      const at = [0, 1, 2].map((j) => (a[j] * p + b[j] * q) * up);
      out.push(...at, 1.5, 0.3, 0, 1);
      out.push(...at, 3.4, 1, t + r * 0.37, 2);
    }
  });
  return new Float32Array(out);
}

let loading;
const load = () => (loading ??= new Promise((ok, no) => {
  const image = new Image();
  image.onload = () => ok({ image, data: lights(image) });
  image.onerror = () => { loading = null; no(new Error('globe.webp nahi mili')); };
  image.src = import.meta.env.BASE_URL + 'images/globe.webp';
}));

const FADE = 'uniform vec2 S; uniform float full; float fade(){ vec2 q=gl_FragCoord.xy/S; return full>.5 ? 1. : smoothstep(0.,.5,q.y)*smoothstep(0.,.1,q.x)*smoothstep(1.,.9,q.x)*.35*smoothstep(1.,.9,q.y) + smoothstep(0.,.42,q.y)*.65*smoothstep(1.,.9,q.y); }';
const BALL = `precision highp float; uniform vec2 C, V; uniform float R; uniform sampler2D M; ${FADE}
void main(){
  vec2 p=(gl_FragCoord.xy-C)/R; float r=length(p), px=1.5/R; vec3 col=vec3(0.); float a=0.;
  float g=full>.5?1.5:2.6;
  if(r<1.+px){
    float z=sqrt(max(0.,1.-r*r)), c=cos(V.y), s=sin(V.y);
    vec3 n=vec3(p.x, p.y*c+z*s, z*c-p.y*s);
    vec2 uv=vec2(fract((atan(n.x,n.z)+V.x)/6.2831853+.5), .5-asin(clamp(n.y,-1.,1.))/3.1415927);
    float v=texture2D(M,uv).r, w=.13+.12/(z*4.+.25), land=smoothstep(.5-w,.5+w,v), f=pow(1.-z,1.7);
    col=mix(mix(vec3(.012,.05,.11),vec3(.03,.14,.32),f), mix(vec3(.05,.145,.29),vec3(.12,.31,.56),f), land);
    col+=vec3(.36,.58,.88)*smoothstep(.34,.0,abs(v-.5))*.3;
    col+=vec3(.25,.55,1.)*pow(r,60.)*.42+vec3(.75,.88,1.)*pow(r,420.)*.6;
    a=smoothstep(1.+px,1.-px,r); col*=a;
  }
  float o=max(0.,r-1.), h=(1.-a)*(exp(-o*42./g*2.6)*.5+exp(-o*13./g*2.6)*.16);
  col+=vec3(.24,.55,1.)*h; a=max(a,h*.7);
  vec2 d=p-vec2(sin(.36),cos(.36)); float ca=cos(.36),sa=sin(.36); d=vec2(d.x*ca-d.y*sa,(d.x*sa+d.y*ca)*3.2);
  col+=vec3(1.,.78,.42)*(exp(-dot(d,d)*160.)*.3+exp(-dot(d,d)*2200.)*.7);
  gl_FragColor=vec4(col,a)*fade();
}`;
const DOT_V = `attribute vec4 A; attribute vec3 B; uniform vec2 C, S, V; uniform float R, T, D; varying float g;
void main(){
  float c=cos(V.x), s=sin(V.x), k=cos(V.y), t=sin(V.y);
  vec3 q=vec3(A.x*c-A.z*s, A.y, A.z*c+A.x*s);
  vec3 n=vec3(q.x, q.y*k-q.z*t, q.z*k+q.y*t);
  float seen=n.z>0. ? clamp(n.z*4.+.3,0.,1.) : (length(n.xy)>1. ? .3 : 0.);
  float beat=B.z<.5 ? .72+.28*sin(T*2.2+B.y*40.) : B.z<1.5 ? 1. : pow(1.-fract(T*.16-B.y),22.);
  g=B.x*beat*seen;
  gl_Position=vec4((C+n.xy*R)/S*2.-1., 0., 1.);
  gl_PointSize=g<.01 ? 0. : A.w*D*(B.z>1.5 ? .5+beat : 1.);
}`;
const DOT_F = `precision highp float; varying float g; ${FADE}
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=g*pow(max(0.,1.-d),.9)*fade(); gl_FragColor=vec4(vec3(1.,.74,.34)*a*1.35,min(1.,a*1.1)); }`;

function program(gl, v, f) {
  const p = gl.createProgram();
  for (const [kind, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
    const sh = gl.createShader(kind);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(p, sh);
  }
  gl.bindAttribLocation(p, 0, 'A');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'shader');
  const u = {};
  for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); }
  return { p, u };
}

const TURN = 70; // itne second mein ek poora chakkar

// box ke andar canvas lagata hai aur ghumata rehta hai. full = poora gola, warna sirf upar ka hissa.
// Wapas milta hai: band karne ka function. fail() tab chalta hai jab phone/laptop 3D na chala paye.
export function spin(box, { full = false, fail }) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { fail(); return () => {}; }
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1;
  let frame = 0, near = false, off = false, last = 0, time = 0, draw;

  const tick = (now) => {
    time += Math.min(0.1, (now - last) / 1000) * calm;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const go = () => {
    const run = near && draw && !document.hidden;
    if (run && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    if (!run && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2, 2000 / (box.clientWidth || 1));
    canvas.width = Math.round(box.clientWidth * dpr);
    canvas.height = Math.round(box.clientHeight * dpr);
    if (draw) draw();
  };
  const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) start(); go(); }, { rootMargin: '200px' });
  const ro = new ResizeObserver(size);
  document.addEventListener('visibilitychange', go);
  canvas.addEventListener('webglcontextlost', () => { if (!off) { stop(); fail(); } });

  let begun = false;
  function start() {
    if (begun) return;
    begun = true;
    load().then(({ image, data }) => {
      if (off) return;
      const ball = program(gl, 'attribute vec2 A; void main(){ gl_Position=vec4(A,0.,1.); }', BALL);
      const dots = program(gl, DOT_V, DOT_F);
      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const stars = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, stars);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, image);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const b = gl.getAttribLocation(dots.p, 'B');

      draw = () => {
        const [W, H] = [canvas.width, canvas.height];
        const dpr = W / (box.clientWidth || 1);
        const R = full ? Math.min(W, H) * 0.44 : Math.max(W * 0.95, 560 * dpr);
        const C = full ? [W / 2, H / 2] : [W / 2, H * 0.84 - R];
        const view = [(48 - (time / TURN) * 360) * RAD, (full ? 18 : -34) * RAD];
        gl.viewport(0, 0, W, H);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        for (const { p, u } of [ball, dots]) {
          gl.useProgram(p);
          gl.uniform2f(u.S, W, H); gl.uniform2f(u.C, ...C); gl.uniform2f(u.V, ...view);
          gl.uniform1f(u.R, R); gl.uniform1f(u.full, full ? 1 : 0);
          if (u.T) { gl.uniform1f(u.T, time); gl.uniform1f(u.D, dpr * (full ? 0.75 : 1.15)); }
          if (p === ball.p) {
            gl.bindBuffer(gl.ARRAY_BUFFER, quad);
            gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(b);
            gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          } else {
            gl.bindBuffer(gl.ARRAY_BUFFER, stars);
            gl.enableVertexAttribArray(b);
            gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0);
            gl.vertexAttribPointer(b, 3, gl.FLOAT, false, 28, 16);
            gl.drawArrays(gl.POINTS, 0, data.length / 7);
          }
        }
      };
      box.append(canvas);
      size();
      go();
    }).catch(() => { if (!off) { stop(); fail(); } });
  }
  function stop() {
    off = true;
    cancelAnimationFrame(frame);
    io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', go);
    canvas.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  io.observe(box);
  ro.observe(box);
  return stop;
}
