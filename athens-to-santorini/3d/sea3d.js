// The coast in 3D. Heights: satellite height model on land, EMODnet depths under water, true scale.
// Units are kilometres: x east, y up, z south. Used by index.html through window.Sea3D(opts).
window.Sea3D=function({stage,spots,track,onSpot,onTime}){
const T=THREE,LAT0=37.2,LON0=24.5,KX=111.32*Math.cos(LAT0*Math.PI/180),merc=p=>Math.log(Math.tan(Math.PI/4+p*Math.PI/360));
const X=l=>(l-LON0)*KX,Z=p=>-(merc(p)-merc(LAT0))*180/Math.PI*KX,BEND=1/(2*6371*1.15); // Earth's curve, eased by normal refraction
const small=Math.min(innerWidth,innerHeight)<600,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// name: [lon0,lat0,lon1,lat1], picture
const PATCH={route:[[23.4,36.25,25.7,38.1],'img/route.jpg'],athens:[[23.48,37.83,23.80,38.03]],attica:[[23.76,37.62,24.20,37.86]],kea:[[24.26,37.54,24.42,37.70]],kythnos:[[24.32,37.10,24.57,37.50]],sifnos:[[24.62,36.88,24.78,37.06]],folegandros:[[24.82,36.55,25.20,36.76]],santorini:[[25.30,36.32,25.50,36.49],'img/santorini.jpg']};
const NAMES=[['Hymettus',23.80,37.94],['Kastella',23.661,37.937],['Aegina',23.50,37.70],['Patroklos',23.951,37.652],['Temple of Poseidon',24.0247,37.6502],['Makronisos',24.12,37.70],['Kea',24.34,37.62],['Kythnos',24.42,37.40],['Serifos',24.49,37.17],['Sifnos',24.70,36.97],['Milos',24.39,36.69],['Folegandros',24.92,36.63],['Sikinos',25.11,36.68],['Ios',25.31,36.72],['Therasia',25.342,36.437],['Aspronisi',25.3480,36.3835],['Nea Kameni',25.396,36.404],['Fira',25.4315,36.417],['Oia',25.376,36.4625],['Akrotiri',25.4035,36.3515],['Profitis Ilias',25.46,36.364],['Athinios',25.431,36.386]];

// ---------- page parts ----------
const root=document.createElement('div');root.id='s3';root.tabIndex=0;root.setAttribute('role','application');root.setAttribute('aria-label','3D coast. Drag to look around, scroll or pinch to zoom, arrow keys also work.');
root.innerHTML='<canvas></canvas><div class="lab"></div><div class="wait" role="status">Loading the 3D coast</div>';stage.append(root);
const cv=root.firstChild,lab=root.children[1],wait=root.lastChild;
const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.5:2));R.outputColorSpace=T.LinearSRGBColorSpace;R.autoClear=true;
const scene=new T.Scene,cam=new T.PerspectiveCamera(45,1,.02,320),SUN=new T.Vector3(-.35,.55,.75).normalize();
const U={eye:{value:new T.Vector3},level:{value:0},sun:{value:SUN},time:{value:0},boxes:{value:Array.from({length:7},()=>new T.Vector4(9e3,9e3,9e3,9e3))}};
const SKY=`vec3 sky(vec3 d){float t=clamp(d.y,0.,1.);return mix(vec3(.80,.87,.92),vec3(.30,.52,.76),pow(t,.55));}`;
const BENDV=`vec2 off=p.xz-eye.xz;p.y-=dot(off,off)*${BEND.toExponential(6)};`;
const landVS=`uniform vec3 eye;attribute vec3 nor;varying vec3 vN,vP;varying float vH;varying vec2 vUv;void main(){vec3 p=position;vH=p.y*1000.;vP=p;vN=nor;vUv=uv;${BENDV}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const landFS=`precision highp float;uniform sampler2D pic;uniform vec3 eye,sun;uniform float level,wide,lava;uniform vec4 boxes[7];varying vec3 vN,vP;varying float vH;varying vec2 vUv;${SKY}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){if(wide>.5)for(int i=0;i<7;i++){vec4 b=boxes[i];if(vP.x>b.x&&vP.x<b.z&&vP.z>b.y&&vP.z<b.w)discard;}
vec3 n=normalize(vN);vec3 c=texture2D(pic,vUv).rgb;float n1=ns(vP.xz*9.)*.6+ns(vP.xz*31.)*.4;
vec3 rock=mix(vec3(.50,.42,.33),vec3(.66,.58,.46),n1);
float lum=max(c.r,max(c.g,c.b));c=mix(rock,c*1.0,smoothstep(.16,.30,lum)*step(c.b,c.r*1.25+.05)); // dark sea pixels on the shore become rock
float below=clamp(-vH/125.,0.,1.);vec3 bed=mix(vec3(.72,.64,.47),vec3(.52,.51,.42),below)*(.86+.28*n1);c=mix(c,bed,smoothstep(.5,-1.5,vH));
float st=1.-n.y;
if(lava>.5){c*=.80;float b=ns(vec2(vH*.075+ns(vP.xz*3.)*1.5,ns(vP.xz*1.2)*2.));vec3 cliff=mix(vec3(.20,.13,.12),vec3(.50,.33,.27),b);cliff=mix(cliff,vec3(.66,.60,.54),smoothstep(230.,300.,vH)*.6);c=mix(c,cliff,smoothstep(.10,.30,st)*step(0.,vH));} // caldera cliffs: tinted after the photos, the satellite sees them edge-on
else c=mix(c,rock*.95,smoothstep(.55,.85,st)*.35);
c*=.52+.72*max(0.,dot(n,sun));c*=mix(.72,1.,smoothstep(0.,2.5,vH+level));
float d=distance(vP.xz,eye.xz);vec3 v=normalize(vP-eye);v.y=max(v.y,0.);c=mix(c,sky(v)*vec3(.93,.97,1.02),(1.-exp(-d/75.))*.92);gl_FragColor=vec4(c,1.);}`;
const seaFS=`precision highp float;uniform vec3 eye,sun;uniform float level,time;uniform sampler2D deep;varying vec3 vP;varying vec2 vD;${SKY}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float wv(vec2 p){return ns(p*vec2(38.,60.)+time*vec2(.5,.9))*.6+ns(p*vec2(120.,170.)-time*vec2(1.1,.7))*.3+ns(p*7.+time*.15)*.5;}
void main(){float d=distance(vP.xz,eye.xz),e=.004+d*.004;vec2 p=vP.xz;float a=wv(p),k=.35/(1.+d*.25);
vec3 n=normalize(vec3((a-wv(p+vec2(e,0)))*k,1.,(a-wv(p+vec2(0,e)))*k));vec3 v=normalize(vP-eye);
float dep=(vD.x<0.||vD.x>1.||vD.y<0.||vD.y>1.)?140.:texture2D(deep,vD).r*140.-level;
float f=.03+.97*pow(1.-max(0.,dot(-v,n)),5.);vec3 r=reflect(v,n);r.y=abs(r.y);
vec3 body=mix(vec3(.10,.42,.50),mix(vec3(.03,.20,.33),vec3(.015,.12,.23),smoothstep(30.,140.,dep)),smoothstep(0.,22.,dep));
vec3 c=mix(body,sky(r)*.86,min(f,.62));c+=vec3(1.,.95,.85)*pow(max(0.,dot(r,sun)),90.)*.35;c+=smoothstep(.98,1.12,a)*.10/(1.+d*.6);
vec3 h=v;h.y=0.;c=mix(c,sky(h)*vec3(.93,.97,1.02),(1.-exp(-d/75.))*.85);gl_FragColor=vec4(c,mix(.72,1.,smoothstep(0.,14.,dep+d*2.)));}`;
const tex=(src,flip=true)=>new Promise((ok,no)=>new T.TextureLoader().load(src,t=>{t.anisotropy=8;t.flipY=flip;t.colorSpace=T.NoColorSpace;ok(t)},undefined,no));
const pixels=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data,h=new Float32Array(i.width*i.height);for(let k=0;k<h.length;k++)h[k]=(d[k*4]*256+d[k*4+1])/32-400;ok({w:i.width,h:i.height,v:h})};i.onerror=no;i.src=src});

// ---------- land ----------
const live={},slot=Object.keys(PATCH).filter(k=>k!=='route');
async function patch(name){if(live[name])return live[name].p;const[b,pic]=PATCH[name],o=live[name]={};
 return o.p=(async()=>{const[g,t]=await Promise.all([pixels(`3d/${name}-h.png`),tex(pic||`3d/${name}.jpg`)]);o.g=g;
  const s=small&&name!=='route'?2:1,W=Math.floor((g.w-1)/s)+1,H=Math.floor((g.h-1)/s)+1,x0=X(b[0]),x1=X(b[2]),z0=Z(b[3]),z1=Z(b[1]);
  const P=new Float32Array(W*H*3),N=new Int8Array(W*H*3),Q=new Float32Array(W*H*2),I=new Uint32Array((W-1)*(H-1)*6),at=(i,j)=>g.v[Math.min(g.h-1,Math.max(0,j))*g.w+Math.min(g.w-1,Math.max(0,i))];
  const cell=(x1-x0)/g.w*1000,n=new T.Vector3;let q=0;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,a=i*s,c=j*s,u=(a+.5)/g.w,w=(c+.5)/g.h;P[k*3]=x0+u*(x1-x0);P[k*3+1]=at(a,c)/1000;P[k*3+2]=z0+w*(z1-z0);
   n.set((at(a-1,c)-at(a+1,c))/(2*cell),1,(at(a,c-1)-at(a,c+1))/(2*cell)).normalize();N[k*3]=n.x*127;N[k*3+1]=n.y*127;N[k*3+2]=n.z*127;Q[k*2]=u;Q[k*2+1]=1-w;
   if(i<W-1&&j<H-1){I[q++]=k;I[q++]=k+W;I[q++]=k+1;I[q++]=k+1;I[q++]=k+W;I[q++]=k+W+1}}
  const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('nor',new T.BufferAttribute(N,3,true));G.setAttribute('uv',new T.BufferAttribute(Q,2));G.setIndex(new T.BufferAttribute(I,1));
  const m=new T.Mesh(G,new T.ShaderMaterial({vertexShader:landVS,fragmentShader:landFS,uniforms:{...U,pic:{value:t},wide:{value:name==='route'?1:0},lava:{value:name==='santorini'?1:0}}}));m.frustumCulled=false;
  if(live[name]!==o){G.dispose();t.dispose();return}o.m=m;scene.add(m);
  const i=slot.indexOf(name),e=.25;if(i>=0)U.boxes.value[i].set(x0+e,z0+e,x1-e,z1-e);paint()})().catch(e=>{if(live[name]===o)delete live[name];if(name==='route')throw e})}
const drop=name=>{const o=live[name];delete live[name];if(o.m){scene.remove(o.m);o.m.geometry.dispose();o.m.material.uniforms.pic.value.dispose();o.m.material.dispose();U.boxes.value[slot.indexOf(name)].set(9e3,9e3,9e3,9e3)}};
const near=()=>{for(const k of slot){const b=PATCH[k][0],dx=Math.max(X(b[0])-ship.x,0,ship.x-X(b[2])),dz=Math.max(Z(b[3])-ship.z,0,ship.z-Z(b[1])),d=Math.hypot(dx,dz);if(d<(small?22:34))patch(k);else if(live[k]?.m&&d>60)drop(k)}};
const ground=(x,z)=>{let best=null;for(const k of[...slot,'route']){const g=live[k]?.g;if(!g)continue;const b=PATCH[k][0],u=(x-X(b[0]))/(X(b[2])-X(b[0])),w=(z-Z(b[3]))/(Z(b[1])-Z(b[3]));if(u<0||w<0||u>=1||w>=1)continue;best=g.v[Math.floor(w*g.h)*g.w+Math.floor(u*g.w)];break}return best??-400};

// ---------- sea, sky, ship, track ----------
{const rings=70,seg=96,P=[0,0,0],I=[];for(let r=0;r<rings;r++){const d=.03*Math.pow(1.137,r);for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;P.push(Math.cos(a)*d,0,Math.sin(a)*d)}}
 for(let i=0;i<seg;i++)I.push(0,1+(i+1)%seg,1+i);for(let r=0;r<rings-1;r++)for(let i=0;i<seg;i++){const a=1+r*seg+i,b=1+r*seg+(i+1)%seg;I.push(a,b,a+seg,b,b+seg,a+seg)}
 var seaG=new T.BufferGeometry;seaG.setAttribute('position',new T.Float32BufferAttribute(P,3));seaG.setIndex(I)}
const B=PATCH.route[0],seaV=`uniform vec3 eye;uniform float level;varying vec3 vP;varying vec2 vD;void main(){vec3 p=position+vec3(eye.x,-level/1000.,eye.z);vP=p;vD=vec2((p.x-(${X(B[0]).toFixed(4)}))/${(X(B[2])-X(B[0])).toFixed(4)},1.-(p.z-(${Z(B[3]).toFixed(4)}))/${(Z(B[1])-Z(B[3])).toFixed(4)});${BENDV}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const skyM=new T.Mesh(new T.SphereGeometry(300,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:U,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',
 fragmentShader:`precision highp float;varying vec3 d;${SKY}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);vec3 c=sky(v);if(v.y>0.){vec2 p=v.xz/(v.y+.12)*1.3;float n=ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*9.)*.08;c=mix(c,mix(vec3(.72,.77,.83),vec3(.97,.98,.99),n),smoothstep(.42,.75,n)*smoothstep(0.,.10,v.y)*.8);}gl_FragColor=vec4(c,1.);}`}));
