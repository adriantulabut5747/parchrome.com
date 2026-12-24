// The CODM banner, alive (Dec 23 2026, Adrian: "good movements, simple but subtle"). The same picture, redrawn on a
// canvas by the graphics card: the four men breathe, each at their own pace, their heads settle a little, smoke drifts
// behind them and low in front (it also covers the dark patch between the middle two, where the game's logo was
// painted out), the wall lights swell, Ghost's headset light glows, a few embers rise. No flashes, nothing follows the mouse.
// It starts as the exact still picture and eases in. It rests off screen and in a hidden tab, and it leaves the still
// picture alone with reduced motion, without WebGL 2, or on a device too slow for it.
// Where things are in the picture is written in the shader, so a new codm-hero-mw.webp needs new numbers and a new
// mask (scripts/codm-banner-mask.py).

const EMBERS = 30, MOST = 2.4e6; // sparks alive at once; the most pixels to draw

const QUAD = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1); }`;

const SCENE = `#version 300 es
precision highp float;
uniform sampler2D art, mask, noise;
uniform vec2 size; // the canvas, in its own pixels
uniform vec4 box;  // where the picture lies on it: left, top, width, height
uniform float t, on;
out vec4 o;

// one breath of n seconds: in, a short hold, slowly out
float breath(float n, float late) { float q = fract(t / n + late); return smoothstep(0., .38, q) * (1. - smoothstep(.46, 1., q)); }
vec2 cloud(vec2 p) { vec2 i = floor(p), f = fract(p); return texture(noise, (i + f * f * (3. - 2. * f) + .5) / 256.).rg; }
float smoke(vec2 p, vec2 wind) {
  p += wind * t;
  p += (cloud(p * .9 + 7.) + cloud(p * 1.9 + t * .05) * .5 - .75) * 1.1;
  float v = 0., a = .5;
  for (int i = 0; i < 4; i++) { v += a * cloud(p).r; p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1; a *= .5; }
  return v;
}
float blob(vec2 p, vec2 at, vec2 r) { vec2 d = (p - at) / r; return exp(-dot(d, d)); }
// how much a spot belongs to a head; q = the spot from the neck, in picture heights
vec2 head(vec2 p, vec2 neck, float turn) {
  vec2 q = (p - neck) * vec2(16. / 9., 1.);
  float w = (1. - smoothstep(.1, .24, length(q - vec2(0, -.13)))) * smoothstep(.03, -.06, q.y);
  return vec2(-q.y, q.x) * turn * w * vec2(9. / 16., 1.);
}

