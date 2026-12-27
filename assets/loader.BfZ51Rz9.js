import{Dr as e,ar as t,ea as n,jr as r,no as i,ta as a}from"./three.core.BF58tRDi.js";import{d as o,f as s,h as c,m as l,u}from"./Base.astro_astro_type_script_index_0_lang.fH8jsibU.js";var d=.4148,f=`
varying vec2 vScreen;
void main() {
  vScreen = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,p=`
precision highp float;
uniform float time;
uniform vec2 resolution;
uniform float uProgress;
uniform float uVisible;
uniform float uAlpha;
uniform float uBars;
uniform float uMobile;
uniform float uScale;
uniform float uHue;
varying vec2 vScreen;

#define sinf sin
const float PI = 3.141592653589793;

vec2 rotateUV(vec2 uv, float r, vec2 origin) {
  float c = cos(r);
  float s = sin(r);
  mat2 m = mat2(c, -s, s, c);
  vec2 st = uv - origin;
  st = m * st;
  return st + origin;
}
vec2 scaleUV(vec2 uv, vec2 scale, vec2 origin) {
  vec2 st = uv - origin;
  st /= scale;
  return st + origin;
}
vec2 rotateUV(vec2 uv, float r) { return rotateUV(uv, r, vec2(0.5)); }
vec2 scaleUV(vec2 uv, vec2 scale) { return scaleUV(uv, scale, vec2(0.5)); }

float getNoise(vec2 uv, float time) {
  float x = uv.x * uv.y * time * 1000.0;
  x = mod(x, 13.0) * mod(x, 123.0);
  float dx = mod(x, 0.01);
  float amount = clamp(0.1 + dx * 100.0, 0.0, 1.0);
  return amount;
}
float cnoise(vec2 v) {
  float t = v.x * 0.3;
  v.y *= 0.8;
  float noise = 0.0;
  float s = 0.5;
  noise += (sinf(v.x * 0.9 / s + t * 10.0) + sinf(v.x * 2.4 / s + t * 15.0) + sinf(v.x * -3.5 / s + t * 4.0) + sinf(v.x * -2.5 / s + t * 7.1)) * 0.3;
  noise += (sinf(v.y * -0.3 / s + t * 18.0) + sinf(v.y * 1.6 / s + t * 18.0) + sinf(v.y * 2.6 / s + t * 8.0) + sinf(v.y * -2.6 / s + t * 4.5)) * 0.3;
  return noise;
}

vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}
vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float drawLine(vec2 uv, float offset) {
  vec2 circleUv = uv - 0.5;
  float r = 0.2;
  float t = 0.0015;
  vec2 up = vec2(cos(1.0 * t + offset), sin(-1.0 * t + offset));
  float c = -0.4;
  float d1 = abs(length(circleUv) - r) - t;
  float w1 = 2.0 * fwidth(d1);
  float s1 = smoothstep(w1 / 2.0, -w1 / 2.0, d1);
  float d2 = dot(up, normalize(circleUv)) - c;
  float w2 = 2.0 * fwidth(d2);
  float s2 = smoothstep(w2 / 2.0, -w2 / 2.0, d2);
  return s1 * (1.0 - s2);
}

