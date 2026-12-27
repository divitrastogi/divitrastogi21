import{Dr as e,U as t,ar as n,ea as r,jr as i,no as a,ta as o}from"./three.core.BF58tRDi.js";import{a as s,i as c,n as l,o as u,r as d,s as f}from"./Base.astro_astro_type_script_index_0_lang.fH8jsibU.js";var p=`
precision highp float;
uniform vec2 uRes;
uniform vec3 uBg;
uniform vec3 uLine;
uniform float uLinePx;
varying vec2 vUv;
${u}
${d}
${s}
void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  float f = contourField(p * ${l.scale.toFixed(2)}, ${40 .toFixed(1)}) * ${l.bands.toFixed(1)} + 0.5;
  gl_FragColor = vec4(mix(uBg, uLine, isoLine(f, uLinePx)), 1.0);
}
`;function m(s){if(!s)return null;let u=new f({canvas:s,antialias:!1,alpha:!1}),d=Math.min(devicePixelRatio||1,1.5);u.setPixelRatio(d);let m={uRes:{value:new a(1,1)},uBg:{value:new t(`#292929`)},uLine:{value:new t(`#1b1b1b`)},uLinePx:{value:l.lineCss*d}},h=new o({vertexShader:c,fragmentShader:p,uniforms:m}),g=new r,_=new e(-1,1,1,-1,0,1);g.add(new n(new i(2,2),h));let v=()=>{u.setSize(innerWidth,innerHeight,!1),m.uRes.value.set(innerWidth*d,innerHeight*d),u.render(g,_)},y=!1;return{setColours(e,t){m.uBg.value.set(e),m.uLine.value.set(t),y&&v()},start(){y||(y=!0,v(),addEventListener(`resize`,v))},stop(){y&&(y=!1,removeEventListener(`resize`,v))}}}export{m as createMenuField};