void main() {
  vec2 p = (vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) - box.xy) / box.zw;
  if (p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) { o = vec4(0); return; }

  // whose spot this is, left to right: Makarov, his soldier, Ghost, Price (the edges between them lean)
  float a = smoothstep(-.03, .03, p.x - .27 - .12 * p.y), b = smoothstep(-.03, .03, p.x - .5), c = smoothstep(-.025, .025, p.x - .705 + .07 * p.y);
  vec4 who = vec4(1. - a, a - b, b - c, c);
  vec4 lungs = vec4(breath(5.6, .1), breath(4.9, .55), breath(5.2, 0.), breath(6., .35));
  float air = dot(who, lungs), mid = dot(who, vec4(.2, .4, .605, .85)), near = dot(who, vec4(.9, .35, .5, 1.));
  float men = textureLod(mask, p, 3.5).r; // soft, so nothing tears at their edges

  vec2 go = vec2(0, -.0052) * air * (1. - smoothstep(.4, .78, p.y)) * mix(.72, 1., smoothstep(.16, .34, p.y)); // shoulders up
  go.x += (p.x - mid) * .014 * air * blob(vec2(0, p.y), vec2(0, .42), vec2(1, .2)); // chest out
  go *= men;
  go += head(p, vec2(.225, .27), .016 * sin(t * .53)) + head(p, vec2(.42, .29), .018 * sin(t * .47 + 2.))
      + head(p, vec2(.615, .27), .02 * sin(t * .61 + 4.)) + head(p, vec2(.83, .24), .015 * sin(t * .43 + 1.));
  go += vec2(sin(t * .23), .45 * sin(t * .19)) * .0032 * mix(-.55, near, men); // the camera floats: near men move more than the wall
  vec2 q = p - go * on;

  vec3 col = texture(art, q, -.6).rgb;
  float man = texture(mask, q).r, side = smoothstep(.34, .66, p.x), wall = 1. - man;

  // the lights on the wall, and Ghost's blue ones
  col *= 1. + on * wall * .3 * mix(sin(t * .7), sin(t * .57 + 2.), side);
  float blue = smoothstep(.04, .3, col.b - col.r), slow = .5 + .5 * sin(t * 1.15);
  col += on * slow * (blob(q, vec2(.651, .178), vec2(.0045, .008)) * vec3(.1, .45, .75) + blob(q, vec2(.651, .178), vec2(.016, .028)) * vec3(.02, .1, .18));
  col *= 1. + on * blue * blob(q, vec2(.607, .385), vec2(.05, .07)) * .55 * (.5 + .5 * sin(t * .8 + 1.));

  // smoke: behind the men, then low in front of them and in the dark patch
  vec2 s = p * vec2(16. / 9., 1.);
  vec3 tint = mix(mix(vec3(.46, .1, .07), vec3(.2, .2, .22), smoothstep(.25, .5, p.x)), vec3(.2, .36, .47), smoothstep(.52, .8, p.x));
  float hole = 1. - smoothstep(.45, 1.05, length((p - vec2(.5, .56)) / vec2(.2, .27))), low = smoothstep(.42, .9, p.y);
  float back = smoothstep(.26, .8, smoke(s * 3.2, vec2(-.06, .09)));
  wall *= 1. - smoothstep(.3, .46, p.y) * blob(vec2(p.x, 0), vec2(.5, 0), vec2(.14, 1)); // the mask has no true edge in the dark patch
  col = mix(col, tint * (.5 + .8 * back), on * wall * back * .6);
  float front = smoothstep(.24, .82, smoke(s * 2.3 + 20., vec2(.09, .05)));
  vec3 lit = mix(vec3(.4, .19, .17), vec3(.24, .35, .45), smoothstep(.38, .62, p.x));
  col = mix(col, lit * (.45 + .8 * front), on * clamp(hole * (.24 + .66 * front) + low * front * .4, 0., .8));

  float fade = min(1., (1. - p.y) / .32); // the still picture's own fade to the page
  o = vec4(col * fade, fade);
}`;

const SPARK = `#version 300 es
uniform vec2 size;
uniform float t, on, dpr;
out float a, spin; out vec3 hot;
float h(float n) { return fract(sin(n * 91.345 + float(gl_VertexID) * 47.853) * 43758.5453); }
void main() {
  float life = 8. + 7. * h(1.), run = t / life + h(2.), q = fract(run), again = floor(run) * 3.7;
  float x = .26 + .76 * h(3. + again) + .03 * sin(t * (.25 + .4 * h(4.)) + 6.3 * h(5.)) + .05 * q * (h(6.) - .3);
  float y = 1. - q * (.5 + .45 * h(7. + again));
  float soft = step(.88, h(8.)), big = mix(3. + 4.5 * pow(h(9.), 2.), 15., soft);
  a = on * smoothstep(0., .14, q) * (1. - smoothstep(.5, 1., q)) * (.8 + .2 * sin(t * 2.6 + 6.3 * h(10.))) * mix(.8, .16, soft);
  spin = 1.57 + 1.1 * (h(11.) - .5); hot = mix(vec3(1., .3, .12), vec3(1., .58, .26), h(12.));
  gl_PointSize = big * dpr;
  gl_Position = vec4(x * 2. - 1., 1. - y * 2., 0, 1);
}`;
const GLOW = `#version 300 es
precision mediump float;
in float a, spin; in vec3 hot; out vec4 o;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.; p = vec2(p.x * cos(spin) + p.y * sin(spin), (p.y * cos(spin) - p.x * sin(spin)) * 2.);
  float g = a * smoothstep(1., .1, length(p)); o = vec4(hot * g, g * .6);
}`;

/** Starts the scene on `canvas`, over the banner's own picture. Returns the way to stop it. */
export function startScene(img: HTMLImageElement, canvas: HTMLCanvasElement, maskUrl: string): () => void {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return () => {};
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let gone = false, ready = false, seen = true, frame = 0, last = 0, t = 0, scale = 1, slow = 0, count = 0, before = 0;

  const program = (v: string, f: string) => {
    const p = gl.createProgram();
    for (const [kind, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); gl.deleteShader(s); }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('CODM banner: ' + (gl.getProgramInfoLog(p) || 'shader'));
    const at: Record<string, WebGLUniformLocation | null> = {};
    return { p, at: (n: string) => (at[n] ??= gl.getUniformLocation(p, n)) };
  };
  const texture = (unit: number, src: TexImageSource | Uint8Array, wrap: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    if (src instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, 256, 256, 0, gl.RG, gl.UNSIGNED_BYTE, src);
    else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, src instanceof Uint8Array ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, wrap);
  };

  let scene: ReturnType<typeof program>, sparks: ReturnType<typeof program>, dpr = 1;
  const fit = () => {
    const c = canvas.getBoundingClientRect(), i = img.getBoundingClientRect();
    if (!c.width || !c.height) return;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MOST / (c.width * c.height))) * scale;
    canvas.width = Math.round(c.width * dpr); canvas.height = Math.round(c.height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(sparks.p); gl.uniform2f(sparks.at('size'), canvas.width, canvas.height); gl.uniform1f(sparks.at('dpr'), dpr);
    gl.useProgram(scene.p); gl.uniform2f(scene.at('size'), canvas.width, canvas.height);
    gl.uniform4f(scene.at('box'), (i.left - c.left) * dpr, (i.top - c.top) * dpr, i.width * dpr, i.height * dpr);
    draw();
  };
  const draw = () => {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const x = Math.min(1, t / 3), on = x * x * (3 - 2 * x);
    gl.disable(gl.BLEND); gl.useProgram(scene.p); gl.uniform1f(scene.at('t'), t); gl.uniform1f(scene.at('on'), on); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.useProgram(sparks.p); gl.uniform1f(sparks.at('t'), t); gl.uniform1f(sparks.at('on'), on); gl.drawArrays(gl.POINTS, 0, EMBERS);
  };
  const end = () => { cancelAnimationFrame(frame); frame = 0; canvas.classList.remove('is-on'); img.style.visibility = ''; };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    // too slow for this device: fewer pixels first, then the still picture
    if (before && now - before < 250) { slow += now - before; if (++count === 60) { if (slow / count > 28) { if (scale < 0.6) { ready = false; end(); return; } scale *= 0.7; fit(); } slow = count = 0; } }
    before = now;
    if (now - last < 30) return; // about 30 pictures a second is plenty for movement this slow
    t += last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    draw();
  };
  const play = () => {
    const go = ready && seen && !document.hidden && !still.matches;
    if (go && !frame) { last = before = 0; canvas.classList.add('is-on'); img.style.visibility = 'hidden'; frame = requestAnimationFrame(tick); }
    else if (!go && frame) { cancelAnimationFrame(frame); frame = 0; if (still.matches) end(); }
  };

  const look = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }), size = new ResizeObserver(() => { if (ready) fit(); });
  const lost = (e: Event) => { e.preventDefault(); ready = false; end(); };
  document.addEventListener('visibilitychange', play); still.addEventListener('change', play); canvas.addEventListener('webglcontextlost', lost);

  const mask = new Image(); mask.src = maskUrl;
  Promise.all([img.decode(), mask.decode()]).then(() => {
    if (gone) return;
    scene = program(QUAD, SCENE); sparks = program(SPARK, GLOW);
    texture(0, img, gl.CLAMP_TO_EDGE); texture(1, mask, gl.CLAMP_TO_EDGE);
    texture(2, Uint8Array.from({ length: 256 * 256 * 2 }, () => Math.random() * 256), gl.REPEAT);
    gl.useProgram(scene.p); ['art', 'mask', 'noise'].forEach((n, i) => gl.uniform1i(scene.at(n), i));
    ready = true; fit(); look.observe(canvas); size.observe(canvas); play();
  }).catch(e => { if (!gone) console.warn(e); end(); });

  return () => {
    gone = true; ready = false; end(); look.disconnect(); size.disconnect();
    document.removeEventListener('visibilitychange', play); still.removeEventListener('change', play); canvas.removeEventListener('webglcontextlost', lost);
  };
}
