import{A as e,B as t,C as n,J as r,M as i,U as a,V as o,X as s,b as c,n as l}from"./three.module-CK8Cxek5.js";var u=`
uniform sampler2D tDay, tGold;
uniform vec2 uRes, uPtr, uFocus;
uniform vec4 uSafe;
uniform float uImg, uCols, uProg, uReveal, uPush;
bool hit(vec4 s, vec2 a, vec2 b) { return all(lessThan(a, s.zw)) && all(greaterThan(b, s.xy)); }
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 pal(float h) { return h < .34 ? vec3(.49, .61, .31) : h < .67 ? vec3(.95, .78, .12) : vec3(.85, .22, .18); }
void main() {
  float sa = uRes.x / uRes.y;
  // Window onto the photo, shrinking with the push-in. The .04 margin holds the drift below inside the image.
  vec2 win = (sa > uImg ? vec2(1., uImg / sa) : vec2(sa / uImg, 1.)) / (1.08 + uPush * .22);
  vec2 c = clamp(uFocus, win * .5 + .04, 1. - win * .5 - .04);
  // Whole-image drift with the pointer and the scroll; no per-pixel depth warp, so the sign and railings stay straight.
  vec2 uv = c + (vUv - .5) * win + uPtr * .008 + vec2(uPush - .5, .3 - uPush * .6) * .012;

  vec2 grid = vec2(uCols, ceil(uCols / sa));
  vec2 id = floor(vUv * grid), lp = fract(vUv * grid) - .5;
  float h = hash(id);
  // Scroll: sweep from the open sky (top right) down to the street, with jitter.
  float ord = ((id.x / grid.x) * .45 + (id.y / grid.y) * .55) * .72 + h * .28;
  float t = clamp((uProg - (1. - ord) * .75) / .25, 0., 1.);
  float m = smoothstep(0., .18, t) * (1. - smoothstep(.82, 1., t));
  bool safe = hit(uSafe, id / grid, (id + 1.) / grid);
  if (safe) m = 0.;
  float flip = abs(cos(t * 3.14159));
  bool blk = abs(lp.x) < .5 * m * (.2 + .8 * flip) && abs(lp.y) < .5 * m;
  vec3 img = safe ? mix(texture2D(tDay, uv).rgb, texture2D(tGold, uv).rgb, smoothstep(.3, .7, t))
    : t < .5 ? texture2D(tDay, uv).rgb : texture2D(tGold, uv).rgb;
  vec3 col = blk ? pal(t < .5 ? h : fract(h + .41)) * (1. - .35 * lp.x * sign(.5 - t)) : img;

  // Reveal: a full field of blocks parts from the tower outwards, the copy's cells already clear.
  float r = length((vUv - vec2(.5, .55)) * vec2(sa, 1.)) * .6 + hash(id + 7.) * .35;
  float k = clamp((uReveal - r * .7) / .3, 0., 1.);
  float s = .51 * (1. - smoothstep(0., 1., k));
  if (!safe && abs(lp.x) < s && abs(lp.y) < s) col = pal(hash(id + 3.));
  gl_FragColor = vec4(col, 1.);
}`;async function d(d,{focus:f,safe:p}){let m=new l({canvas:d,antialias:!1,powerPreference:`high-performance`});m.outputColorSpace=c;let h=new a,g=[...d.parentElement.querySelectorAll(`img`)];for(let e of g)e.loading=`eager`;await Promise.all(g.map(e=>e.decode()));let[_,v]=await Promise.all(g.slice(0,2).map(e=>h.loadAsync(e.currentSrc)));for(let e of[_,v])e.colorSpace=``;let y={tDay:{value:_},tGold:{value:v},uRes:{value:new r},uPtr:{value:new r},uFocus:{value:new r(...f())},uImg:{value:_.image.width/_.image.height},uCols:{value:14},uProg:{value:0},uReveal:{value:0},uPush:{value:0},uSafe:{value:new s}},b=()=>{let e=d.getBoundingClientRect(),t=p.map(e=>e.getBoundingClientRect()).filter(e=>e.width>0);if(!e.width||!t.length)return y.uSafe.value.set(0,0,0,0);let n=(e,n,r)=>n(...t.map(t=>t[e]))+r,[r,i,a,o]=[n(`left`,Math.min,-14),n(`right`,Math.max,14),n(`top`,Math.min,-14),n(`bottom`,Math.max,14)];y.uSafe.value.set((r-e.left)/e.width,1-(o-e.top)/e.height,(i-e.left)/e.width,1-(a-e.top)/e.height)},x=new o({uniforms:y,fragmentShader:u,vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`}),S=new i(2,2),C=new t().add(new n(S,x)),w=new e,T=()=>{let e=d.clientWidth,t=d.clientHeight;m.setPixelRatio(Math.min(devicePixelRatio,e<900?1.5:2)),m.setSize(e,t,!1),y.uRes.value.set(e,t),y.uCols.value=e<900?7:14,y.uFocus.value.set(...f()),b()},E=new ResizeObserver(T);E.observe(d),T();let D=new r,O=!0,k=0,A=0,j=0,M=e=>{let t=e/1e3,n=Math.min(.3,t-A)/1.2;A=t,y.uProg.value=j?Math.min(1,y.uProg.value+n):Math.max(0,y.uProg.value-n),y.uPtr.value.lerp({x:D.x+Math.sin(t*.35)*.25,y:D.y+Math.cos(t*.27)*.18},.06),m.render(C,w),k=O&&!document.hidden?requestAnimationFrame(M):0},N=()=>{!k&&O&&!document.hidden&&(k=requestAnimationFrame(M))},P=new IntersectionObserver(([e])=>{O=e.isIntersecting,N()});P.observe(d),document.addEventListener(`visibilitychange`,N);let F=e=>Math.max(-1,Math.min(1,e)),I=e=>e.gamma!=null&&D.set(F(e.gamma/20),F((e.beta-50)/20));return addEventListener(`deviceorientation`,I),m.render(C,w),N(),{setPointer:(e,t)=>D.set(e,t),setProgress:e=>{j=+(e>.3),y.uPush.value=e,b(),N()},reveal:e=>{y.uReveal.value=e},dispose(){cancelAnimationFrame(k),E.disconnect(),P.disconnect(),document.removeEventListener(`visibilitychange`,N),removeEventListener(`deviceorientation`,I);for(let e of[_,v,x,S,m])e.dispose()}}}export{d as initPhoto};