// The lobby's banner, alive: the agent breathes, their hair and cloth move, their power burns, and a real map lies behind them in their colour.
// One WebGL canvas draws it all from one still picture per agent (idle.ts says what moves), so all thirty live without a video.
// The page's own pictures say where things stand (Stage.tsx): this only draws over them, and they stay when WebGL isn't there.
import { AIR, flare, LOOKS, net, placeOf, pose, type Look, type Net } from './idle';

/** How far the slanted edge leans: px across for one px down, as on the home page and in Mobile Legends. */
export const LEAN = 0.34;
/** k: px a portrait pixel takes, ax: the agent's middle, ay: the banner's visible top, edge: where the slant starts at the top. */
export interface Spot { w: number; h: number; k: number; ax: number; ay: number; edge: number }
const SWAP = 0.85, FIRST = 0.9;
const rgb = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255);

// ---------- how it is drawn ----------
const HEAD = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uT, uEdge, uCut, uSide, uFlare; uniform vec3 uPlace, uLight;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
// px across the slant: uEdge on the edge itself. A new agent sweeps in along it: uSide 1 draws behind the sweep, -1 what is still ahead of it.
float across(vec2 p) { return p.x + ${LEAN} * p.y; }
float swept(vec2 p) { return clamp(.5 + uSide * (uCut - across(p)), 0., 1.); }
`;
const FLAT = HEAD.replace('precision highp float;', 'precision highp float; in vec2 aP; out vec2 vP;') + `
void main() { vP = aP * uRes; gl_Position = vec4(aP.x * 2. - 1., 1. - aP.y * 2., 0, 1); }`;
const PLACE = HEAD + `
uniform sampler2D uMap; uniform vec3 uSpot; in vec2 vP; out vec4 o;
void main() {
  float q = across(vP) - uEdge, on = clamp(q + .5, 0., 1.) * swept(vP); if (on <= 0.) discard;
  float x0 = uEdge - ${LEAN} * uRes.y; vec2 box = vec2(uRes.x - x0, uRes.y), p = (vP - vec2(x0, 0)) / box - .5;
  float wide = box.x / box.y, z = 1.12 + .035 * sin(uT * .13); // the picture is 16 by 9 and fills the box; it drifts like a slow camera
  p = (wide > 1.7778 ? vec2(p.x, p.y * 1.7778 / wide) : vec2(p.x * wide / 1.7778, p.y)) / z + .5 + vec2(sin(uT * .083) * .022, cos(uT * .067) * .014);
  vec3 t = texture(uMap, p, .9).rgb; float l = pow(dot(t, vec3(.3, .59, .11)), 1.2), low = vP.y / uRes.y;
  vec3 c = mix(uPlace * .13 + vec3(.012, .014, .024), uPlace * .95, smoothstep(.02, .55, l)); c = mix(c, mix(uPlace, uLight, .45) * 1.15, smoothstep(.45, .95, l) * .7); c = mix(c, t * .62, .2);
  float fog = noise(vec2(vP.x * .0042 - uT * .05, vP.y * .0075 + uT * .012)) * .65 + noise(vec2(vP.x * .011 + uT * .035, vP.y * .017)) * .35;
  c = mix(c, uPlace * .8, smoothstep(.42, .95, fog) * (.12 + .5 * low));
  float r = length((vP - uSpot.xy) / vec2(1., 1.25)) / uSpot.z; // their own light on the place behind them
  c += mix(uPlace, uLight, .5) * exp(-r * r) * (.24 + .05 * sin(uT * 1.1) + .2 * uFlare);
  c *= 1. - .42 * smoothstep(.55, 1.25, length(vP / uRes - vec2(.62, .42)) * 1.3);
  c *= 1. - .5 * (1. - clamp(q - 30., 0., 1.)); // the darker band along the edge
  c += uLight * .9 * exp(-pow((across(vP) - uCut) / 26., 2.)) * step(0., uSide);
  o = vec4(c, 1) * on;
}`;
const BODY = HEAD.replace('precision highp float;', 'precision highp float; in vec2 aP, aU; out vec2 vP, vS; uniform vec3 uAt; uniform vec2 uTo;') + `
void main() { vS = aU; vP = (aP - uAt.xy) * uAt.z + uTo; gl_Position = vec4(vP.x / uRes.x * 2. - 1., 1. - vP.y / uRes.y * 2., 0, 1); }`;
const PAINT = HEAD + `
uniform sampler2D uArt; uniform vec4 uBox, uPow[6]; uniform float uBy[6]; in vec2 vP, vS; out vec4 o;
void main() {
  float glow = 0., run = 0.;
  for (int i = 0; i < 6; i++) { vec2 d = (vS - uPow[i].xy) / max(uPow[i].zw, 1.); float g = 1. - smoothstep(.55, 1.15, length(d)); glow = max(glow, g); run = max(run, g * uBy[i]); }
  vec2 s = vS;
  if (run > 0.) { // painted fire and smoke: the paint itself wavers, upwards
    vec2 a = vS * .013 + vec2(0, uT * .62), b = vS * .031 + vec2(uT * .2, uT * 1.15);
    s += run * (1. + .7 * uFlare) * (vec2(noise(a) + .5 * noise(b), noise(a + 17.) + .5 * noise(b + 9.)) - .75) * 2.1;
  }
  vec4 c = texture(uArt, (s - uBox.xy) / uBox.zw);
  float hi = max(c.r, max(c.g, c.b)), vivid = smoothstep(.12, .5, hi - min(c.r, min(c.g, c.b))) * smoothstep(.25, .8, hi);
  float wave = .5 + .5 * sin(uT * 2.1 + noise(vS * .008 + uT * .3) * 9.);
  c.rgb *= 1. + glow * vivid * (.1 + .3 * wave + .75 * uFlare);
  c.rgb = mix(c.rgb, c.rgb * (.55 + uPlace * .9), smoothstep(.45, 1., vP.y / uRes.y) * .55); // the ground's colour climbs up their legs
  o = c * swept(vP);
}`;
const BITS = HEAD.replace('precision highp float;', `precision highp float; in vec4 aS; out vec3 vB; out float vA; flat out float vK;
uniform vec4 uAir, uFrom; uniform vec3 uKind; uniform float uDpr, uHalf;`) + `
void main() { // uAir: speed x, y, size, life. uFrom: where the power is and how wide. uKind: form, share that comes from the power, unit
  float unit = uKind.z, life = uAir.w * (.6 + .8 * aS.w), at = uT / life + aS.x, k = fract(at), turn = floor(at); vec2 r = fract(aS.yz * vec2(7.13, 5.71) + turn * vec2(.379, .613));
  bool own = aS.z < uKind.y; float x0 = uEdge - ${LEAN} * uRes.y;
  vec2 p = own ? uFrom.xy + (r - .5) * uFrom.zw * 1.6 : vec2(mix(x0, uRes.x, r.x), mix(.12, 1.05, r.y) * uRes.y);
  float t = k * life; p += vec2(uAir.x, -uAir.y) * unit * t * (.6 + .8 * aS.y) * (1. + uFlare * .35);
  p.x += sin(t * 1.3 + aS.x * 40.) * 14. * unit;
  float big = uAir.z * unit * (.45 + .9 * aS.y * aS.y) * (uHalf > .5 ? 1.15 : .8);
  vA = sin(3.1416 * pow(k, .7)) * (own ? .95 : .62) * smoothstep(-70., 30., across(p) - uEdge) * (.65 + .35 * sin(uT * 5. + aS.x * 60.)) * swept(p) * (uHalf > .5 ? 1. : .6);
  vB = vec3(aS.w, aS.x * 6.28 + t * (aS.y - .5) * 2.4, aS.z); vK = uKind.x;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0, 1); gl_PointSize = big * uDpr * (vK < .5 ? 3. : 1.6);
}`;
const BIT = HEAD + `
in vec3 vB; in float vA; flat in float vK; out vec4 o;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.; float a; vec3 c = mix(uLight, vec3(1), .25 + .3 * vB.x);
  if (vK < .5) { float d = dot(p, p); a = exp(-d * 14.) + .28 * exp(-d * 3.5) * (1. - d); }
  else if (vK < 1.5) { float s = sin(vB.y), q = cos(vB.y); p = mat2(q, -s, s, q) * p; float d = abs(p.x) * (2.2 + 3. * vB.z) + abs(p.y) * 1.15; a = (1. - smoothstep(.82, .95, d)) * (p.x > 0. ? .95 : .55); }
  else if (vK < 2.5) { p = vec2(p.x + p.y * .1, p.y); a = exp(-p.y * p.y * 260.) * (1. - p.x * p.x); }
  else { float d = length(p); a = (1. - smoothstep(0., 1., d)) * (.35 + .65 * noise(p * 1.8 + vB.xy * 9. + uT * .12)) * .2; c = mix(uPlace, uLight, .35); }
  a = max(a, 0.) * vA; o = vec4(c * a, a * .35);
}`;

interface Cast { slug: string; look: Look; m: Net; box: ReturnType<typeof placeOf>; art: WebGLTexture; map: WebGLTexture; knots: WebGLBuffer; own: WebGLBuffer; tris: WebGLBuffer; pos: Float32Array }

/** Draws on `canvas` until stopped. Throws without WebGL 2; `lost` is called when the graphics card takes it away. */
export function openStage(canvas: HTMLCanvasElement, o: { art: (slug: string) => string; map: (slug: string) => string; still: boolean; lost: () => void }) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) throw new Error('no WebGL 2');
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [kind, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader'); }
    gl.linkProgram(p);
    const at = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n)!; }, a: (n: string) => gl.getAttribLocation(p, n) };
  };
  const place = program(FLAT, PLACE), body = program(BODY, PAINT), bits = program(BITS, BIT);
  const buffer = (data: AllowSharedBufferSource, kind: number = gl.ARRAY_BUFFER, use: number = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(kind, b); gl.bufferData(kind, data, use); return b; };
  const quad = buffer(new Float32Array([0, 0, 0, 1, 1, 0, 1, 1])), seeds = buffer(Float32Array.from({ length: 80 * 4 }, (_, i) => (Math.sin(i * 127.1 + 3.3) * 43758.5453) % 1 * 0.5 + 0.5));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const pictures = new Map<string, Promise<WebGLTexture>>();
  const picture = (src: string) => {
    if (!pictures.has(src)) pictures.set(src, (async () => {
      const im = new Image(); im.src = src; await im.decode();
      const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    })().catch(e => { pictures.delete(src); throw e; }));
    return pictures.get(src)!;
  };

  let spot: Spot = { w: 0, h: 0, k: 1, ax: 0, ay: 0, edge: 0 }, dpr = 1, now: Cast | undefined, old: Cast | undefined, since = 0, clock = 0, last = 0, frame = 0, on = false, pause = 0, want = '', gone = false;
  const drop = (c?: Cast) => c && [c.knots, c.own, c.tris].forEach(b => gl.deleteBuffer(b));

  function both(p: ReturnType<typeof program>, c: Cast, side: number, cut: number) {
    gl!.disableVertexAttribArray(0); gl!.disableVertexAttribArray(1); // a swept out agent's buffers are gone
    gl!.useProgram(p.p); gl!.uniform2f(p.u('uRes'), spot.w, spot.h); gl!.uniform1f(p.u('uT'), clock); gl!.uniform1f(p.u('uEdge'), spot.edge); gl!.uniform1f(p.u('uCut'), cut); gl!.uniform1f(p.u('uSide'), side); gl!.uniform1f(p.u('uFlare'), flare(clock));
    gl!.uniform3fv(p.u('uPlace'), rgb(c.look.place)); gl!.uniform3fv(p.u('uLight'), rgb(c.look.light));
  }
  const bind = (at: number, b: WebGLBuffer, n: number) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, n, gl.FLOAT, false, 0, 0); };
  /** Portrait pixels to canvas pixels. */
  const to = (c: Cast, x: number, y: number) => [(x - c.box.cx) * spot.k + spot.ax, (y - c.box.top) * spot.k + spot.ay];
  function air(c: Cast, side: number, cut: number, front: boolean) {
    const a = AIR[c.look.air], [px, py, rx, ry] = c.look.power[0], [x, y] = to(c, px, py), half = Math.floor(a.n * 0.55);
    both(bits, c, side, cut); bind(bits.a('aS'), seeds, 4);
    gl!.uniform4f(bits.u('uAir'), a.x, a.y, a.size, a.life); gl!.uniform4f(bits.u('uFrom'), x, y, rx * spot.k, ry * spot.k); gl!.uniform3f(bits.u('uKind'), a.form, 0.38, Math.min(1.25, spot.k / 0.63)); gl!.uniform1f(bits.u('uDpr'), dpr); gl!.uniform1f(bits.u('uHalf'), front ? 1 : 0);
    gl!.drawArrays(gl!.POINTS, front ? half : 0, front ? a.n - half : half);
  }
  function cast(c: Cast, side: number, cut: number, slide: number) {
    both(place, c, side, cut); bind(place.a('aP'), quad, 2); gl!.activeTexture(gl!.TEXTURE0); gl!.bindTexture(gl!.TEXTURE_2D, c.map);
    const [hx, hy] = to(c, c.look.head[0], c.look.head[1] + 240); gl!.uniform3f(place.u('uSpot'), hx, hy, 470 * spot.k); gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    air(c, side, cut, false);
    pose(c.m, clock, c.pos); gl!.bindBuffer(gl!.ARRAY_BUFFER, c.knots); gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, c.pos);
    both(body, c, side, cut); bind(body.a('aP'), c.knots, 2); bind(body.a('aU'), c.own, 2); gl!.bindTexture(gl!.TEXTURE_2D, c.art);
    gl!.uniform4f(body.u('uBox'), c.box.x, c.box.y, c.box.w, c.box.h); gl!.uniform3f(body.u('uAt'), c.box.cx, c.box.top, spot.k); gl!.uniform2f(body.u('uTo'), spot.ax + slide, spot.ay);
    const pow = new Float32Array(24), by = new Float32Array(6); c.look.power.forEach((v, i) => { pow.set(v.slice(0, 4), i * 4); by[i] = v[4]; });
    gl!.uniform4fv(body.u('uPow'), pow); gl!.uniform1fv(body.u('uBy'), by);
    gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, c.tris); gl!.drawElements(gl!.TRIANGLES, c.m.tris.length, gl!.UNSIGNED_SHORT, 0);
    air(c, side, cut, true);
  }
  function draw() {
    if (!now || !spot.w || gone) return;
    gl!.viewport(0, 0, canvas.width, canvas.height); gl!.clearColor(0, 0, 0, 0); gl!.clear(gl!.COLOR_BUFFER_BIT);
    const u = o.still ? 1 : Math.min(1, (clock - since) / (old ? SWAP : FIRST)), e = 1 - (1 - u) ** 3, far = spot.w + LEAN * spot.h + 80, near = spot.edge - 160;
    if (u >= 1 && old) { drop(old); old = undefined; }
    const cut = u < 1 ? near + (far - near) * e : 1e5;
    if (old) cast(old, -1, cut, -34 * e);
    cast(now, 1, cut, 90 * (1 - e));
  }
  function tick(ms: number) {
    frame = requestAnimationFrame(tick);
    const d = Math.min(0.05, (ms - last) / 1000); last = ms;
    if (ms < pause) return; // a phone's scroll comes first
    clock += d; draw();
  }
  const run = () => { cancelAnimationFrame(frame); if (on && !o.still && !gone) { last = performance.now(); frame = requestAnimationFrame(tick); } else draw(); };
  const lose = (e: Event) => { e.preventDefault(); gone = true; cancelAnimationFrame(frame); o.lost(); };
  canvas.addEventListener('webglcontextlost', lose);

  return {
    /** Loads an agent and sweeps them in; true once they are the one on the stage. */
    async show(slug: string) {
      want = slug; const look = LOOKS[slug]; if (!look) return false;
      const [art, map] = await Promise.all([picture(o.art(slug)), picture(o.map(look.map))]);
      if (want !== slug || gone) return false; // another one was picked meanwhile
      if (now?.slug === slug) return true;
      const box = placeOf(slug), m = net(look, box), pos = new Float32Array(m.at);
      drop(old); old = now; now = { slug, look, m, box, art, map, pos, knots: buffer(pos, gl.ARRAY_BUFFER, gl.DYNAMIC_DRAW), own: buffer(m.at), tris: buffer(m.tris, gl.ELEMENT_ARRAY_BUFFER) };
      since = clock; draw(); return true;
    },
    size(s: Spot) {
      spot = s; dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / Math.max(1, s.w * s.h))); // a 4K screen doesn't need every pixel of a soft painting
      const w = Math.round(s.w * dpr), h = Math.round(s.h * dpr); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } draw();
    },
    play(p: boolean) { on = p; run(); },
    rest(ms: number) { pause = performance.now() + ms; },
    stop() { gone = true; cancelAnimationFrame(frame); canvas.removeEventListener('webglcontextlost', lose); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
