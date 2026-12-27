import{F as e,Fi as t,G as n,Qi as r,Rt as i,U as a,Yt as o,ar as s,do as c,ea as l,jr as u,no as d}from"./three.core.BF58tRDi.js";import{c as f,h as p,l as m,p as h,s as g,t as _}from"./Base.astro_astro_type_script_index_0_lang.fH8jsibU.js";var v={iterations:4,dissipation:.96,force:50,resolution:.1,cursor:18,straightness:1,dt:.014,interval:1/60},y=`
attribute vec3 position;
uniform vec2 px;
uniform vec2 boundarySpace;
varying vec2 uv;
precision highp float;
void main() {
  vec3 pos = position;
  vec2 scale = 1.0 - boundarySpace * 2.0;
  pos.xy = pos.xy * scale;
  uv = vec2(0.5) + (pos.xy) * 0.5;
  gl_Position = vec4(pos, 1.0);
}
`,b=`
precision highp float;
uniform sampler2D velocity;
uniform float dt;
uniform float dissipation;
uniform bool isBFECC;
uniform vec2 fboSize;
uniform vec2 px;
varying vec2 uv;
void main() {
  vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;
  if (isBFECC == false) {
    vec2 vel = texture2D(velocity, uv).xy;
    vec2 uv2 = uv - vel * dt * ratio;
    vec2 newVel = texture2D(velocity, uv2).xy;
    gl_FragColor = vec4(newVel, 0.0, 0.0);
  } else {
    vec2 spot_new = uv;
    vec2 vel_old = texture2D(velocity, uv).xy;
    vec2 spot_old = spot_new - vel_old * dt * ratio;
    vec2 vel_new1 = texture2D(velocity, spot_old).xy;
    vec2 spot_new2 = spot_old + vel_new1 * dt * ratio;
    vec2 error = spot_new2 - spot_new;
    vec2 spot_new3 = spot_new - error / 2.0;
    vec2 vel_2 = texture2D(velocity, spot_new3).xy;
    vec2 spot_old2 = spot_new3 - vel_2 * dt * ratio;
    vec2 newVel2 = texture2D(velocity, spot_old2).xy * dissipation;
    gl_FragColor = vec4(newVel2, 0.0, 0.0);
  }
}
`,x=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
uniform vec2 center;
uniform vec2 scale;
uniform vec2 px;
varying vec2 vUv;
void main() {
  vec2 pos = position.xy * scale * 2.0 * px + center;
  vUv = uv;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,S=`
precision highp float;
uniform vec2 force;
uniform vec2 center;
uniform vec2 scale;
uniform vec2 px;
varying vec2 vUv;
void main() {
  vec2 circle = (vUv - 0.5) * 2.0;
  float d = 1.0 - min(length(circle), 1.0);
  d *= d;
  gl_FragColor = vec4(force * d, 0, 1);
}
`,C=`
precision highp float;
uniform sampler2D velocity;
uniform float dt;
uniform vec2 px;
varying vec2 uv;
void main() {
  float x0 = texture2D(velocity, uv - vec2(px.x, 0)).x;
  float x1 = texture2D(velocity, uv + vec2(px.x, 0)).x;
  float y0 = texture2D(velocity, uv - vec2(0, px.y)).y;
  float y1 = texture2D(velocity, uv + vec2(0, px.y)).y;
  float divergence = (x1 - x0 + y1 - y0) / 2.0;
  gl_FragColor = vec4(divergence / dt);
}
`,w=`
precision highp float;
uniform sampler2D pressure;
uniform sampler2D divergence;
uniform float straightness;
uniform vec2 px;
varying vec2 uv;
void main() {
  float p0 = texture2D(pressure, uv + vec2(px.x * 2.0, 0)).r;
  float p1 = texture2D(pressure, uv - vec2(px.x * 2.0, 0)).r;
  float p2 = texture2D(pressure, uv + vec2(0, px.y * 2.0)).r;
  float p3 = texture2D(pressure, uv - vec2(0, px.y * 2.0)).r;
  float div = texture2D(divergence, uv).r;
  float newP = (p0 + p1 + p2 + p3) / (4.0 + straightness) - div;
  gl_FragColor = vec4(newP);
}
`,T=`
precision highp float;
uniform sampler2D pressure;
uniform sampler2D velocity;
uniform vec2 px;
uniform float dt;
varying vec2 uv;
void main() {
  float step = 1.0;
  float p0 = texture2D(pressure, uv + vec2(px.x * step, 0)).r;
  float p1 = texture2D(pressure, uv - vec2(px.x * step, 0)).r;
  float p2 = texture2D(pressure, uv + vec2(0, px.y * step)).r;
  float p3 = texture2D(pressure, uv - vec2(0, px.y * step)).r;
  vec2 v = texture2D(velocity, uv).xy;
  vec2 gradP = vec2(p0 - p1, p2 - p3) * 0.5;
  v = v - gradP * dt;
  gl_FragColor = vec4(v, 0.0, 1.0);
}
`,E=`
precision highp float;
uniform sampler2D velocity;
varying vec2 uv;
void main() {
  vec2 vel = texture2D(velocity, uv).xy;
  float len = length(vel);
  vel = vel * 0.5 + 0.5;
  vec3 color = vec3(vel.x, vel.y, 1.0);
  color = mix(vec3(1.0), color, len);
  gl_FragColor = vec4(color, 1.0);
}
`;function D(){let e={moving:!0,cursor:new d},t={x:0,y:0},n=!0,r=0,i=p.timeline({paused:!0,repeat:-1,repeatDelay:3});i.fromTo(t,{y:0},{y:1,duration:2.5,ease:`none`},0),i.fromTo(t,{x:0},{x:1,duration:2.5,ease:`power1.inOut`},0),i.fromTo(t,{y:1},{y:0,duration:2.5,ease:`none`},4),i.fromTo(t,{x:1},{x:0,duration:2.5,ease:`power1.inOut`},4);let a=()=>{h()||(e.moving=!1)},o=setTimeout(a,2500),s=()=>{e.moving=!0,clearTimeout(o),clearTimeout(r),r=setTimeout(a,2e3)};return addEventListener(`mousemove`,s,{passive:!0}),addEventListener(`touchmove`,s,{passive:!0}),e.update=()=>{e.moving||e.cursor.set(-Math.cos(t.x*Math.PI*4)*.75,Math.cos(t.y*Math.PI)*.5),e.moving!==n&&(e.moving?i.pause():(i.seek(0),i.play())),n=e.moving},e}function O(n,r){let f=n.extensions;if(!f.has(`EXT_color_buffer_float`)&&!f.has(`EXT_color_buffer_half_float`))return null;let p=f.has(`EXT_color_buffer_float`)&&f.has(`OES_texture_float_linear`)?i:o,m=()=>new c(1,1,{type:p,depthBuffer:!1,stencilBuffer:!1}),h={vel0:m(),vel1:m(),div:m(),p0:m(),p1:m()},g=new c(1,1,{depthBuffer:!1,stencilBuffer:!1}),_=new d,O=new d,k=new d,A=()=>{let e=Math.max(1,Math.round(v.resolution*r.width)),t=Math.max(1,Math.round(v.resolution*r.height)),n=e/(1100*v.resolution);O.set(1/e*n,1/t*n),_.set(e,t)},j=new e,M=new u(2,2),N=(e,r,{vertexShader:i=y,geometry:a=M,blending:o=1}={})=>{let c=new t({vertexShader:i,fragmentShader:e,uniforms:r,blending:o,depthTest:!1,depthWrite:!1}),u=new s(a,c);u.frustumCulled=!1;let d=new l;return d.add(u),{uniforms:r,render(e){n.setRenderTarget(e),n.render(d,j)}}},P=N(b,{boundarySpace:{value:O},px:{value:O},fboSize:{value:_},velocity:{value:h.vel0.texture},dt:{value:v.dt},isBFECC:{value:!0},dissipation:{value:v.dissipation}}),F=N(S,{px:{value:O},force:{value:new d},center:{value:new d},scale:{value:new d(v.cursor,v.cursor)}},{vertexShader:x,geometry:new u(1,1),blending:2}),I=N(C,{boundarySpace:{value:k},velocity:{value:h.vel1.texture},px:{value:O},dt:{value:v.dt}}),L=N(w,{boundarySpace:{value:k},pressure:{value:h.p0.texture},divergence:{value:h.div.texture},px:{value:O},straightness:{value:v.straightness}}),R=N(T,{boundarySpace:{value:k},pressure:{value:h.p0.texture},velocity:{value:h.vel1.texture},px:{value:O},dt:{value:v.dt}}),z=N(E,{velocity:{value:h.vel0.texture},boundarySpace:{value:new d}}),B=D(),V={coords:new d,old:new d,diff:new d},H=(e,t)=>V.coords.set(e/r.width*2-1,-(t/r.height)*2+1);addEventListener(`mousemove`,e=>H(e.clientX,e.clientY),{passive:!0});let U=e=>e.touches.length===1&&H(e.touches[0].clientX,e.touches[0].clientY);addEventListener(`touchstart`,U,{passive:!0}),addEventListener(`touchmove`,U,{passive:!0});let W=()=>{B.moving||V.coords.copy(B.cursor),V.diff.subVectors(V.coords,V.old),V.old.copy(V.coords),B.moving&&V.old.x===0&&V.old.y===0&&V.diff.set(0,0)},G=()=>{k.copy(O),P.render(h.vel1),W();let e=v.cursor*O.x,t=v.cursor*O.y,r=F.uniforms;r.force.value.set(V.diff.x/2*v.force,V.diff.y/2*v.force),r.center.value.set(Math.min(Math.max(V.coords.x,-1+e+O.x*2),1-e-O.x*2),Math.min(Math.max(V.coords.y,-1+t+O.y*2),1-t-O.y*2)),F.render(h.vel1),I.render(h.div);let i=h.p1;for(let e=0;e<v.iterations;e++){let[t,n]=e%2==0?[h.p0,h.p1]:[h.p1,h.p0];L.uniforms.pressure.value=t.texture,L.render(n),i=n}R.uniforms.pressure.value=i.texture,R.render(h.vel0),z.render(g),n.setRenderTarget(null)},K=()=>{let e=n.getClearColor(new a),t=n.getClearAlpha();n.setClearColor(0,0);for(let e of Object.values(h))n.setRenderTarget(e),n.clear(!0,!1,!1);n.setRenderTarget(g),n.setClearColor(16777215,1),n.clear(!0,!1,!1),n.setClearColor(e,t),n.setRenderTarget(null)},q=0,J=performance.now(),Y=!1,X={get texture(){return g.texture},setCalm(e){e!==Y&&(Y=e,e?K():(B.update(),B.moving||V.coords.copy(B.cursor),V.old.copy(V.coords),q=0,J=performance.now()))},resize(){A(),Object.values(h).forEach(e=>e.setSize(_.x,_.y)),g.setSize(r.width,r.height)},update(){let e=performance.now();q+=(e-J)/1e3,J=e,B.update(),Y?q=0:q>v.interval&&(G(),q%=v.interval)}};X.resize();let Z=n.getClearColor(new a),Q=n.getClearAlpha();return n.setRenderTarget(g),n.setClearColor(16777215,1),n.clear(!0,!1,!1),n.setClearColor(Z,Q),n.setRenderTarget(null),X}n.enabled=!1;function k(e){let t=new g({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1});t.autoClear=!1,t.outputColorSpace=r,t.setClearColor(0,1);let n={width:innerWidth,height:innerHeight,dpr:Math.min(devicePixelRatio||1,2),time:0,delta:1/60,scroll:0,pointer:{x:innerWidth/2,y:innerHeight/2,nx:.5,ny:.5,px:.5,py:.5,vx:0,vy:0,moved:!1,lastMove:-10}};t.setPixelRatio(n.dpr),t.setSize(n.width,n.height,!1);let i=O(t,n),a=_(n,i);a.resize();let o=new Set,s=!0,c=e=>{let t=n.pointer;t.x=e.clientX,t.y=e.clientY,t.nx=e.clientX/n.width,t.ny=1-e.clientY/n.height,t.moved=!0,t.lastMove=n.time};addEventListener(`pointermove`,c,{passive:!0}),addEventListener(`pointerdown`,c,{passive:!0});let l=()=>{n.width=innerWidth,n.height=innerHeight,t.setSize(n.width,n.height,!1),i?.resize(),a.resize(),o.forEach(e=>e.resize?.(n))},u=0;addEventListener(`resize`,()=>{cancelAnimationFrame(u),u=requestAnimationFrame(l)}),document.addEventListener(`visibilitychange`,()=>{s=document.visibilityState===`visible`});let d=()=>[...o].sort((e,t)=>(e.order??0)-(t.order??0));return p.ticker.add((e,r)=>{if(!s&&!window.__forceRender)return;let c=Math.min(r/1e3,1/20);n.delta=c,n.time=e,n.scroll=m();let l=n.pointer;l.vx=l.nx-l.px,l.vy=l.ny-l.py,l.px=l.nx,l.py=l.ny,o.forEach(e=>e.update?.(n));let u=a.uniforms.uFade.value>0||a.uniforms.uBg.value.getHex()!==0;u&&i?.update(),t.setRenderTarget(null),t.clear(!0,!0,!0),u&&!document.documentElement.classList.contains(`is-loading`)&&a.render(t);for(let e of d())e.visible!==!1&&e.render(t,n);l.moved=!1}),{THREE:f,renderer:t,state:n,fluid:i,field:a,layers:o,add(e){return e&&(o.add(e),e.resize?.(n)),e},remove(e){e&&(o.delete(e),e.dispose?.())},setTheme(e,t=!1){a.setTheme(e,t)}}}export{k as createEngine};