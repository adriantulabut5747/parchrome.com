// The light of a rendered room, the war room or the rank stairs, mixed live by the graphics card. The room is one picture of plain colours, one of the moonlight and one sheet
// with the light of each lamp on its own (scripts/ml-room), so a lamp that goes out takes its real light and shadows with it.
// It rests off screen and in a hidden tab. With reduced motion it only redraws when a lamp changes. Without WebGL 2, or on a device
// too slow for it, the still picture under it stays.

const LAMPS = 10, MOST = 2.2e6; // the most pixels to draw

const QUAD = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1); }`;

// Places are in pixels of the full picture, which is `tall` high; every scene's layout.py has them. A beam starts at its lamp and falls `reach`.
const ROOM = `#version 300 es
precision highp float;
uniform sampler2D flatly, moon, lamps;
uniform vec2 size, crop; // the canvas, and the left edge and width of the part of the room it shows
uniform float t, tall, reach, on[${LAMPS}];
uniform vec2 spot[${LAMPS}];
out vec4 o;
const vec3 WARM = vec3(1., .72, .42);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// one speck to a square, drifting down and swaying
float dust(vec2 p, float cell, vec2 go) {
  p += go * t; vec2 i = floor(p / cell), f = p / cell - i; float a = hash(i), b = hash(i + 7.1);
  vec2 at = vec2(.2 + .6 * a, .2 + .6 * b) + .12 * vec2(sin(t * (.3 + a) + b * 6.3), cos(t * (.25 + b) + a * 6.3));
  return step(.66, hash(i + 3.7)) * smoothstep(1.9 + 1.4 * b, .2, length(f - at) * cell) * (.55 + .45 * sin(t * (.5 + a) + b * 6.3));
}
void main() {
  vec2 q = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size, p = vec2(crop.x + q.x * crop.y, q.y * tall);
  vec3 base = pow(texture(flatly, q).rgb, vec3(2.2)), cold = pow(texture(moon, q).rgb, vec3(2.2)) * 4.;
  float warm = 0., beam = 0., bulb = 0., ember = 0., thin = reach * .2;
  vec2 tile = clamp(q, .002, .998) * vec2(.5, .2);
  for (int i = 0; i < ${LAMPS}; i++) {
    float l = texture(lamps, tile + vec2(float(i % 2) * .5, float(i / 2) * .2)).r, k = max(0., on[i]);
    warm += pow(l, 2.2) * 2.2 * k;
    vec2 d = p - spot[i];
    float w = thin + max(0., d.y) * .5;
    beam += k * step(0., d.y) * exp(-d.x * d.x / (w * w) * 2.2) * exp(-d.y / reach) * thin / w;
    bulb += k * exp(-dot(d, d) / 200.); ember += (1. - min(1., abs(on[i]) * 4.)) * exp(-dot(d, d) / 110.);
  }
  vec3 c = base * (cold + WARM * warm);
  c += WARM * (beam * .055 + bulb * .35) + vec3(1., .12, .05) * ember * .2;
  c += (WARM * beam * 1.5 + vec3(.5, .7, 1.) * .035) * (dust(p, 46., vec2(3., -7.)) + dust(p + 400., 78., vec2(-4., -11.)));
  c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14);
  o = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)) + (hash(gl_FragCoord.xy * .01) - .5) / 255., 1);
}`;

/** How bright each lamp burns: 1 is lit, 0.5 is half, 0 is out with a red ember left, -1 is out and dark. */
export interface Room { light: (lamps: number[]) => void; stop: () => void }
/** Where a scene has its ten lamps, how high its full picture is and how far a beam falls, all in pixels of that picture. */
export interface Scene { spots: [number, number][]; tall: number; reach: number }
/** The war room: the lamps are 100 apart from 350 on (scripts/ml-room/layout.py). */
export const WAR_ROOM: Scene = { spots: Array.from({ length: LAMPS }, (_, i) => [350 + 100 * i, 712]), tall: 1380, reach: 190 };

/** Starts the room on `canvas`. `crop` is the left edge and width of the pictures given, in pixels of the full one. */
export function startRoom(canvas: HTMLCanvasElement, pictures: { flat: string; moon: string; lamps: string }, crop: [number, number], scene: Scene = WAR_ROOM): Room {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return { light: () => {}, stop: () => {} };
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const now = new Float32Array(LAMPS).fill(1), want = new Float32Array(LAMPS).fill(1), since = new Float32Array(LAMPS).fill(9), out = new Float32Array(LAMPS);
  let gone = false, ready = false, seen = true, frame = 0, last = 0, t = 0, scale = 1, slow = 0, count = 0, calm = false;
  let at: (n: string) => WebGLUniformLocation | null;

  const draw = () => {
    // a flame is never quite still
    for (let i = 0; i < LAMPS; i++) out[i] = now[i] * (still.matches ? 1 : 1 + 0.035 * Math.sin(t * 2.1 + i * 2.4) * Math.sin(t * 3.7 + i * 1.3));
    gl.uniform1f(at('t'), t); gl.uniform1fv(at('on'), out); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    const d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MOST / (w * h))) * scale;
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(at('size'), canvas.width, canvas.height); draw();
  };
  /** Moves every lamp toward what it should be. A lamp catches with a stutter and dies down slower. */
  const step = (dt: number) => {
    let busy = false;
    for (let i = 0; i < LAMPS; i++) {
      since[i] += dt; const s = since[i]; if (s < 0) { busy = true; continue; }
      const up = want[i] > now[i], aim = want[i] === 1 && s < 0.28 ? (s < 0.07 ? 0.8 : s < 0.15 ? 0.25 : 1.12) : want[i];
      now[i] += (aim - now[i]) * (1 - Math.exp(-dt * (up ? 26 : 11)));
      if (Math.abs(want[i] - now[i]) > 0.004 || s < 0.28) busy = true; else now[i] = want[i];
    }
    return busy;
  };
  const tick = (ms: number) => {
    frame = requestAnimationFrame(tick);
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0;
    if (calm && last && ms - last < 30) return; // about 30 pictures a second is plenty for dust, a lamp gets them all
    // too slow for this device: fewer pixels first, then only when a lamp changes
    if (last && ms - last < 250) { slow += ms - last; if (++count === 45) { if (slow / count > 45) { if (scale < 0.6) { rest(); return; } scale *= 0.7; fit(); } slow = count = 0; } }
    last = ms; t += dt; calm = !step(dt); draw();
  };
  let lazy = false;
  const rest = () => { lazy = true; cancelAnimationFrame(frame); frame = 0; now.set(want); draw(); };
  const play = () => {
    const go = ready && seen && !document.hidden && !still.matches && !lazy;
    if (go && !frame) { last = 0; frame = requestAnimationFrame(tick); } else if (!go && frame) { cancelAnimationFrame(frame); frame = 0; }
  };
  const look = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }), grown = new ResizeObserver(() => fit());
  const lost = (e: Event) => { e.preventDefault(); ready = false; play(); canvas.classList.remove('is-on'); };
  document.addEventListener('visibilitychange', play); still.addEventListener('change', play); canvas.addEventListener('webglcontextlost', lost);

  Promise.all([pictures.flat, pictures.moon, pictures.lamps].map(async src => { const i = new Image(); i.src = src; await i.decode(); return i; })).then(list => {
    if (gone) return;
    const p = gl.createProgram();
    for (const [kind, src] of [[gl.VERTEX_SHADER, QUAD], [gl.FRAGMENT_SHADER, ROOM]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('War room: ' + (gl.getProgramInfoLog(p) || 'shader'));
    gl.useProgram(p);
    const places: Record<string, WebGLUniformLocation | null> = {}; at = n => (places[n] ??= gl.getUniformLocation(p, n));
    gl.uniform2f(at('crop'), ...crop); gl.uniform1f(at('tall'), scene.tall); gl.uniform1f(at('reach'), scene.reach); gl.uniform2fv(at('spot'), scene.spots.flat());
    list.forEach((img, k) => {
      const kind = k === 2 ? gl.LUMINANCE : gl.RGB; // the lamps' sheet is grey, a third of the memory
      gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, kind, kind, gl.UNSIGNED_BYTE, img);
      if (k === 0) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, k === 0 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
      gl.uniform1i(at(['flatly', 'moon', 'lamps'][k]), k);
    });
    ready = true; if (still.matches) now.set(want); fit(); /* the still picture has every lamp on, so the others go out from there */ canvas.classList.add('is-on'); look.observe(canvas); grown.observe(canvas); play();
  }).catch(e => { if (!gone) console.warn(e); });

  return {
    light(lamps) {
      const up = [...want.keys()].filter(i => lamps[i] === 1 && want[i] !== 1), down = [...want.keys()].filter(i => lamps[i] !== 1 && want[i] === 1).reverse();
      for (let i = 0; i < LAMPS; i++) if (lamps[i] !== want[i]) { since[i] = -0.04 * Math.max(0, up.indexOf(i), down.indexOf(i)); want[i] = lamps[i]; } // one after the other, out from the end of the row

      calm = false; if (ready && !frame) { now.set(want); draw(); }
    },
    stop() {
      gone = true; ready = false; play(); look.disconnect(); grown.disconnect();
      document.removeEventListener('visibilitychange', play); still.removeEventListener('change', play); canvas.removeEventListener('webglcontextlost', lost);
    },
  };
}
