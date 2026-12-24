function e(e,t,n){let r=t.getContext(`webgl2`,{alpha:!0,antialias:!1,depth:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!r)return()=>{};let i=matchMedia(`(prefers-reduced-motion: reduce)`),a=!1,o=!1,s=!0,c=0,l=0,u=0,d=1,f=0,p=0,m=0,h=(e,t)=>{let n=r.createProgram();for(let[i,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,t]]){let e=r.createShader(i);r.shaderSource(e,a),r.compileShader(e),r.attachShader(n,e),r.deleteShader(e)}if(r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS))throw Error(`CODM banner: `+(r.getProgramInfoLog(n)||`shader`));let i={};return{p:n,at:e=>i[e]??=r.getUniformLocation(n,e)}},g=(e,t,n)=>{r.activeTexture(r.TEXTURE0+e),r.bindTexture(r.TEXTURE_2D,r.createTexture()),t instanceof Uint8Array?r.texImage2D(r.TEXTURE_2D,0,r.RG8,256,256,0,r.RG,r.UNSIGNED_BYTE,t):(r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.generateMipmap(r.TEXTURE_2D)),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,t instanceof Uint8Array?r.LINEAR:r.LINEAR_MIPMAP_LINEAR);for(let e of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(r.TEXTURE_2D,e,n)},_,v,y=1,b=()=>{let n=t.getBoundingClientRect(),i=e.getBoundingClientRect();n.width&&n.height&&(y=Math.min(devicePixelRatio||1,2,Math.sqrt(24e5/(n.width*n.height)))*d,t.width=Math.round(n.width*y),t.height=Math.round(n.height*y),r.viewport(0,0,t.width,t.height),r.useProgram(v.p),r.uniform2f(v.at(`size`),t.width,t.height),r.uniform1f(v.at(`dpr`),y),r.useProgram(_.p),r.uniform2f(_.at(`size`),t.width,t.height),r.uniform4f(_.at(`box`),(i.left-n.left)*y,(i.top-n.top)*y,i.width*y,i.height*y),x())},x=()=>{r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let e=Math.min(1,u/3),t=e*e*(3-2*e);r.disable(r.BLEND),r.useProgram(_.p),r.uniform1f(_.at(`t`),u),r.uniform1f(_.at(`on`),t),r.drawArrays(r.TRIANGLES,0,3),r.enable(r.BLEND),r.useProgram(v.p),r.uniform1f(v.at(`t`),u),r.uniform1f(v.at(`on`),t),r.drawArrays(r.POINTS,0,30)},S=()=>{cancelAnimationFrame(c),c=0,t.classList.remove(`is-on`),e.style.visibility=``},C=e=>{if(c=requestAnimationFrame(C),m&&e-m<250&&(f+=e-m,++p===60)){if(f/p>28){if(d<.6){o=!1,S();return}d*=.7,b()}f=p=0}m=e,e-l<30||(u+=l?Math.min(.1,(e-l)/1e3):0,l=e,x())},w=()=>{let n=o&&s&&!document.hidden&&!i.matches;n&&!c?(l=m=0,t.classList.add(`is-on`),e.style.visibility=`hidden`,c=requestAnimationFrame(C)):!n&&c&&(cancelAnimationFrame(c),c=0,i.matches&&S())},T=new IntersectionObserver(([e])=>{s=e.isIntersecting,w()}),E=new ResizeObserver(()=>{o&&b()}),D=e=>{e.preventDefault(),o=!1,S()};document.addEventListener(`visibilitychange`,w),i.addEventListener(`change`,w),t.addEventListener(`webglcontextlost`,D);let O=new Image;return O.src=n,Promise.all([e.decode(),O.decode()]).then(()=>{a||(_=h(`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1); }`,`#version 300 es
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
}`),v=h(`#version 300 es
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
}`,`#version 300 es
precision mediump float;
in float a, spin; in vec3 hot; out vec4 o;
void main() {
  vec2 p = gl_PointCoord * 2. - 1.; p = vec2(p.x * cos(spin) + p.y * sin(spin), (p.y * cos(spin) - p.x * sin(spin)) * 2.);
  float g = a * smoothstep(1., .1, length(p)); o = vec4(hot * g, g * .6);
}`),g(0,e,r.CLAMP_TO_EDGE),g(1,O,r.CLAMP_TO_EDGE),g(2,Uint8Array.from({length:131072},()=>Math.random()*256),r.REPEAT),r.useProgram(_.p),[`art`,`mask`,`noise`].forEach((e,t)=>r.uniform1i(_.at(e),t)),o=!0,b(),T.observe(t),E.observe(t),w())}).catch(e=>{a||console.warn(e),S()}),()=>{a=!0,o=!1,S(),T.disconnect(),E.disconnect(),document.removeEventListener(`visibilitychange`,w),i.removeEventListener(`change`,w),t.removeEventListener(`webglcontextlost`,D)}}export{e as startScene};