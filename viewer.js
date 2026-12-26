(()=>{
const S=[["Small",60,38,62,60],["Medium",70,44,73,100],["Large",80,50,83,130],["X-Large",90,57,93,170],["XX-Large",100,63,104,200]];
const C={Red:[.78,.1,.18],Yellow:[.9,.68,0],Blue:[.09,.34,.79],Black:[.09,.09,.1],Green:[.1,.62,.25]};
const cv=document.getElementById("view"),gl=cv.getContext("webgl");
let pick=-1,yaw=-.3,pitch=.3,drag=null;
function order(){
 const s=S[pick<0?0:pick];
 info.innerHTML=pick<0?"All five sizes, to scale. Pick a size to see it up close.":`<b>${s[0]}</b> · ${s[1]} × ${s[2]} × ${s[3]} mm · <span class="price">R${s[4]}</span>`;
 buy.href=wa(pick<0?`Hi Liam, I'd like a ${colour.value} QR stand.`:`Hi Liam, I'd like a ${s[0]} QR stand (R${s[4]}) in ${colour.value}.`);
 [...sizes.children].forEach((b,i)=>b.setAttribute("aria-pressed",i==pick+1));
}
["All sizes",...S.map(s=>`${s[0]} R${s[4]}`)].forEach((t,i)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{pick=i-1;order();draw()};sizes.append(b)});
colour.onchange=()=>{order();draw()};
let draw=()=>{};order();
if(!gl){info.textContent="3D view is not available on this device. Sizes and prices are on the buttons.";return}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n;uniform vec2 a,k,o;varying float l,g;
vec3 r(vec3 v){float c=cos(a.x),s=sin(a.x);v=vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z);c=cos(a.y);s=sin(a.y);return vec3(v.x,c*v.z-s*v.y,c*v.y+s*v.z);}
void main(){vec3 q=r(p),m=r(n);vec3 d=normalize(vec3(-.4,.5,-.75));l=.45+.6*max(dot(m,d),0.);g=pow(max(dot(m,normalize(d+vec3(0,0,-1))),0.),30.);gl_Position=vec4(q.x*k.x+o.x,q.y*k.y+o.y,q.z*.004,1);}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec3 c;uniform float h;varying float l,g;void main(){gl_FragColor=vec4(c*l+h*g,1);}`));
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);
const loc=x=>gl.getUniformLocation(pr,x),ap=gl.getAttribLocation(pr,"p"),an=gl.getAttribLocation(pr,"n");
function mesh(b64){
 const v=new Int16Array(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer),d=new Float32Array(v.length*2);
 for(let i=0;i<v.length;i+=9){
  const t=Array.from(v.subarray(i,i+9),x=>x/50),u=[t[3]-t[0],t[4]-t[1],t[5]-t[2]],w=[t[6]-t[0],t[7]-t[1],t[8]-t[2]];
  const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],L=Math.hypot(...n)||1;
  for(let j=0;j<3;j++)d.set([t[j*3],t[j*3+1],t[j*3+2],n[0]/L,n[1]/L,n[2]/L],(i/3+j)*6);
 }
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return[buf,d.length/6];
}
const G=MODELS.map(m=>m.map(mesh));
draw=()=>{
 const W=cv.clientWidth,H=cv.clientHeight,dp=Math.min(devicePixelRatio||1,2);cv.width=W*dp;cv.height=H*dp;gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const all=pick<0,base=H-95;
 // s = pixels per mm, shared by the stands
 const s=all?Math.min(W/485,2.2):Math.min(W/205,2.5);
 tags.innerHTML="";gl.uniform1f(loc("h"),0);
 const tag=(text,x,y,cls)=>{const e=document.createElement("span");e.textContent=text;e.className=cls||"";e.style.left=x+"px";e.style.top=y+"px";tags.append(e)};
 let left=W/2-234*s;
 G.forEach((g,i)=>{
  if(!all&&i!=pick)return;
  const [n,wd,d,t,r]=S[i];
  let x=W/2;if(all){x=left+(wd/2)*s;left+=(wd+12)*s}
  const y=base-Math.sin(pitch)*d/2*s;
  // neighbouring names alternate height so they never overlap
  tag(all?n:`${n} · ${wd} × ${d} × ${t} mm`,x,y-(t+14)*s-24-(all&&i%2?20:0));
  tag("R"+r,x,base+48,"cost");
  gl.uniform2f(loc("a"),yaw,pitch);gl.uniform2f(loc("k"),2*s/W,2*s/H);gl.uniform2f(loc("o"),2*x/W-1,1-2*y/H);
  g.forEach(([buf],j)=>{const n=g[j][1];gl.uniform3fv(loc("c"),j?C[colour.value]:[.93,.92,.9]);gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(an);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(an,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,n)});
 });
 // ruler at the same scale; on a single stand, 0 starts at its left edge
 const mm=all?200:120,x0=all?W/2-100*s:W/2-S[pick][1]/2*s,every=s*10<14?5:s*10<24?2:1;
 let m="";
 for(let i=0;i<=mm;i+=s<1.2?5:1){const x=(4+i*s).toFixed(1);m+=`<path d="M${x} 1v${i%10?(i%5?4:6):9}" stroke="#222" stroke-width="1"/>`;
  if(i%(every*10)==0)m+=`<text x="${x}" y="19" font-size="9" text-anchor="middle" fill="#111">${i/10}</text>`}
 ruler.innerHTML=`<svg width="${mm*s+8}" height="24"><rect width="${mm*s+8}" height="24" rx="3" fill="#eef1f3" stroke="#8a9096"/>${m}</svg>`;
 ruler.style.display=all?"none":"";ruler.style.left=x0-4+"px";ruler.style.top=base+8+"px";
};
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.01;pitch=Math.max(-.2,Math.min(1.2,pitch+(e.clientY-drag[1])*.01));drag=[e.clientX,e.clientY];draw()};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
addEventListener("resize",draw);draw();
})();
