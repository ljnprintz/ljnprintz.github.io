// draws the turning 3D models, using one WebGL canvas shared by every card
(()=>{
const gc=document.createElement("canvas");gc.width=gc.height=600;
const gl=gc.getContext("webgl");
if(!gl){document.querySelectorAll(".m3d").forEach(c=>{c.closest(".slide").remove()});return}
const COL={egg:[.72,.1,.55],shark:[.3,.36,.44],lizard:[.9,.9,.88],infinity:[.05,.6,.58],folding:[.92,.2,.55],remote:[.3,.31,.34],spinners:[.66,.68,.72]};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p,n;uniform float a;varying float l,g;varying vec3 o;
vec3 r(vec3 v){float c=cos(a),s=sin(a);v=vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z);c=cos(.75);s=sin(.75);return vec3(v.x,c*v.z+s*v.y,c*v.y-s*v.z);}
void main(){o=n;vec3 q=r(p),m=r(n),d=normalize(vec3(-.4,.55,-.7));l=.4+.65*max(dot(m,d),0.);g=pow(max(dot(m,normalize(d+vec3(0,0,-1))),0.),24.);gl_Position=vec4(q.xy*.95,q.z*.5,1);}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec3 c,c2,c3;varying float l,g;varying vec3 o;void main(){float x=atan(o.y,o.x+.0001)*.9549+3.;vec3 k=x<2.?mix(c,c2,smoothstep(1.4,2.,x)):x<4.?mix(c2,c3,smoothstep(3.4,4.,x)):mix(c3,c,smoothstep(5.4,6.,x));gl_FragColor=vec4(k*l+.45*g,1);}`));
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);gl.viewport(0,0,600,600);
const ap=gl.getAttribLocation(pr,"p"),an=gl.getAttribLocation(pr,"n"),cache={};
function mesh(k){
 if(cache[k])return cache[k];
 const v=new Int16Array(Uint8Array.from(atob(TOY3D[k]),c=>c.charCodeAt(0)).buffer),d=new Float32Array(v.length*2);
 for(let i=0;i<v.length;i+=9){
  const t=[];for(let j=0;j<9;j++)t[j]=v[i+j]/32000;
  const ux=t[3]-t[0],uy=t[4]-t[1],uz=t[5]-t[2],wx=t[6]-t[0],wy=t[7]-t[1],wz=t[8]-t[2];
  const x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx,L=Math.hypot(x,y,z)||1;
  for(let j=0;j<3;j++)d.set([t[j*3],t[j*3+1],t[j*3+2],x/L,y/L,z/L],(i/3+j)*6);
 }
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return cache[k]=[b,d.length/6];
}
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function frame(t){
 document.querySelectorAll(".m3d").forEach(c=>{
  const r=c.getBoundingClientRect(),box=c.closest(".gallery").getBoundingClientRect();
  if(r.bottom<0||r.top>innerHeight||r.right<box.left+2||r.left>box.right-2||(still&&c.dataset.done))return;
  const k=c.dataset.model,[b,n]=mesh(k);gl.bindBuffer(gl.ARRAY_BUFFER,b);
  gl.enableVertexAttribArray(ap);gl.enableVertexAttribArray(an);gl.vertexAttribPointer(ap,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(an,3,gl.FLOAT,false,24,12);
  gl.uniform1f(gl.getUniformLocation(pr,"a"),still?.6:t*.0006);const hex=COLOURS[c.dataset.colour||(k=="combo"?"Velvet Twilight (tri-colour silk)":"")];
  ["c","c2","c3"].forEach((u,i)=>gl.uniform3fv(gl.getUniformLocation(pr,u),hex?[1,3,5].map(j=>parseInt(hex[i%hex.length].slice(j,j+2),16)/255):COL[k]||[1,.5,0]));
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,n);
  const x=c.getContext("2d");x.clearRect(0,0,600,600);x.drawImage(gc,0,0);c.dataset.done=1;
 });
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
})();