skyM.renderOrder=-2;skyM.frustumCulled=false;scene.add(skyM);
const bendMat=(col,extra='')=>new T.ShaderMaterial({uniforms:{...U,col:{value:new T.Color(col)}},side:T.DoubleSide,vertexShader:`uniform vec3 eye;uniform float level;attribute vec2 side;void main(){vec3 p=position;p.y=-level/1000.+.004;float w=distance(p.xz,eye.xz)*.0022+.004;p.xz+=side*w;${BENDV}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:'precision highp float;uniform vec3 col;void main(){gl_FragColor=vec4(col,1.);}'});
// ship position by time of day, in minutes; straight between recorded points
const TR=track.map(q=>({x:X(q[0]),z:Z(q[1]),t:q[2]}));
const posAt=t=>{let i=1;while(i<TR.length-1&&TR[i].t<t)i++;const a=TR[i-1],b=TR[i],f=Math.min(1,Math.max(0,(t-a.t)/(b.t-a.t||1)));return{x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f}};
const smooth=t=>{const o={x:0,z:0};for(const[k,w]of[[-1.2,.25],[0,.5],[1.2,.25]]){const p=posAt(Math.min(TR.at(-1).t,Math.max(TR[0].t,t+k)));o.x+=p.x*w;o.z+=p.z*w}return o};
{const P=[],S=[],I=[];const N=700,t0=TR[0].t,t1=TR.at(-1).t;for(let i=0;i<=N;i++){const t=t0+(t1-t0)*i/N,a=smooth(t-.3),b=smooth(t+.3),p=smooth(t),l=Math.hypot(b.x-a.x,b.z-a.z)||1,nx=-(b.z-a.z)/l,nz=(b.x-a.x)/l;P.push(p.x,0,p.z,p.x,0,p.z);S.push(nx,nz,-nx,-nz);if(i<N){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('side',new T.Float32BufferAttribute(S,2));G.setIndex(I);var line=new T.Mesh(G,bendMat('#ffffff'));line.frustumCulled=false;line.renderOrder=3;scene.add(line)}
const ferry=new T.Group;{const box=(w,h,l,x,y,z,c)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,l),new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);ferry.add(m)};
 const hull=new T.Shape([[-11,60],[11,60],[11,-52],[0,-80],[-11,-52]].map(q=>new T.Vector2(...q))),h=new T.Mesh(new T.ExtrudeGeometry(hull,{depth:12,bevelEnabled:false}),new T.MeshLambertMaterial({color:'#1a4f9c'}));h.rotation.x=Math.PI/2;h.position.y=12;ferry.add(h);
 box(20,9,98,0,16,8,'#f4f6f7');box(17,5,74,0,23,6,'#ffffff');box(19,4,10,0,27,-30,'#ffffff');box(6,10,10,-4,30,34,'#f2b632');box(6,10,10,4,30,34,'#f2b632');scene.add(ferry);
 const s=new T.DirectionalLight('#fff',2.2);s.position.copy(SUN);scene.add(s,new T.AmbientLight('#cfe0f0',1.5))}

// ---------- where the camera is ----------
const ship={x:0,z:0},spotT=spots.map(s=>s.t),look=spots.map(s=>({x:X(s.look[0]),z:Z(s.look[1])}));
let u=0,mode='deck',yaw=0,pitch=.05,fov=45,rad=14,tilt=.42,auto=true,playing=false,open=false,dirty=0,last=0,shown=-1,level=0,ready=false;
const ease=f=>f*f*(3-2*f),turn=(a,b,f)=>a+(((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*f;
const level0=()=>.05; // look a little up, so the land sits below the middle
const timeAt=v=>{const i=Math.min(spotT.length-2,Math.floor(v));return spotT[i]+(spotT[i+1]-spotT[i])*(v-i)};
const aim=()=>{const i=Math.min(spots.length-2,Math.floor(u)),f=ease(Math.min(1,Math.max(0,(u-i-.35)/.5))),az=k=>Math.atan2(look[k].x-ship.x,-(look[k].z-ship.z));if(auto){yaw=turn(az(i),az(i+1),f);const z=k=>spots[k].fov||45;if(mode==='deck')fov=z(i)+(z(i+1)-z(i))*f}};
const place=()=>{const p=smooth(timeAt(u));ship.x=p.x;ship.z=p.z;aim();near();const i=Math.round(u);if(i!==shown&&Math.abs(u-i)<.04){shown=i;onSpot(i)}onTime(u,timeAt(u))};
const v3=new T.Vector3,project=(x,y,z)=>{const e=U.eye.value,d=(x-e.x)**2+(z-e.z)**2;v3.set(x,y-d*BEND,z).project(cam);return v3.z<1&&v3.z>-1?[(v3.x*.5+.5)*root.clientWidth,(.5-v3.y*.5)*root.clientHeight,Math.sqrt(d)]:null};
const seen=(x,y,z)=>{const e=U.eye.value,n=60;for(let i=2;i<n-1;i++){const f=i/n,px=e.x+(x-e.x)*f,pz=e.z+(z-e.z)*f,D=(x-e.x)**2+(z-e.z)**2,py=e.y+(y-D*BEND-e.y)*f,g=Math.max(ground(px,pz),-level)/1000-D*f*f*BEND;if(g>py+.004)return false}return true};
const tags=[...NAMES.map(([t,a,b])=>({t,x:X(a),z:Z(b)})),...spots.map((s,i)=>({i,...smooth(s.t)}))].map(o=>{const e=document.createElement(o.i==null?'div':'button');e.className=o.i==null?'n':'k';e.textContent=o.t??o.i+1;if(o.i!=null){e.setAttribute('aria-label','Go to place '+(o.i+1));e.onclick=()=>api.goto(o.i,true)}lab.append(e);return{...o,e}});
function draw(now){dirty=0;if(!open)return;const dt=Math.min(.4,(now-last)/1000||0);last=now;if(playing){u=Math.min(spots.length-1,u+dt/9);place();if(u>=spots.length-1)api.play(false)}
 const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const s=R.getSize(new T.Vector2);if(s.x!==w||s.y!==h)R.setSize(w,h,false);
 U.time.value+=dt;U.level.value=level;const e=U.eye.value,lv=-level/1000,floor=Math.max(lv,ground(ship.x,ship.z)/1000);cam.aspect=w/h;
 const dx=Math.sin(yaw),dz=-Math.cos(yaw);
 if(mode==='deck'){e.set(ship.x,floor+.024,ship.z);cam.fov=w<h?Math.min(75,fov*.95):fov;cam.position.copy(e);cam.lookAt(e.x+dx*Math.cos(pitch),e.y+Math.sin(pitch),e.z+dz*Math.cos(pitch))}
 else{const c=Math.cos(tilt)*rad;e.set(ship.x-dx*c,floor+Math.sin(tilt)*rad,ship.z-dz*c);e.y=Math.max(e.y,ground(e.x,e.z)/1000+.12);cam.fov=45;cam.position.copy(e);cam.lookAt(ship.x+dx*rad*.25,floor-(rad*rad*1.5)*BEND,ship.z+dz*rad*.25)}
 cam.near=mode==='deck'?.02:Math.max(.03,rad*.02);cam.updateProjectionMatrix();cam.updateMatrixWorld();
 line.visible=ferry.visible=mode!=='deck';if(ferry.visible){const a=smooth(timeAt(u)-.4),b=smooth(timeAt(u)+.4),d=rad,k=Math.max(1,d*.55)/1000;ferry.scale.setScalar(k);ferry.position.set(ship.x,floor-((ship.x-e.x)**2+(ship.z-e.z)**2)*BEND,ship.z);if(a.x!==b.x||a.z!==b.z)ferry.rotation.y=Math.atan2(-(b.x-a.x),-(b.z-a.z))}
 R.render(scene,cam);
 const used=[],far=mode==='deck'?45:Math.max(30,rad*3.2);
 for(const o of[...tags].sort((a,b)=>(b.i!=null)-(a.i!=null))){let ok=false,p;const y=o.i==null?Math.max(ground(o.x,o.z),-level)/1000+(mode==='deck'?.03:.05):lv+.01;if(!(o.i!=null&&mode==='deck'))p=project(o.x,y,o.z);
  if(p&&p[0]>10&&p[0]<w-10&&p[1]>12&&p[1]<h-60&&p[2]<far&&p[2]>.4){const hw=o.i==null?(o.w||=o.e.offsetWidth)/2+4:14,b=[p[0]-hw,p[1]-(o.i==null?26:14),p[0]+hw,p[1]+(o.i==null?0:14)];ok=!used.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1])&&seen(o.x,y+.01,o.z);if(ok)used.push(b)}
  o.e.style.visibility=ok?'visible':'hidden';if(ok)o.e.style.transform=`translate(${p[0]}px,${p[1]}px)`;if(ok&&o.i!=null&&Math.hypot(o.x-ship.x,o.z-ship.z)<rad*.05)o.e.style.transform=`translate(${p[0]}px,${p[1]-34}px)`;if(o.i!=null)o.e.setAttribute('aria-current',o.i===shown)}
 if(playing)paint()}
const paint=()=>{if(open)dirty||=requestAnimationFrame(draw)};

// ---------- hands ----------
const pt=new Map,zoom=f=>{if(mode==='deck')fov=Math.min(75,Math.max(6,fov/f));else rad=Math.min(90,Math.max(1.5,rad/f));auto=false;paint()};
root.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target.closest('button'))return;try{root.setPointerCapture(e.pointerId)}catch{}pt.set(e.pointerId,[e.clientX,e.clientY])});
root.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;e.stopPropagation();const p=[e.clientX,e.clientY];
 if(pt.size===2){const q=[...pt].find(([i])=>i!==e.pointerId)[1],a=Math.hypot(p[0]-q[0],p[1]-q[1]),b=Math.hypot(o[0]-q[0],o[1]-q[1]);if(b>0)zoom(a/b)}
 else{auto=false;const k=mode==='deck'?fov/57.3/root.clientHeight:.005,dx=p[0]-o[0],dy=p[1]-o[1];if(mode==='deck'){yaw-=dx*k;pitch=Math.min(.9,Math.max(-.5,pitch+dy*k))}else{yaw-=dx*k;tilt=Math.min(1.45,Math.max(.06,tilt+dy*k))}}
 pt.set(e.pointerId,p);paint()});
for(const t of['pointerup','pointercancel'])root.addEventListener(t,e=>pt.delete(e.pointerId));
root.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0014)))},{passive:false});
root.addEventListener('keydown',e=>{if(e.target!==root)return;const s=mode==='deck'?fov/57.3*.12:.12;if(e.key==='ArrowLeft')yaw-=s;else if(e.key==='ArrowRight')yaw+=s;else if(e.key==='ArrowUp')mode==='deck'?pitch=Math.min(.9,pitch+s):tilt=Math.min(1.45,tilt+s);else if(e.key==='ArrowDown')mode==='deck'?pitch=Math.max(-.5,pitch-s):tilt=Math.max(.06,tilt-s);else if(e.key==='+'||e.key==='=')return zoom(1.25);else if(e.key==='-')return zoom(.8);else return;e.preventDefault();e.stopPropagation();auto=false;paint()});
const size3=new ResizeObserver(()=>paint());size3.observe(root);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();wait.hidden=false;wait.textContent='The 3D view stopped. Reload the page to bring it back.'});

const api={
 async open(i){open=true;root.hidden=false;if(!ready){wait.hidden=false;try{const[,d]=await Promise.all([patch('route'),tex('img/route-depth.png')]);const m=new T.Mesh(seaG,new T.ShaderMaterial({vertexShader:seaV,fragmentShader:seaFS,uniforms:{...U,deep:{value:d}},transparent:true}));m.frustumCulled=false;m.renderOrder=2;scene.add(m);ready=true}catch(e){wait.textContent='The 3D coast did not load. Choose another view, then try again.';return}}
  api.goto(i);await Promise.all(Object.values(live).map(o=>o.p));wait.hidden=true;paint()},
 close(){open=false;api.play(false);root.hidden=true},
 goto(i,tell){api.play(false);u=i;shown=tell?-1:i;auto=true;pitch=level0();place();paint()},
 slide(v){api.play(false);u=v;auto=true;place();paint()},
 play(on=!playing){on=on&&open;if(on&&u>=spots.length-1)u=0;playing=on;if(on){auto=true;pitch=level0();last=performance.now()}api.onplay?.(on);paint()},
 mode(m){mode=m;auto=true;if(m==='deck')fov=45;place();paint()},
 level(v){level=v;paint()},zoom,busy:()=>Object.values(live).some(o=>!o.m),
 isOpen:()=>open};
return api};
