// The aim lab's room, drawn by the graphics card: concrete panels, light strips, a polished floor, and glass orbs that light the wall behind them.
// The room is worked out for every pixel, so there is no model to load; only the paint on the concrete is a picture.
import type { Orb } from './aimRules';

/** What one picture needs. `tan`: half the view's width and height at one metre. */
export interface Shown { w: number; h: number; tan: [number, number]; yaw: number; pitch: number; t: number; orbs: Orb[]; lit: number }
const MAX = 8, BITS = 14, SHARDS = 98, GONE = 0.28, MARK = 5;
const HI = [7.6, 3.3, 5], LO = [-7.6, -1.65, -8.6];
const v3 = (a: number[]) => `vec3(${a.map(n => n.toFixed(3)).join()})`;

const ROOM = `#version 300 es
precision highp float;
uniform vec2 uRes, uTan; uniform mat3 uCam; uniform vec4 uOrb[${MAX}], uHow[${MAX}], uMark[${MAX}]; uniform int uN; uniform sampler2D uPaint;
in vec2 vP; out vec4 o;
const vec3 LO = ${v3(LO)}, HI = ${v3(HI)}, WARM = vec3(1., .87, .74), RED = vec3(1., .055, .075);
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// a ceiling strip along x at depth z: what of its light arrives at p
float strip(vec3 p, vec3 n, float z, float half_) { vec3 d = vec3(clamp(p.x, -half_, half_), HI.y - .02, z) - p; float l = length(d); d /= l; return max(dot(n, d), 0.) * (.25 + .75 * max(d.y, 0.)) / (.35 + l); }
float lamps(vec3 p, vec3 n) { return strip(p, n, -6.1, 5.6) * 3. + strip(p, n, -1.6, 5.6) * 1.7; }
// panels of a wall: x a panel's own shade, y the groove, z the light on its lower lip
vec3 panels(vec2 p, vec2 size, float w) { p += vec2(0, .1); vec2 c = floor(p / size), f = (p / size - c) * size, e = min(f, size - f); float d = min(e.x, e.y); return vec3(hash(c), (1. - smoothstep(.008, .03 + w, d)) * .03 / (.03 + w * .5), (1. - smoothstep(.03, .05, min(f.y, size.x))) * smoothstep(.01, .03, f.y)); }
// everything the room sends back from p, without its reflections; w: a pixel's width there, so thin lines stay smooth
vec3 room(vec3 p, vec3 n, float w) {
  vec3 c, glow = vec3(0.);
  if (n.y > .5) { // floor
    vec2 g = abs(fract(p.xz / 1.4) - .5) * 1.4; float seam = smoothstep(.68 - w, .694, max(g.x, g.y)) * .02 / (.02 + w * .5), paint = texture(uPaint, p.xz * .16).g;
    c = vec3(.034, .039, .046) * (.5 + 1.4 * paint) * (1. - .7 * seam);
  } else if (n.y < -.5) { // ceiling with its two strips
    float s = min(abs(p.z + 6.1), abs(p.z + 1.6)), on = step(abs(p.x), 5.6); c = vec3(.03, .034, .04); glow = WARM * on * ((1. - smoothstep(.07 - w * .5, .08 + w * .5, s)) * 7. + .2 * exp(-s * 2.6));
  } else {
    bool back = abs(n.z) > .5; vec2 q = back ? p.xy : vec2(p.z, p.y); vec3 k = panels(q, back ? vec2(2.17, 1.24) : vec2(2.72, 2.48), w); float paint = texture(uPaint, q * vec2(.13, -.23)).g;
    c = mix(vec3(.082, .099, .114), vec3(.118, .138, .155), k.x) * (.35 + 2.1 * paint); c = c * (1. - .72 * k.y) + vec3(.05) * k.z;
    if (!back) { // slanted cuts of light on the side walls
      float s = abs(fract((p.z + p.y * .34) / 5.44 + .5) - .5) * 5.44, up = smoothstep(-1.05, -.98, p.y) * (1. - smoothstep(2.5, 2.57, p.y)); glow = up * (vec3(1., .2, .17) * (1. - smoothstep(.03 - w * .5, .038 + w * .5, s)) * 5. + vec3(1., .07, .07) * .2 * exp(-s * 2.1));
    }
    c *= 1. - .35 * smoothstep(-1.1, -1.65, p.y); // the skirting's shade
  }
  vec3 e = lamps(p, n) * WARM + vec3(.05, .066, .084) + RED * .07 * exp(-(HI.x - abs(p.x)) * .55); // warm from the ceiling, a cool rest, and red from the side walls' cuts
  vec3 a = min(p - LO, HI - p); float corner = (n.x == 0. ? 1. - .45 * exp(-a.x * 1.8) : 1.) * (n.y == 0. ? 1. - .45 * exp(-a.y * 1.8) : 1.) * (n.z == 0. ? 1. - .45 * exp(-a.z * 1.8) : 1.);
  c *= e * corner * 2.5;
  for (int i = 0; i < uN; i++) { // the orbs darken what is close behind them and light it red
    if (uHow[i].w > 0.) continue; vec3 d = uOrb[i].xyz - p; float q = dot(d, d), l = sqrt(q), f = max(dot(n, d / l), 0.), r = uOrb[i].w * uHow[i].x;
    vec3 up = vec3(clamp(p.x, -5.6, 5.6), HI.y, -6.1) - p; float m = length(up), b = dot(d, up / m), h = sqrt(max(q - b * b, 0.));
    c *= 1. - .55 * f * min(1., r * r / q * 3.) - .5 * smoothstep(r * 1.9, r * .3, h) * step(0., b) * step(b, m); c = max(c, 0.);
    c += RED * f * r * (.16 + .1 * uHow[i].z) / (.25 + q) * uHow[i].y;
  }
  if (n.z > .5) for (int i = 0; i < ${MAX}; i++) if (uMark[i].w > 0.) { float d = length(p.xy - uMark[i].xy) * (1. + .3 * hash(floor((p.xy - uMark[i].xy) * 60.))); c = mix(c, vec3(.012), uMark[i].w * (1. - smoothstep(.03, .05, d)) * .9) + uMark[i].w * .12 * (smoothstep(.045, .055, d) - smoothstep(.055, .085, d)); }
  return c + glow;
}
// where a line from inside the room meets it: xyz the point, w the way there
vec4 meet(vec3 a, vec3 d, out vec3 n) { vec3 t = (mix(LO, HI, step(0., d)) - a) / d; float m = min(t.x, min(t.y, t.z)); n = m == t.x ? vec3(-sign(d.x), 0., 0.) : m == t.y ? vec3(0., -sign(d.y), 0.) : vec3(0., 0., -sign(d.z)); return vec4(a + d * m, m); }
void main() {
  vec3 d = normalize(uCam * vec3(vP * uTan, 1.)), n; vec4 at = meet(vec3(0), d, n); float px = 2. * uTan.y / uRes.y; vec3 c = room(at.xyz, n, at.w * px / max(.3, abs(dot(d, n))));
  if (n.y > .5) { // the polish
    vec3 r = reflect(d, n), m; vec4 far = meet(at.xyz + n * .001, r, m); float f = (.12 + .8 * pow(1. - max(dot(-d, n), 0.), 3.5)) * (.55 + 1.1 * texture(uPaint, at.xz * .23).g);
    vec3 s = room(far.xyz, m, (at.w + far.w) * px * 3.);
    for (int i = 0; i < uN; i++) if (uHow[i].w == 0.) { vec3 e = uOrb[i].xyz - at.xyz; float b = dot(e, r), h = sqrt(max(dot(e, e) - b * b, 0.)), R = uOrb[i].w * uHow[i].x; s = mix(s, RED * .75 * uHow[i].y, (1. - smoothstep(R * .75, R * 1.15, h)) * step(0., b)); }
    c += s * f;
  }
  for (int i = 0; i < uN; i++) {
    vec3 e = uOrb[i].xyz; float b = dot(e, d); if (b <= 0.) continue; float q = dot(e, e), h = sqrt(max(q - b * b, 0.)), R = uOrb[i].w * uHow[i].x, w = b * px, dead = uHow[i].w;
    if (dead > 0.) { float g = uOrb[i].w * (1. + .9 * dead), a = (1. - dead) * (1. - dead); c += (RED * 1.6 + .25) * a * smoothstep(g * .72, g, h) * (1. - smoothstep(g, g + w * 1.5 + .01, h)); continue; } // it burst: a thin shell that opens
    float cover = clamp((R - h) / w + .5, 0., 1.); if (cover <= 0.) { c += RED * .13 * exp(-(h - R) * 8.) * uHow[i].y; continue; }
    vec3 p = d * (b - sqrt(max(R * R - h * h, 0.))), N = normalize(p - e), r = reflect(d, N); float rim = pow(1. - max(dot(N, -d), 0.), 3.), full = smoothstep(-.03, .03, uHow[i].y * 2.04 - 1. - N.y); // it empties from the top
    vec3 k = mix(vec3(.05, .052, .06), RED * (.62 + .3 * uHow[i].z), full); k *= .62 + lamps(p, N) * 1.5; k += RED * full * (.3 - .22 * max(dot(N, -d), 0.));
    vec3 u = p + r * ((HI.y - p.y) / max(r.y, .001)); float s = r.y > 0. ? (1. - smoothstep(.1, .34, min(abs(u.z + 6.1), abs(u.z + 1.6)))) * (1. - smoothstep(5.4, 5.8, abs(u.x))) : 0.; // the strips mirror in the glass
    k += WARM * s * .85 + rim * (vec3(.3, .22, .2) + uHow[i].z * vec3(.7, .5, .4)); c = mix(c, k, cover);
  }
  c *= 1. - .5 * smoothstep(.45, 1.5, length(vP)); c = c * (1. + c * .18) / (1. + c * .72); c = pow(max(c, 0.), vec3(1. / 2.2)); // to the screen, bright parts folded in
  o = vec4(c + (hash(gl_FragCoord.xy) - .5) / 160., 1.);
}`;
const FLAT = `#version 300 es
in vec2 aP; out vec2 vP; void main() { vP = aP; gl_Position = vec4(aP, 0, 1); }`;
const SHARD = `#version 300 es
in vec4 aS; in float aA; uniform vec2 uTan, uRes; uniform mat3 uCam; out float vA; flat out float vT;
void main() { vec3 q = transpose(uCam) * aS.xyz; vA = aA; vT = aS.w * 90.; gl_Position = q.z > .1 ? vec4(q.xy / (q.z * uTan), 0, 1) : vec4(2, 2, 2, 1); gl_PointSize = aS.w * uRes.y / (q.z * uTan.y); }`;
const CHIP = `#version 300 es
precision highp float; in float vA; flat in float vT; out vec4 o;
void main() { vec2 p = gl_PointCoord * 2. - 1.; float s = sin(vT + vA * 5.), k = cos(vT + vA * 5.); p = mat2(k, -s, s, k) * p; float a = (1. - smoothstep(.55, .65, abs(p.x) * 1.7 + abs(p.y))) * min(1., vA * 2.); o = vec4(mix(vec3(1., .22, .24), vec3(1., .75, .68), step(0., p.x) * .6) * a, a); }`;