void main() {
  // Their quad is uScale times the screen, about its middle.
  vec2 vUv = (vScreen - 0.5) / uScale + 0.5;

  float t = time * 0.1 + uProgress * 4.0 + 1.6;
  vec2 uv = scaleUV(vUv, vec2(1.0, resolution.x / resolution.y));
  uv = scaleUV(uv, vec2(mix(0.9, 1.5, uMobile) + (1.0 - uVisible) * 0.2));
  uv = rotateUV(uv, uVisible * 3.0);
  vec4 color = vec4(vec3(0.0), 1.0);

  vec2 barUV = scaleUV(vUv, vec2(1.0, 1.0));
  barUV = scaleUV(barUV, vec2(1.0 + sin(t * 0.5 - length(barUV - 0.5) * 30.0) * mix(0.1, 0.4, smoothstep(0.3, 0.1, length(uv - 0.5)))));
  barUV = rotateUV(barUV, radians(mix(0.0, 90.0, uMobile)));

  float bars = fract(barUV.x * uBars);
  bars *= (0.5 + sin(t + bars * 10.0 - length(uv - 0.5) * 30.0 + t * 1.0) * 0.5);

  vec3 rainbow = vec3(0.5, 0.8, 1.0);
  rainbow = rgb2hsv(rainbow);
  rainbow.x += (0.5 - bars) * 0.12 + 0.05 + sin(t * 1.0 - bars * 2.0) * 0.05;
  rainbow.x -= length(uv - 0.5) * 0.2;
  rainbow.x += uHue;
  rainbow.y *= 0.9;
  rainbow = hsv2rgb(rainbow);

  rainbow *= step(0.85, bars) * smoothstep(0.5, 0.3, length(uv - 0.5));
  rainbow = mix(rainbow, vec3(1.0), step(0.98, bars) - step(0.9, bars));

  color.rgb += rainbow * step(0.02 * uProgress, length(uv - 0.5)) * step(0.08, length(uv - 0.5)) * (1.0 - step(0.4, length(uv - 0.5))) * 0.9;

  vec3 gradient = vec3(0.5, 0.4, 1.0);
  gradient = rgb2hsv(gradient);
  gradient.x += cnoise(vUv * 2.5 - t * 0.04) * 0.05 + 0.87;
  gradient.x += uHue;
  gradient.y *= 0.9;
  gradient = hsv2rgb(gradient);
  color.rgb += gradient * step(0.08, length(uv - 0.5)) * smoothstep(0.09, 0.08, length(uv - 0.5)) * (0.5 + sin(t * 4.0) * 0.3) * 0.5;

  color.rgb += drawLine(scaleUV(uv, vec2(0.4)), 0.0) * gradient * 0.5;
  color.rgb += drawLine(scaleUV(uv, vec2(0.4)), 2.0) * gradient * 0.5;
  color.rgb += drawLine(scaleUV(uv, vec2(0.4)), 4.0) * gradient * 0.5;
  color.rgb += step(0.2, bars) * 0.06 * smoothstep(0.5, 0.0, length(uv - 0.5)) * step(0.08, length(uv - 0.5));

  color.rgb *= smoothstep(0.0, 0.4, uProgress);
  color.rgb *= uVisible;
  color.rgb -= getNoise(uv, t) * 0.2;
  color.rgb += 0.03;

  color.rgb *= smoothstep(0.4, 0.0, length(vUv - 0.5));

  // Theirs is laid over black at uAlpha.
  gl_FragColor = vec4(clamp(color.rgb, 0.0, 1.0) * uAlpha, 1.0);
}
`;function m(c,l=()=>0){let{state:u}=c,m=s()&&o(),h={time:{value:0},resolution:{value:new i(1,1)},uProgress:{value:0},uVisible:{value:1},uAlpha:{value:0},uBars:{value:m?24:20},uMobile:{value:+!!m},uScale:{value:s()?2:1},uHue:{value:d}},g=new a({vertexShader:f,fragmentShader:p,uniforms:h,depthTest:!1,depthWrite:!1}),_=new n,v=new e(-1,1,1,-1,0,1),y=new t(new r(2,2),g);return y.frustumCulled=!1,_.add(y),{order:100,uniforms:h,resize(){h.resolution.value.set(u.width*u.dpr,u.height*u.dpr)},update(){h.time.value=u.time;let e=1-.98**(Math.min(u.delta,.1)*60);h.uProgress.value+=(l()-h.uProgress.value)*e},render(e){h.uAlpha.value<.002||e.render(_,v)},dispose(){g.dispose(),y.geometry.dispose()}}}var h=(`/`.repeat(30)+`
`).repeat(16),g=[`#9e9e9e`,`#bfbfbf`,`#949494`],_=.6796,v=e=>{let t=getComputedStyle(e),n=parseFloat(t.fontSize),r=document.createElement(`canvas`).getContext(`2d`);r.font=`${t.fontWeight} ${n}px ${t.fontFamily}`,e.style.letterSpacing=`${(_*n-r.measureText(`/`).width).toFixed(3)}px`};async function y(e,{ready:t=Promise.resolve()}={}){let n=document.querySelector(`[data-loader-behind]`),r=document.querySelector(`[data-loader-count]`);v(n),v(r);let i={percent:0},a=e.add(m(e,()=>i.percent)),o=a.uniforms,s=0,d=()=>{s++;let e=h.slice(0,Math.round(i.percent*h.length));if(e.length&&s%2==0){let t=String(Math.round(100*i.percent)),n=e.split(``);for(let r=0;r<30;r++)n[Math.floor(Math.random()*e.length)]=t.charAt(Math.floor(Math.random()*t.length));e=n.join(``)}n.textContent=e},f=()=>{r.style.color=g[Math.floor(Math.random()*g.length)];let e=Math.round(100*i.percent);r.textContent=e<10?`//${e}`:e<100?`/${e}`:`>>>`},p=0,_=0,y=e=>{e>=p&&(p=e+1/12,d()),e>=_&&(_=e+1/24,f())};c.ticker.add(y);let b=performance.now();c.to(o.uAlpha,{value:1,duration:.5,ease:`sine.out`,delay:.55});let x=[l(35),l(490),Promise.race([t,l(4e3)]).then(()=>l(Math.max(0,940-(performance.now()-b))))],S=0;await Promise.all(x.map(e=>e.then(()=>{S++,c.to(i,{percent:.9*S/x.length,duration:.5,ease:`none`,overwrite:`auto`})}))),c.to(n,{opacity:0,duration:2,ease:`sine.out`}),c.to(r,{opacity:0,duration:2,ease:`sine.inOut`}),await c.to(i,{percent:1,duration:.3,ease:`sine.out`,overwrite:`auto`}),c.to(o.uVisible,{value:0,duration:.5,ease:`power2.in`}),await c.to(o.uAlpha,{value:0,duration:.5,ease:`power2.in`,overwrite:`auto`}),c.ticker.remove(y),e.remove(a);try{sessionStorage.setItem(`dr:loaded`,`1`)}catch{}u.classList.remove(`is-loading`)}export{y as runLoader};