var e=10,t=`#version 300 es
precision highp float;
uniform sampler2D flatly, moon, lamps;
uniform vec2 size, crop; // the canvas, and the left edge and width of the part of the room it shows
uniform float t, tall, reach, on[${e}];
uniform vec2 spot[${e}];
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
  for (int i = 0; i < ${e}; i++) {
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
}`,n={spots:Array.from({length:e},(e,t)=>[350+100*t,712]),tall:1380,reach:190};function r(r,i,a,o=n){let s=r.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!s)return{light:()=>{},stop:()=>{}};let c=matchMedia(`(prefers-reduced-motion: reduce)`),l=new Float32Array(e).fill(1),u=new Float32Array(e).fill(1),d=new Float32Array(e).fill(9),f=new Float32Array(e),p=!1,m=!1,h=!0,g=0,_=0,v=0,y=1,b=0,x=0,S=!1,C,w=()=>{for(let t=0;t<e;t++)f[t]=l[t]*(c.matches?1:1+.035*Math.sin(v*2.1+t*2.4)*Math.sin(v*3.7+t*1.3));s.uniform1f(C(`t`),v),s.uniform1fv(C(`on`),f),s.drawArrays(s.TRIANGLES,0,3)},T=()=>{let e=r.clientWidth,t=r.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio||1,2,Math.sqrt(22e5/(e*t)))*y;r.width=Math.round(e*n),r.height=Math.round(t*n),s.viewport(0,0,r.width,r.height),s.uniform2f(C(`size`),r.width,r.height),w()},E=t=>{let n=!1;for(let r=0;r<e;r++){d[r]+=t;let e=d[r];if(e<0){n=!0;continue}let i=u[r]>l[r],a=u[r]===1&&e<.28?e<.07?.8:e<.15?.25:1.12:u[r];l[r]+=(a-l[r])*(1-Math.exp(-t*(i?26:11))),Math.abs(u[r]-l[r])>.004||e<.28?n=!0:l[r]=u[r]}return n},D=e=>{g=requestAnimationFrame(D);let t=_?Math.min(.05,(e-_)/1e3):0;if(!(S&&_&&e-_<30)){if(_&&e-_<250&&(b+=e-_,++x===45)){if(b/x>45){if(y<.6){k();return}y*=.7,T()}b=x=0}_=e,v+=t,S=!E(t),w()}},O=!1,k=()=>{O=!0,cancelAnimationFrame(g),g=0,l.set(u),w()},A=()=>{let e=m&&h&&!document.hidden&&!c.matches&&!O;e&&!g?(_=0,g=requestAnimationFrame(D)):!e&&g&&(cancelAnimationFrame(g),g=0)},j=new IntersectionObserver(([e])=>{h=e.isIntersecting,A()}),M=new ResizeObserver(()=>T()),N=e=>{e.preventDefault(),m=!1,A(),r.classList.remove(`is-on`)};return document.addEventListener(`visibilitychange`,A),c.addEventListener(`change`,A),r.addEventListener(`webglcontextlost`,N),Promise.all([i.flat,i.moon,i.lamps].map(async e=>{let t=new Image;return t.src=e,await t.decode(),t})).then(e=>{if(p)return;let n=s.createProgram();for(let[e,r]of[[s.VERTEX_SHADER,`#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0, 1); }`],[s.FRAGMENT_SHADER,t]]){let t=s.createShader(e);s.shaderSource(t,r),s.compileShader(t),s.attachShader(n,t),s.deleteShader(t)}if(s.linkProgram(n),!s.getProgramParameter(n,s.LINK_STATUS))throw Error(`War room: `+(s.getProgramInfoLog(n)||`shader`));s.useProgram(n);let i={};C=e=>i[e]??=s.getUniformLocation(n,e),s.uniform2f(C(`crop`),...a),s.uniform1f(C(`tall`),o.tall),s.uniform1f(C(`reach`),o.reach),s.uniform2fv(C(`spot`),o.spots.flat()),e.forEach((e,t)=>{let n=t===2?s.LUMINANCE:s.RGB;s.activeTexture(s.TEXTURE0+t),s.bindTexture(s.TEXTURE_2D,s.createTexture()),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage2D(s.TEXTURE_2D,0,n,n,s.UNSIGNED_BYTE,e),t===0&&s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,t===0?s.LINEAR_MIPMAP_LINEAR:s.LINEAR);for(let e of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T])s.texParameteri(s.TEXTURE_2D,e,s.CLAMP_TO_EDGE);s.uniform1i(C([`flatly`,`moon`,`lamps`][t]),t)}),m=!0,c.matches&&l.set(u),T(),r.classList.add(`is-on`),j.observe(r),M.observe(r),A()}).catch(e=>{p||console.warn(e)}),{light(t){let n=[...u.keys()].filter(e=>t[e]===1&&u[e]!==1),r=[...u.keys()].filter(e=>t[e]!==1&&u[e]===1).reverse();for(let i=0;i<e;i++)t[i]!==u[i]&&(d[i]=-.04*Math.max(0,n.indexOf(i),r.indexOf(i)),u[i]=t[i]);S=!1,m&&!g&&(l.set(u),w())},stop(){p=!0,m=!1,A(),j.disconnect(),M.disconnect(),document.removeEventListener(`visibilitychange`,A),c.removeEventListener(`change`,A),r.removeEventListener(`webglcontextlost`,N)}}}export{r as startRoom};