/** Draws the room on `canvas`. Throws without WebGL 2. */
export async function openRoom(canvas: HTMLCanvasElement, paint: string) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('no WebGL 2');
  const im = new Image(); im.src = paint; await im.decode();
  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [kind, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(kind)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s) ?? 'shader'); }
    gl.linkProgram(p); const at = new Map<string, WebGLUniformLocation | null>();
    return { p, u: (n: string) => { if (!at.has(n)) at.set(n, gl.getUniformLocation(p, n)); return at.get(n)!; } };
  };
  const room = program(FLAT, ROOM), chips = program(SHARD, CHIP);
  const corners = gl.createBuffer(), bits = gl.createBuffer(), flat = gl.createVertexArray(), loose = gl.createVertexArray(), data = new Float32Array(SHARDS * 5);
  gl.bindVertexArray(flat); gl.bindBuffer(gl.ARRAY_BUFFER, corners); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  let a = gl.getAttribLocation(room.p, 'aP'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(loose); gl.bindBuffer(gl.ARRAY_BUFFER, bits); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
  a = gl.getAttribLocation(chips.p, 'aS'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 4, gl.FLOAT, false, 20, 0); a = gl.getAttribLocation(chips.p, 'aA'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 1, gl.FLOAT, false, 20, 16);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT], [gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT], [gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const wide = gl.getExtension('EXT_texture_filter_anisotropic'); if (wide) gl.texParameterf(gl.TEXTURE_2D, wide.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let scale = 1, slow = 0, count = 0, last = 0, next = 0;
  let dying: { o: Orb; at: number }[] = [], marks: { x: number; y: number; at: number }[] = [];
  const shards = Array.from({ length: SHARDS }, () => ({ p: [0, 0, 0], v: [0, 0, 0], s: 0, left: 0 }));
  return {
    /** An orb burst at time `t`. */
    burst(o: Orb, t: number, calm: boolean) {
      dying = [...dying.filter(x => t - x.at < GONE), { o: { ...o }, at: t }].slice(-3); if (calm) return;
      for (let i = 0; i < BITS; i++) {
        const s = shards[next++ % SHARDS], u = Math.random() * 2 - 1, f = Math.random() * 6.283, k = Math.sqrt(1 - u * u), d = [k * Math.cos(f), u, k * Math.sin(f)], speed = (1.2 + Math.random() * 2.6) * (0.5 + o.r * 2);
        s.p = [o.x + d[0] * o.r * 0.7, o.y + d[1] * o.r * 0.7, o.z + d[2] * o.r * 0.7]; s.v = [d[0] * speed, d[1] * speed + 0.8, d[2] * speed + 0.6]; s.s = o.r * (0.12 + Math.random() * 0.26); s.left = 0.35 + Math.random() * 0.3;
      }
    },
    /** A miss leaves its mark where the line of sight `d` meets the back wall. */
    mark(d: number[], t: number) { const k = LO[2] / d[2], x = d[0] * k, y = d[1] * k; if (k > 0 && Math.abs(x) < HI[0] && y > LO[1] && y < HI[1]) marks = [...marks, { x, y, at: t }].slice(-MAX); },
    clear() { dying = []; marks = []; shards.forEach(s => { s.left = 0; }); last = 0; },
    draw(s: Shown) {
      if (gl.isContextLost() || !s.w || !s.h) return;
      // too slow for this device: fewer pixels, so the aim stays quick
      const now = performance.now(), dt = last ? (now - last) / 1000 : 0; if (last && now - last < 200) { slow += now - last; if (++count === 40) { if (slow / count > 24 && scale > 0.6) scale *= 0.85; slow = count = 0; } } last = now;
      const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3e6 / (s.w * s.h))) * scale, W = Math.round(s.w * dpr), H = Math.round(s.h * dpr);
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; } gl.viewport(0, 0, W, H);
      const [sy, cy, sp, cp] = [Math.sin(s.yaw), Math.cos(s.yaw), Math.sin(s.pitch), Math.cos(s.pitch)], cam = new Float32Array([cy, 0, sy, -sy * sp, cp, cy * sp, sy * cp, sp, -cy * cp]);
      dying = dying.filter(x => s.t - x.at < GONE); marks = marks.filter(m => s.t - m.at < MARK);
      const orbs = new Float32Array(MAX * 4), how = new Float32Array(MAX * 4), mark = new Float32Array(MAX * 4); let n = 0;
      for (const o of s.orbs) if (n < MAX) { const k = Math.min(1, (s.t - o.born) / 0.1 + 0.35); orbs.set([o.x, o.y, o.z, o.r], n * 4); how.set([k, Math.max(0, o.left), s.lit, 0], n++ * 4); }
      for (const { o, at } of dying) if (n < MAX) { orbs.set([o.x, o.y, o.z, o.r], n * 4); how.set([1, 1, 0, Math.max(0.01, (s.t - at) / GONE)], n++ * 4); }
      marks.forEach((m, i) => mark.set([m.x, m.y, 0, Math.min(1, (MARK - (s.t - m.at)) / 1.5)], i * 4));
      const see = (p: typeof room) => { gl.useProgram(p.p); gl.uniform2f(p.u('uRes'), W, H); gl.uniform2f(p.u('uTan'), s.tan[0], s.tan[1]); gl.uniformMatrix3fv(p.u('uCam'), false, cam); };
      gl.disable(gl.BLEND); see(room); gl.uniform4fv(room.u('uOrb'), orbs); gl.uniform4fv(room.u('uHow'), how); gl.uniform4fv(room.u('uMark'), mark); gl.uniform1i(room.u('uN'), n);
      gl.bindVertexArray(flat); gl.drawArrays(gl.TRIANGLES, 0, 3);
      let some = 0;
      for (const b of shards) if (b.left > 0) { b.left -= dt; b.v[1] -= 7 * dt; for (let i = 0; i < 3; i++) b.p[i] += b.v[i] * dt; data.set([b.p[0], b.p[1], b.p[2], b.s, Math.max(0, b.left * 2.4)], some++ * 5); }
      if (!some) return;
      gl.enable(gl.BLEND); see(chips); gl.bindVertexArray(loose); gl.bindBuffer(gl.ARRAY_BUFFER, bits); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, some * 5)); gl.drawArrays(gl.POINTS, 0, some);
    },
    stop() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
export type Room = Awaited<ReturnType<typeof openRoom>>;
