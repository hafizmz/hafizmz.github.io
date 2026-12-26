// The Bronze Age eruption of Santorini in 3D, true scale. Units are kilometres: x east, y up, z south, centred on the vent.
// Ground: real heights and depths, with the older island and the dry caldera rebuilt from them (before, dry, flooded, today .png).
// Computed here in the browser: how far the ash falls (settling in a wind) and how the waves cross the real sea floor.
window.Eruption=function({stage,onStage,onTime}){
const T=THREE,LON0=25.392,LAT0=36.413,KX=111.32*Math.cos(LAT0*Math.PI/180),merc=p=>Math.log(Math.tan(Math.PI/4+p*Math.PI/360)),M0=merc(LAT0);
const X=l=>(l-LON0)*KX,Z=p=>-(merc(p)-M0)*180/Math.PI*KX;
const small=Math.min(innerWidth,innerHeight)<600,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IB=[25.30,36.32,25.50,36.49],RB=[22,34.8,27.5,39.3];
const box=b=>[X(b[0]),Z(b[3]),X(b[2]),Z(b[1])],I4=box(IB),R4=box(RB);
const SECS=[6,9,18,10,11,16,18,14,9],N=SECS.length,START=SECS.map((_,i)=>SECS.slice(0,i).reduce((a,b)=>a+b,0)),TOTAL=SECS.reduce((a,b)=>a+b,0);

// ---------- page parts ----------
const root=document.createElement('div');root.id='er';root.className='s3';root.tabIndex=0;root.setAttribute('role','application');root.setAttribute('aria-label','Eruption in 3D. Drag to look around, scroll or pinch to zoom, arrow keys also work.');
root.innerHTML='<canvas></canvas><div class="lab"></div><div class="wait" role="status">Loading the eruption</div>';stage.append(root);
const cv=root.firstChild,lab=root.children[1],wait=root.lastChild;
const R=new T.WebGLRenderer({canvas:cv,antialias:false});R.outputColorSpace=T.LinearSRGBColorSpace;R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.25:1.5));
const scene=new T.Scene,cam=new T.PerspectiveCamera(42,1,.1,1200),SUN=new T.Vector3(-.62,.5,.6).normalize();
const V2=(x=0,y=0)=>new T.Vector2(x,y),f1=v=>({value:v});
const U={eye:f1(new T.Vector3),sun:f1(SUN),time:f1(0),w:f1(new T.Vector4(1,0,0,0)),cone:f1(0),ash:f1(0),old:f1(1),inner:f1(0),dry:f1(0),dim:f1(1),wave:f1(0),wmix:f1(0),bands:f1(0),
 ht:f1(null),pit:f1(null),pic:f1(null),reg:f1(null),fall:f1(null),e0:f1(null),e1:f1(null),
 col:f1(0),top:f1(1),umb:f1(1),umbD:f1(0),roofY:f1(20),flow:f1(0),flowD:f1(0),back:f1(0),steam:f1(0),glow:f1(0),puff:f1(0)};
const BOX=n=>v=>`const vec4 ${n}=vec4(${v.map(q=>q.toFixed(4)).join(',')});`;
const COMMON=BOX('IB')(I4)+BOX('RB')(R4)+`
uniform vec3 eye,sun;uniform float time,cone,ash,old,inner,dry,dim,wave,wmix,bands;uniform vec4 w;uniform sampler2D ht,pit,pic,reg,fall,e0,e1;
vec2 iuv(vec2 p){return vec2((p.x-IB.x)/(IB.z-IB.x),(p.y-IB.y)/(IB.w-IB.y));}
vec2 ruv(vec2 p){return vec2((p.x-RB.x)/(RB.z-RB.x),(p.y-RB.y)/(RB.w-RB.y));}
bool inI(vec2 u){return u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.;}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float hgt(vec2 u){vec4 q=texture2D(ht,u);float a=q.x,r=length(vec2((u.x-.46)*(IB.z-IB.x),(u.y-.455)*(IB.w-IB.y)));
 float c=max(130.*exp(-pow((r-1.5)/.62,2.))-20.,-60.);a=mix(a,max(c,min(a,-20.)),cone*smoothstep(2.9,2.1,r));return dot(w,vec4(a,q.yzw))/1000.;}
vec3 sky(vec3 d){float t=clamp(d.y,0.,1.);return mix(vec3(.80,.86,.90),vec3(.27,.48,.72),pow(t,.5))*dim;}
float rim(vec2 u){vec2 q=min(u,1.-u);return smoothstep(0.,.07,min(q.x,q.y));}
vec3 haze(vec3 c,vec3 v,float d,float k){v.y=max(v.y,0.);return mix(c,sky(v)*vec3(.94,.97,1.),(1.-exp(-d/k))*.8);}
`;
// ---------- ground ----------
const islandM=new T.ShaderMaterial({uniforms:U,vertexShader:COMMON+`varying vec3 vP;varying vec2 vU;void main(){vU=uv;vec3 p=position;p.y=hgt(uv);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:'precision highp float;'+COMMON+`varying vec3 vP;varying vec2 vU;void main(){
 vec2 e=vec2(1./620.,1./655.);float a=hgt(vU-vec2(e.x,0.)),b=hgt(vU+vec2(e.x,0.)),c0=hgt(vU-vec2(0.,e.y)),d0=hgt(vU+vec2(0.,e.y));float cx=(IB.z-IB.x)*e.x*2.,cz=(IB.w-IB.y)*e.y*2.;
 vec3 n=normalize(vec3((a-b)/cx,1.,(c0-d0)/cz));float H=vP.y*1000.,st=1.-n.y;float n1=ns(vP.xz*4.)*.5+ns(vP.xz*13.)*.3+ns(vP.xz*41.)*.2;
 vec3 now=texture2D(pic,vU).rgb;float lum=max(now.r,max(now.g,now.b));vec3 rock=mix(vec3(.45,.37,.29),vec3(.62,.53,.42),n1);now=mix(rock,now,smoothstep(.16,.30,lum));
 float n2=ns(vP.xz*2.3+9.)*.5+ns(vP.xz*7.+3.)*.3+ns(vP.xz*23.)*.2;vec3 was=mix(vec3(.45,.44,.28),vec3(.58,.51,.36),smoothstep(.3,.75,n1));was=mix(was,vec3(.38,.41,.25),smoothstep(.40,.75,n2)*.8);
 float r=length(vP.xz);was=mix(was,mix(vec3(.23,.21,.20),vec3(.36,.32,.29),n1),smoothstep(2.6,1.9,r)); // the dark lava island
 vec3 c=mix(now,was,old);
 float bnd=ns(vec2(H*.06+ns(vP.xz*3.)*1.5,ns(vP.xz*1.2)*2.));vec3 cliff=mix(vec3(.22,.14,.13),vec3(.52,.35,.29),bnd);c=mix(c,cliff,smoothstep(.10,.32,st));
 vec3 pale=mix(vec3(.80,.75,.69),vec3(.90,.87,.83),n1);c=mix(c,pale,ash*mix(.95,.45,smoothstep(.12,.45,st)));
 vec3 bed=mix(vec3(.55,.52,.42),vec3(.30,.32,.32),clamp(-H/300.,0.,1.))*(.85+.3*n1);bed=mix(bed,vec3(.36,.29,.26)*(.8+.5*n1),dry*.8);c=mix(c,bed,smoothstep(1.,-3.,H));
 c*=(.42+.80*max(0.,dot(n,sun)))*mix(.55,1.,dim);
 float d=distance(vP,eye);gl_FragColor=vec4(haze(c,normalize(vP-eye),d,170.),1.);}`});
const ashMix=`float th=texture2D(fall,ruv(vP.xz)).r;float lg=log2(max(th,1e-5))/3.3219;float cov=ash*smoothstep(-3.2,-.8,lg);`;
const bandL=`if(bands>.01){float q=lg,f=fwidth(q);float l=0.;for(int i=0;i<3;i++){l=max(l,1.-smoothstep(1.,2.2,abs(q+float(i))/max(f,1e-5)));}c=mix(c,vec3(1.,.87,.62),l*bands*.9);}`;
const regionM=new T.ShaderMaterial({uniforms:U,vertexShader:COMMON+`varying vec3 vP;varying vec2 vU;attribute vec3 nor;varying vec3 vN;void main(){vU=uv;vN=nor;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:'precision highp float;'+COMMON+`varying vec3 vP;varying vec2 vU;varying vec3 vN;void main(){if(inI(iuv(vP.xz)))discard;vec3 c=texture2D(reg,vU).rgb;${ashMix}
 c=mix(c,vec3(.84,.80,.74),cov*.85);c*=.62+.55*max(0.,dot(normalize(vN),sun));${bandL}c*=mix(.6,1.,dim);c=mix(sky(vec3(0.,.02,0.))*vec3(.94,.97,1.),c,rim(vU));gl_FragColor=vec4(haze(c,normalize(vP-eye),distance(vP,eye),420.),1.);}`});
const seaBody=`
 float wv(vec2 p){return ns(p*vec2(3.8,6.)+time*vec2(.25,.4))*.5+ns(p*vec2(12.,17.)-time*vec2(.5,.35))*.35+ns(p*vec2(38.,50.)+time)*.2;}
 vec3 water(vec3 P,vec3 body,float foam){float d=distance(P,eye),e=.01+d*.004;float a=wv(P.xz),k=.10/(1.+d*.04);vec3 n=normalize(vec3((a-wv(P.xz+vec2(e,0)))*k/e*.05,1.,(a-wv(P.xz+vec2(0,e)))*k/e*.05));
 vec3 v=normalize(P-eye);float f=.03+.97*pow(1.-max(0.,dot(-v,n)),5.);vec3 r=reflect(v,n);r.y=abs(r.y);vec3 c=mix(body*mix(.6,1.,dim),sky(r)*.85,min(f,.6));c+=vec3(1.,.94,.82)*pow(max(0.,dot(r,sun)),60.)*.3*dim;return mix(c,vec3(.93,.96,.97)*mix(.7,1.,dim),foam);}`;
const seaM=new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
fragmentShader:'precision highp float;'+COMMON+seaBody+`
 float eta(vec2 u){return mix(texture2D(e0,u).r,texture2D(e1,u).r,wmix)-.5019608;}
 varying vec3 vP;void main(){vec2 i=iuv(vP.xz);bool in_=inI(i);if(in_&&dry>.5&&texture2D(pit,i).r>.5)discard;
 vec2 u=ruv(vP.xz);vec3 body=inI(u)?texture2D(reg,u).rgb:vec3(.016,.086,.157);float dep=200.;
 if(in_){dep=-hgt(i)*1000.;vec3 bb=mix(vec3(.30,.60,.64),vec3(.14,.41,.52),smoothstep(0.,40.,dep));bb=mix(bb,vec3(.09,.32,.445),smoothstep(30.,130.,dep));bb=mix(bb,vec3(.059,.243,.361),smoothstep(120.,300.,dep));body=mix(bb,body,smoothstep(.12,.0,min(min(i.x,1.-i.x),min(i.y,1.-i.y))));}
 float foam=in_?smoothstep(5.,0.,dep)*.35:0.;float s=0.;
 if(wave>.01&&inI(u)){float q=eta(u);vec2 e=vec2(1./330.,0.);vec2 g=vec2(eta(u-e.xy)-eta(u+e.xy),eta(u-e.yx)-eta(u+e.yx));s=(g.x*sun.x+g.y*sun.z)*3.*wave;float m=q*3.6;body=mix(body,m>0.?vec3(.62,.92,.96):vec3(.0,.03,.10),clamp(abs(m),0.,.8)*wave);foam+=smoothstep(.14,.40,q)*wave*.5;}
 vec3 c=water(vP,body,foam);c+=s*wave*.6;${ashMix}c=mix(c,vec3(.66,.64,.60)*mix(.6,1.,dim),cov*.42);${bandL}
 c=mix(sky(vec3(0.,.02,0.))*vec3(.94,.97,1.),c,rim(u));gl_FragColor=vec4(haze(c,normalize(vP-eye),distance(vP,eye),420.),1.);}`});
const poolM=new T.ShaderMaterial({uniforms:U,vertexShader:'uniform float inner;varying vec3 vP;void main(){vP=vec3(position.x,inner,position.z);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}',
fragmentShader:'precision highp float;'+COMMON+seaBody+`varying vec3 vP;void main(){vec2 i=iuv(vP.xz);if(!inI(i)||texture2D(pit,i).r<.5)discard;float dep=(inner-hgt(i))*1000.;if(dep<0.)discard;
 vec2 q=vP.xz-vec2(${X(25.366).toFixed(2)},${Z(36.462).toFixed(2)});float far=length(q),churn=smoothstep(5.5,.5,far+ns(vP.xz*3.+time*vec2(.6,1.1))*3.)*smoothstep(-.0,-.03,inner);
 vec3 c=water(vP,mix(vec3(.30,.42,.42),vec3(.06,.22,.30),smoothstep(0.,120.,dep)),clamp(churn*(.55+.6*ns(vP.xz*9.-time*2.))+smoothstep(6.,0.,dep)*.4,0.,1.));gl_FragColor=vec4(haze(c,normalize(vP-eye),distance(vP,eye),170.),1.);}`});
const skyMesh=new T.Mesh(new T.SphereGeometry(1000,24,12),new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}',fragmentShader:'precision highp float;'+COMMON+'varying vec3 d;void main(){gl_FragColor=vec4(sky(normalize(d)),1.);}'}));
skyMesh.renderOrder=-2;skyMesh.frustumCulled=false;scene.add(skyMesh);
const add=(g,m)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;scene.add(o);return o};
const flat=(b,W,H)=>{const P=new Float32Array(W*H*3),Q=new Float32Array(W*H*2),I=new Uint32Array((W-1)*(H-1)*6);let q=0;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,u=(i+.5)/W,v=(j+.5)/H;P[k*3]=b[0]+u*(b[2]-b[0]);P[k*3+2]=b[1]+v*(b[3]-b[1]);Q[k*2]=u;Q[k*2+1]=v;if(i<W-1&&j<H-1){I[q++]=k;I[q++]=k+W;I[q++]=k+1;I[q++]=k+1;I[q++]=k+W;I[q++]=k+W+1}}const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(Q,2));g.setIndex(new T.BufferAttribute(I,1));return g};
const sheet=()=>{const P=[0,0,0],I=[],seg=72,rings=46;for(let r=0;r<rings;r++){const d=1.5*Math.pow(1.152,r);for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;P.push(Math.cos(a)*d,0,Math.sin(a)*d)}}
 for(let i=0;i<seg;i++)I.push(0,1+(i+1)%seg,1+i);for(let r=0;r<rings-1;r++)for(let i=0;i<seg;i++){const a=1+r*seg+i,b=1+r*seg+(i+1)%seg;I.push(a,b,a+seg,b,b+seg,a+seg)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);return g};
const rect=(b,y=0)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([b[0],y,b[1],b[2],y,b[1],b[0],y,b[3],b[2],y,b[3]],3));g.setIndex([0,2,1,1,2,3]);return g};

// ---------- loading ----------
const img=src=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);ok({w:i.width,h:i.height,d:g.getImageData(0,0,i.width,i.height).data})};i.onerror=no;i.src=src});
const picture=src=>new Promise((ok,no)=>new T.TextureLoader().load(src,t=>{t.flipY=false;t.colorSpace=T.NoColorSpace;t.anisotropy=8;ok(t)},undefined,no));
const data=(a,w,h,fmt,type,lin=true)=>{const t=new T.DataTexture(a,w,h,fmt,type);t.minFilter=t.magFilter=lin?T.LinearFilter:T.NearestFilter;t.needsUpdate=true;return t};
let iso=null,regH=null; // heights kept for labels, camera and waves
async function load(){const[b,d,f,t,g,p1,p2]=await Promise.all([...['before','dry','flooded','today','region'].map(n=>img(`sim/${n}.png`)),picture('img/santorini.jpg'),picture('sim/region.jpg')]);
 const n=b.w*b.h,A=new Uint16Array(n*4),P=new Uint8Array(n),half=T.DataUtils.toHalfFloat;iso={w:b.w,h:b.h,v:[b,d,f,t].map(()=>new Float32Array(n))};
 [b,d,f,t].forEach((q,c)=>{for(let k=0;k<n;k++){const v=(q.d[k*4]*256+q.d[k*4+1])/32-400;iso.v[c][k]=v;A[k*4+c]=half(v)}});for(let k=0;k<n;k++)P[k]=d.d[k*4+2];
 U.ht.value=data(A,b.w,b.h,T.RGBAFormat,T.HalfFloatType);U.pit.value=data(P,b.w,b.h,T.RedFormat,T.UnsignedByteType);U.pit.value.unpackAlignment=1;U.pic.value=p1;U.reg.value=p2;
 regH={w:g.w,h:g.h,v:new Float32Array(g.w*g.h)};for(let k=0;k<regH.v.length;k++)regH.v[k]=(g.d[k*4]*256+g.d[k*4+1])/8-4000;
 const s=small?2:1;add(flat(I4,Math.floor(b.w/s),Math.floor(b.h/s)),islandM);
 const q=small?3:2,W=Math.floor(g.w/q),H=Math.floor(g.h/q),G=flat(R4,W,H),Y=G.attributes.position,Nn=new Float32Array(W*H*3),at=(i,j)=>{i=Math.min(W-1,Math.max(0,i));j=Math.min(H-1,Math.max(0,j));let m=0;for(let y=0;y<q;y++)for(let x=0;x<q;x++)m+=regH.v[(j*q+y)*g.w+i*q+x];return m/q/q/1000},cl=(R4[2]-R4[0])/W,v=new T.Vector3;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;Y.setY(k,at(i,j));v.set((at(i-1,j)-at(i+1,j))/(2*cl)*4,1,(at(i,j-1)-at(i,j+1))/(2*cl)*4).normalize();Nn.set([v.x,v.y,v.z],k*3)}
 G.setAttribute('nor',new T.BufferAttribute(Nn,3));add(G,regionM);
 add(sheet(),seaM);const pool=add(rect(I4),poolM);pool.onBeforeRender=()=>{};scene.userData.pool=pool;
 ashfall();waves()}

// ---------- ash fall: grains leave the cloud at many heights, settle at their own speed and drift with the wind ----------
const WIND=[Math.sin(112*Math.PI/180),-Math.cos(112*Math.PI/180)]; // blowing to the east-south-east, as the pumice shows
const windAt=z=>z<11?4+z*1.55:Math.max(5,21-(z-11)*1.1); // m/s
let fallAt=()=>0;
function ashfall(){const S=small?110:200,a=new Float32Array(S*S),cw=(R4[2]-R4[0])/S,ch=(R4[3]-R4[1])/S;
 // settling speed near the ground (m/s) and share of the ash
 for(const[vs,share]of[[14,.10],[8,.12],[4.5,.14],[2.4,.16],[1.2,.17],[.6,.16],[.3,.15]])for(const[z0,part]of[[9,.10],[16,.15],[23,.30],[28,.30],[32,.15]]){
  let dx=0,t=0;for(let z=z0;z>0;z-=.5){const v=vs*Math.exp(z/(vs>3?16:24)),dt=500/v;t+=dt;dx+=windAt(z)*dt/1000}
  const s=Math.sqrt((z0>20?31:9)**2+(t*.0040)**2),cx=WIND[0]*dx,cz=WIND[1]*dx,amp=55*share*part/(2*Math.PI*s*s)*1000; // 55 km3 of loose ash, metres thick
  if(cx-4*s>R4[2])continue;for(let j=0;j<S;j++){const z=R4[1]+(j+.5)*ch-cz;for(let i=0;i<S;i++){const x=R4[0]+(i+.5)*cw-cx,r=(x*x+z*z)/(2*s*s);if(r<12)a[j*S+i]+=amp*Math.exp(-r)}}}
 fallAt=(x,z)=>a[Math.min(S-1,Math.max(0,Math.floor((z-R4[1])/ch)))*S+Math.min(S-1,Math.max(0,Math.floor((x-R4[0])/cw)))];
 const h=new Uint16Array(S*S);for(let k=0;k<h.length;k++)h[k]=T.DataUtils.toHalfFloat(a[k]);U.fall.value=data(h,S,S,T.RedFormat,T.HalfFloatType)}

// ---------- waves: linear shallow water on the real depths; the source is the flows pushing into the sea around the island ----------
const MIN=70,EVERY=40;let frames=[],arrive={},wmax=1;
const PLACES=[['Ios',25.26,36.70],['Anafi',25.79,36.33],['Folegandros',24.95,36.59],['Naxos',25.36,37.10],['Milos',24.52,36.66],['Astypalaia',26.33,36.52],['Amnisos, Crete',25.20,35.36],['Palaikastro, Crete',26.29,35.21],['Kos',26.95,36.72],['Kythera',23.10,36.22],['Attica',23.95,37.62]];
function waves(){const q=2,W=Math.floor(regH.w/q),H=Math.floor(regH.h/q),n=W*H,D=new Float32Array(n),eta=new Float32Array(n),u=new Float32Array(n),v=new Float32Array(n),src=new Float32Array(n),damp=new Float32Array(n);
 const cw=(R4[2]-R4[0])/W,ch=(R4[3]-R4[1])/H,dx=cw*1000,g=9.81;let dmax=0;
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;let m=0;for(let y=0;y<q;y++)for(let x=0;x<q;x++)m+=regH.v[(j*q+y)*regH.w+i*q+x];m/=q*q;const X0=R4[0]+(i+.5)*cw,Z0=R4[1]+(j+.5)*ch,r=Math.hypot(X0,Z0);
  D[k]=m<-4?-m:0;if(r<6.5)D[k]=0;dmax=Math.max(dmax,D[k]);src[k]=D[k]&&r<13?Math.exp(-(((r-9)/2)**2)):0;const e=Math.min(i,j,W-1-i,H-1-j);damp[k]=e<14?1-.10*((14-e)/14)**2:1}
 const dt=.45*dx/Math.sqrt(g*dmax),steps=Math.ceil(MIN*60/dt),per=Math.max(1,Math.round(EVERY/dt));let s=0;
 const probe=PLACES.map(([t,a,b])=>{let bi=0,bd=1e9;const px=X(a),pz=Z(b);for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(D[j*W+i]>0){const d=Math.hypot(R4[0]+(i+.5)*cw-px,R4[1]+(j+.5)*ch-pz);if(d<bd){bd=d;bi=j*W+i}}return{t,k:bi,x:px,z:pz}});
 const kx=g*dt/dx,kc=dt/dx;
 const step=()=>{const t=s*dt;if(t<180){const a=Math.sin(Math.PI*t/180)**2*dt/90;for(let k=0;k<n;k++)if(src[k])eta[k]+=src[k]*a}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;if(!D[k])continue;if(i<W-1&&D[k+1])u[k]-=kx*(eta[k+1]-eta[k]);if(j<H-1&&D[k+W])v[k]-=kx*(eta[k+W]-eta[k])}
  for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const k=j*W+i,d=D[k];if(!d)continue;
   const fe=D[k+1]?u[k]*(d+D[k+1])*.5:0,fw=D[k-1]?u[k-1]*(d+D[k-1])*.5:0,fs=D[k+W]?v[k]*(d+D[k+W])*.5:0,fn=D[k-W]?v[k-W]*(d+D[k-W])*.5:0;eta[k]=(eta[k]-kc*(fe-fw+fs-fn))*damp[k]}
  for(const p of probe)if(arrive[p.t]==null&&t>60&&Math.abs(eta[p.k])>.012)arrive[p.t]=t/60;s++};
 const run=()=>{const t0=performance.now();while(s<steps&&performance.now()-t0<(small?10:14)){if(s%per===0){const a=new Uint8Array(n),b=1+s*dt/900;for(let k=0;k<n;k++){const e=eta[k]*b;a[k]=128+Math.max(-127,Math.min(127,Math.sign(e)*Math.pow(Math.abs(e)*1.6,.72)*127))}const x=data(a,W,H,T.RedFormat,T.UnsignedByteType);x.unpackAlignment=1;frames.push(x)}step()}
  if(s<steps)setTimeout(run,open?16:60);else paint()};
 waves.per=per*dt/60;run()}

// ---------- the cloud: density worked out along each line of sight ----------
const NS=small?32:48,noise=(()=>{const a=new Uint8Array(NS**3),rnd=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
 const lat=n=>{const g=Float32Array.from({length:n**3},rnd);return(x,y,z)=>{x*=n;y*=n;z*=n;const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),q=(a,b,c)=>g[((c%n)*n+(b%n))*n+(a%n)],m=(a,b,t)=>a+(b-a)*t;return m(m(m(q(i,j,k),q(i+1,j,k),u),m(q(i,j+1,k),q(i+1,j+1,k),u),v),m(m(q(i,j,k+1),q(i+1,j,k+1),u),m(q(i,j+1,k+1),q(i+1,j+1,k+1),u),v),w)}};
 const o=[lat(4),lat(8),lat(16)],wt=[.5,.3,.2];let p=0;for(let z=0;z<NS;z++)for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){let v=0;for(let q=0;q<3;q++)v+=o[q](x/NS,y/NS,z/NS)*wt[q];a[p++]=Math.max(0,Math.min(255,(v-.5)*2.1*127+128))}
 const t=new T.Data3DTexture(a,NS,NS,NS);t.format=T.RedFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();
let A=null,C=null;const quad=new T.PlaneGeometry(2,2),qcam=new T.Camera,QV='varying vec2 vQ;void main(){vQ=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const cloudU={...U,nz:f1(noise),dep:f1(null),inv:f1(new T.Matrix4)};
const cloudM=new T.ShaderMaterial({uniforms:cloudU,vertexShader:QV,depthTest:false,depthWrite:false,fragmentShader:`precision highp float;precision highp sampler3D;`+COMMON+`uniform sampler3D nz;uniform sampler2D dep;uniform mat4 inv;varying vec2 vQ;
uniform float col,top,umb,umbD,roofY,flow,flowD,back,steam,glow,puff;const vec2 WD=vec2(${WIND[0].toFixed(4)},${WIND[1].toFixed(4)});
float n3(vec3 p){return texture(nz,p).r;}
float column(vec3 p,float lod){float y=p.y;if(y<0.||y>top*1.06)return 0.;vec2 c=WD*pow(y/30.,2.)*7.;
 float yu=top*.74,up=clamp((y-yu)/(top*1.06-yu),0.,1.);float rad=puff>.5?(.5+.26*y)*mix(1.,1.5,smoothstep(top*.3,top*.8,y))*sqrt(max(0.,1.-pow(y/(top*1.06),4.))):(.55+.10*y+.0045*y*y)*sqrt(max(0.,1.-up*up));float d=length(p.xz-c);
 if(rad<.02||d>rad*1.9)return 0.;float big=smoothstep(1.5,5.,rad);float a=n3(vec3(p.xz*mix(.20,.055,big),y*mix(.17,.05,big)-time*.035)),b=n3(vec3(p.xz*.19+3.,y*.16-time*.10)),e=n3(vec3(p.xz*.55,y*.5-time*.28));float q=d/rad+(a-.5)*1.0+(b-.5)*mix(.5,.95,big)+(e-.5)*.42*lod;return smoothstep(1.02,.74,q)*col*(3.4/(1.+rad*.25));}
float roof(vec3 p,float lod){vec2 o=p.xz-WD*umb*.30;float y=p.y,r=length(o),y0=roofY,th=1.5+.028*min(r,60.);vec2 od=normalize(o+.001);float a=n3(vec3(o*.011,y*.03+time*.004)),b=n3(vec3(o*.034-od*time*.010,y*.07)),cc=n3(vec3(o*.10-od*time*.02,y*.16));
 float e=r/umb+(a-.5)*.55+(b-.5)*.35+(cc-.5)*.16*lod;float k=exp(-pow((y-y0-(b-.5)*5.-(cc-.5)*2.4*lod)/th,2.));return (k*(.62/(1.+r*.016))*smoothstep(1.,.70,e)+.0022*smoothstep(1.,.3,e)*smoothstep(y0,y0*.4,y)*smoothstep(-.1,.7,dot(od,WD))*(.4+b))*umbD;}
float low(vec3 p){float s=0.;vec2 q=p.xz;float r=length(q);
 if(flowD>.01&&r<flow*1.35+1.){float g=0.;vec2 i=iuv(q);if(inI(i))g=max(0.,hgt(i));float y=p.y-g;if(y>-.05){vec2 dir=q/max(r,.01);float a=n3(vec3(q*.075-dir*time*.030,p.y*.12-time*.03)),b=n3(vec3(q*.30-dir*time*.10,p.y*.55-time*.12));
  float e=(r-flow)+(a-.5)*flow*.55+(b-.5)*1.6;float H=.22+.95*exp(-pow((e+1.6)/2.2,2.))+.35*a+min(flow,24.)*.022;H*=1.-.75*smoothstep(.2,.5,g);
  s+=smoothstep(.4,-.7,e)*smoothstep(H*1.15,H*.25,y+(b-.5)*H*.9)*flowD*2.6*smoothstep(back-1.5,back+1.5,r+(a-.5)*3.);}}
 if(steam>.01){vec2 o=q-vec2(${X(25.368).toFixed(2)},${Z(36.458).toFixed(2)});float d=length(o-WD*p.y*.8),b=n3(vec3(q*.35,p.y*.4-time*.10)),rr=.7+p.y*.55;s+=steam*smoothstep(1.,.3,d/rr+(b-.5)*1.1)*smoothstep(3.4,.4,p.y+(b-.5))*1.1;}
 return s;}
vec4 march(vec3 o,vec3 v,float t0,float t1,int n,int kind,float j,vec4 acc){bool hi=kind>0;float dt=(t1-t0)/float(n);if(dt<=0.)return acc;float t=t0+dt*j;
 for(int i=0;i<72;i++){if(i>=n||acc.a>.985)break;vec3 p=o+v*t;float s=kind==0?low(p):kind==1?column(p,1.):roof(p,1.);if(s>.004){
   float L=kind==0?.35:kind==1?.5+.07*p.y:2.2;vec3 pl=p+sun*L;float s2=kind==0?low(pl):kind==1?column(pl,0.):roof(pl,0.);float li=hi?exp(-min(s2,1.6)*1.0)*.85+.15*exp(-max(0.,s2-s)):exp(-s2*1.2)*.8+.2*exp(-max(0.,s2-s)*3.);
   vec3 dark,lite;if(hi){dark=vec3(.27,.245,.235);lite=mix(vec3(.47,.41,.36),vec3(.70,.665,.63),smoothstep(4.,28.,p.y));}else{dark=vec3(.25,.215,.19);lite=vec3(.80,.73,.65);if(steam>.01&&flowD<.02){dark=vec3(.55,.60,.63);lite=vec3(.97);}}
   vec3 c=mix(dark,lite,li)*mix(.55,1.,dim)+(hi?.08:.03);float r=length(p.xz);c+=glow*vec3(1.,.36,.08)*exp(-p.y*1.1)*exp(-r*.9)*1.5;
   float d=length(p-o);vec3 sv=v;c=mix(c,sky(vec3(sv.x,max(sv.y,0.),sv.z)),(1.-exp(-d/520.))*.7);float a=1.-exp(-s*dt*(hi?.95:1.9));acc.rgb+=(1.-acc.a)*a*c;acc.a+=(1.-acc.a)*a;}
  t+=dt;}return acc;}
vec2 cyl(vec3 o,vec3 v,vec2 c,float r,float y0,float y1,float far){if(r<.1)return vec2(0.,-1.);float ys=abs(v.y)<1e-4?1e-4:v.y;vec2 K=vec2(y0-o.y,y1-o.y)/ys;if(K.x>K.y)K=K.yx;vec2 q=o.xz-c;float b=dot(q,v.xz),a=max(dot(v.xz,v.xz),1e-6),e=dot(q,q)-r*r,D=b*b-a*e;if(D<0.)return vec2(0.,-1.);D=sqrt(D);return vec2(max(max(K.x,(-b-D)/a),0.),min(min(K.y,(-b+D)/a),far));}
void main(){float z=texture2D(dep,vQ).r;vec4 a=inv*vec4(vQ*2.-1.,z*2.-1.,1.);vec3 P=a.xyz/a.w;vec3 o=eye,v=P-o;float far=z>.99999?1e4:length(v);v=normalize(v);float jit=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5);
 vec4 acc=vec4(0.);float ys=abs(v.y)<1e-4?1e-4:v.y;
 // low layer first when the eye is low, otherwise the high cloud first
 float LT=3.6;vec2 L=vec2((0.-o.y)/ys,(LT-o.y)/ys);if(L.x>L.y)L=L.yx;float lr=max(flowD>.01?flow*1.35+2.:0.,steam>.01?9.:0.);{float b=dot(o.xz,v.xz),q=dot(v.xz,v.xz),c=dot(o.xz,o.xz)-lr*lr,D=b*b-q*c;if(D<0.||lr<.1)L=vec2(0.,-1.);else{D=sqrt(D);L=vec2(max(max(L.x,(-b-D)/q),0.),min(min(L.y,(-b+D)/q),far));}}
 vec2 K=cyl(o,v,WD*2.5,col>.01?top*.42+2.5:0.,0.,top*1.06,far),M=cyl(o,v,WD*umb*.30,umbD>.01?umb*1.5:0.,roofY*.12,roofY+9.,far);float mid=clamp(-dot(o.xz-WD*4.,v.xz)/max(dot(v.xz,v.xz),1e-6),M.x,max(M.x,M.y));
 bool lf=o.y<LT;if(lf&&L.y>L.x)acc=march(o,v,L.x,L.y,${small?22:36},0,jit,acc);if(mid>M.x)acc=march(o,v,M.x,mid,${small?12:22},2,jit,acc);if(K.y>K.x)acc=march(o,v,K.x,K.y,${small?24:46},1,jit,acc);if(M.y>mid)acc=march(o,v,mid,M.y,${small?12:22},2,jit,acc);if(!lf&&L.y>L.x)acc=march(o,v,L.x,L.y,${small?22:36},0,jit,acc);
 gl_FragColor=acc;}`});
const joinM=new T.ShaderMaterial({uniforms:{a:f1(null),b:f1(null),px:f1(V2())},vertexShader:QV,depthTest:false,depthWrite:false,fragmentShader:`precision highp float;uniform sampler2D a,b;uniform vec2 px;varying vec2 vQ;void main(){vec4 c=texture2D(b,vQ)*.4;c+=(texture2D(b,vQ+vec2(px.x,px.y)*.8)+texture2D(b,vQ+vec2(-px.x,px.y)*.8)+texture2D(b,vQ+vec2(px.x,-px.y)*.8)+texture2D(b,vQ-px*.8))*.15;gl_FragColor=vec4(texture2D(a,vQ).rgb*(1.-c.a)+c.rgb,1.);}`});
const pass=(m,t)=>{const s=pass.s||=new T.Scene,q=pass.q||=s.add(new T.Mesh(quad)).children[0];q.frustumCulled=false;q.material=m;R.setRenderTarget(t);R.render(s,qcam)};
function size(w,h){R.setSize(w,h,false);const d=R.getDrawingBufferSize(V2());A?.dispose();A?.depthTexture?.dispose();C?.dispose();A=new T.WebGLRenderTarget(d.x,d.y,{samples:small?0:4});A.depthTexture=new T.DepthTexture(d.x,d.y,T.UnsignedIntType);const k=small?.42:.5,cw=Math.ceil(d.x*k),chh=Math.ceil(d.y*k);C=new T.WebGLRenderTarget(cw,chh,{type:T.HalfFloatType,depthBuffer:false});joinM.uniforms.px.value.set(1/cw,1/chh);joinM.uniforms.a.value=A.texture;joinM.uniforms.b.value=C.texture;cloudU.dep.value=A.depthTexture}

// ---------- what is happening at each moment ----------
const sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)},mix=(a,b,f)=>a+(b-a)*f;
let s=0,waveMin=0;
function state(){const v=s; // stage number plus how far through it
 const g=(a,b)=>sm(a,b,v);
 const c=g(5.35,5.92),f=g(7.08,7.42),t=g(8.3,8.85);U.w.value.set(1-c,c*(1-f),f*(1-t),t);U.cone.value=g(4.05,4.6);
 U.dry.value=v>5.3&&v<7.97?1:0;U.inner.value=v<5.3?0:v<7.1?-.6:mix(-.39,0,Math.pow(sm(7.1,7.97,v),.8));
 U.old.value=1-g(8.02,8.5);U.ash.value=(g(2.15,5.6)*(1-g(8.0,8.55)));
 // clouds
 const puffs=v>1.08&&v<2?Math.max(0,Math.sin((v-1.08)*Math.PI*3.25))**.6:0;U.puff.value=v<2?1:0;
 U.top.value=v<2?2+6*puffs:v<3?mix(6,36,g(2.02,2.32)):v<4?mix(36,31,g(3,3.4)):v<5?mix(31,18,g(4,4.5)):mix(18,30,g(5.1,5.6));
 U.col.value=v<2?puffs*.75:v<4?g(2,2.08)*1.25:v<5?mix(1.25,.55,g(4,4.4)):mix(.55,.9,g(5.1,5.4))*(1-g(5.5,5.72));
 U.roofY.value=mix(15,27,g(2.18,2.4));U.umb.value=v<2?1:mix(4,95,Math.pow(sm(2.18,3.3,v),.75))+45*g(3.3,6);U.umbD.value=g(2.2,2.45)*mix(1,.55,g(4,5))*(1-g(5.95,6.4));
 U.glow.value=(v>2?g(2,2.1):puffs*.8)*(1-g(5.5,5.75));
 const surge=v>3&&v<4?Math.max(0,Math.sin((v-3.05)*Math.PI*2.2)):0;
 if(v<4){U.flow.value=2+7.5*sm(0,1,surge);U.flowD.value=surge>0?.55*sm(0,.35,surge):0;U.back.value=0}
 else if(v<5){U.flow.value=mix(2,12.5,Math.pow(sm(4.1,4.75,v),.8));U.flowD.value=g(4.1,4.2)*.8*(1-g(4.8,5));U.back.value=0}
 else{U.flow.value=mix(2,31,Math.pow(sm(5.08,5.95,v),.85));U.flowD.value=g(5.08,5.18)*1.0*(1-g(5.95,6.12));U.back.value=mix(0,22,g(5.5,5.95))}
 U.steam.value=g(7.08,7.2)*(1-g(7.8,8));U.dim.value=1-.34*g(2.35,2.9)*(1-g(5.95,6.45));
 U.bands.value=g(6.55,6.75)*(1-g(6.98,7.03))*0;
 waveMin=v>5.5&&v<7.02?Math.pow(Math.min(1,(v-5.5)/1.5),1.0)*66:0;U.wave.value=v>5.5?mix(.22,1,g(5.95,6.25))*(1-g(6.93,7.02)):0;
 if(frames.length&&U.wave.value>0){const q=Math.min(frames.length-1,waveMin/waves.per),i=Math.floor(q);U.e0.value=frames[i];U.e1.value=frames[Math.min(frames.length-1,i+1)];U.wmix.value=q-i}else if(!U.e0.value){const z=data(new Uint8Array(4).fill(128),2,2,T.RedFormat,T.UnsignedByteType);z.unpackAlignment=1;U.e0.value=U.e1.value=z}}

// ---------- camera ----------
// [time, look direction, tilt, distance, point looked at: x, y, z]
const KEYS=[[0,.55,.42,25,0,0,.6],[1,.75,.26,24,0,1.2,0],[1.95,.95,.16,26,0,2.5,0],[2.12,1.05,.10,44,0,9,0],[2.45,1.15,.09,96,2,17,0],[2.95,1.35,.13,165,8,16,0],[3.12,.85,.24,34,0,2.5,0],[3.95,1.1,.24,32,0,2.2,0],[4.3,1.2,.26,33,0,1.8,0],[4.95,1.35,.28,36,0,1.5,0],[5.2,1.45,.28,44,0,1.8,0],[5.55,1.3,.30,60,0,2,0],[5.8,1.0,.42,40,0,.8,0],[5.98,.8,.60,26,0,0,0],[6.12,.12,.95,250,6,0,30],[6.6,.05,1.05,330,10,0,42],[6.96,0,1.08,340,10,0,42],[7.1,2.55,.50,18,-1.6,-.1,-2.6],[7.9,2.95,.55,20,-.6,0,-1],[8.2,.35,.50,25,0,0,.4],[9,.75,.42,24,0,0,.4]];
let cy=.5,ct=.4,cr=25,tx=0,ty=0,tz=0,auto=true;
const turnTo=(a,b,f)=>a+(((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)*f;
const aim=()=>{if(!auto)return;let i=1;while(i<KEYS.length-1&&KEYS[i][0]<s)i++;const a=KEYS[i-1],b=KEYS[i],f=sm(a[0],b[0],s),wide=root.clientWidth<root.clientHeight?1.35:1;cy=turnTo(a[1],b[1],f);ct=mix(a[2],b[2],f);cr=Math.exp(mix(Math.log(a[3]),Math.log(b[3]),f))*wide;tx=mix(a[4],b[4],f);ty=mix(a[5],b[5],f);tz=mix(a[6],b[6],f)};
const ground=(x,z)=>{const u=(x-I4[0])/(I4[2]-I4[0]),v=(z-I4[1])/(I4[3]-I4[1]);if(iso&&u>0&&v>0&&u<1&&v<1){const k=Math.floor(v*iso.h)*iso.w+Math.floor(u*iso.w),w=U.w.value;return(iso.v[0][k]*w.x+iso.v[1][k]*w.y+iso.v[2][k]*w.z+iso.v[3][k]*w.w)/1000}
 if(!regH)return 0;const a=(x-R4[0])/(R4[2]-R4[0]),b=(z-R4[1])/(R4[3]-R4[1]);return a>0&&b>0&&a<1&&b<1?regH.v[Math.floor(b*regH.h)*regH.w+Math.floor(a*regH.w)]/1000:0};

// ---------- names on the picture ----------
const tag=(t,x,z,o)=>{const e=document.createElement('div');e.className='n';e.textContent=t;lab.append(e);return{t,x,z,e,...o}};
const TAGS=[tag('Akrotiri',X(25.4035),Z(36.3515),{a:0,b:9,r:60}),tag('Lava island',X(25.392),Z(36.414),{a:0,b:1.05,r:60}),tag('Shallow lagoon',X(25.383),Z(36.443),{a:0,b:1.05,r:60}),tag('Therasia',X(25.342),Z(36.437),{a:0,b:9,r:60}),tag('Oia',X(25.376),Z(36.4625),{a:5.9,b:9,r:60}),tag('Thera',X(25.452),Z(36.405),{a:0,b:8.3,r:60}),tag('Dry caldera floor',X(25.40),Z(36.405),{a:5.97,b:7.1,r:60}),tag('Northwest breach',X(25.366),Z(36.464),{a:7.05,b:8,r:60}),tag('Aspronisi',X(25.348),Z(36.3835),{a:7.4,b:9,r:60}),tag('Nea Kameni',X(25.396),Z(36.404),{a:8.6,b:9.1,r:60}),tag('Fira',X(25.4315),Z(36.417),{a:8.3,b:9.1,r:60}),
 tag('Santorini',0,0,{a:6,b:7.02,lo:90}),tag('Crete',X(24.9),Z(35.2),{a:2.6,b:7.02,lo:90}),...PLACES.map(([t,a,b])=>tag(t,X(a),Z(b),{a:6,b:7.02,lo:90,p:t}))];
const v3=new T.Vector3,pr=(x,y,z)=>{v3.set(x,y,z).project(cam);return v3.z<1?[(v3.x*.5+.5)*root.clientWidth,(.5-v3.y*.5)*root.clientHeight]:null};

let open=false,ready=false,playing=false,dirty=0,last=0,shown=-1;
const toS=t=>{let i=N-1;while(i>0&&t<START[i])i--;return i+Math.min(.9999,(t-START[i])/SECS[i])},toT=v=>{const i=Math.min(N-1,Math.floor(v));return START[i]+(v-i)*SECS[i]};
const tell=()=>{const i=Math.min(N-1,Math.floor(s));if(i!==shown){shown=i;onStage(i)}onTime(toT(s)/TOTAL,i,waveMin)};
let slow=0;
function draw(now){dirty=0;if(!open||!ready)return;const gap=Math.max(0,(now-last)/1000||0),dt=Math.min(.25,gap);last=now;if(playing){const t=Math.min(TOTAL-.01,toT(s)+dt);s=toS(t);tell();if(t>=TOTAL-.02)api.play(false);
  if(gap>.09&&++slow===25&&R.getPixelRatio()>.8){R.setPixelRatio(Math.max(.7,R.getPixelRatio()*.65));size(root.clientWidth,root.clientHeight)}}
 const w=root.clientWidth,h=root.clientHeight;if(!w||!h)return;const z=R.getSize(V2());if(!A||z.x!==w||z.y!==h)size(w,h);
 U.time.value+=dt;state();aim();const c=Math.cos(ct)*cr,e=U.eye.value;e.set(tx-Math.sin(cy)*c,ty+Math.sin(ct)*cr,tz+Math.cos(cy)*c);e.y=Math.max(e.y,Math.max(0,ground(e.x,e.z))+.15);
 cam.position.copy(e);cam.lookAt(tx,ty,tz);cam.aspect=w/h;cam.near=Math.max(.05,cr*.012);cam.far=1800;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 cloudU.inv.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).invert();if(scene.userData.pool)scene.userData.pool.visible=U.dry.value>.5&&s>7.05;
 R.setRenderTarget(A);R.render(scene,cam);const any=U.col.value>.01||U.umbD.value>.01||U.flowD.value>.01||U.steam.value>.01;
 if(any)pass(cloudM,C);else{R.setRenderTarget(C);R.setClearColor(0,0);R.clear()}pass(joinM,null);
 const used=[],hide=U.flowD.value>.25||(U.umbD.value>.3&&ct>.5);
 for(const o of TAGS){let ok=s>=o.a&&s<o.b&&(o.r?cr<o.r:true)&&(o.lo?cr>o.lo:true)&&!(hide&&o.r),q;if(o.p){const m=arrive[o.t];if(m!=null&&waveMin>=m){if(!o.said){o.e.textContent=`${o.t}: ${Math.round(m)} min`;o.said=1;o.w=0}}else{ok=false;if(o.said&&waveMin<m){o.said=0}}}
  if(ok){q=pr(o.x,Math.max(ground(o.x,o.z),0)+cr*.004,o.z);ok=!!q&&q[0]>30&&q[0]<w-30&&q[1]>24&&q[1]<h-70}
  if(ok){const hw=(o.w||=o.e.offsetWidth)/2+5,b=[q[0]-hw,q[1]-24,q[0]+hw,q[1]+2];ok=!used.some(k=>b[0]<k[2]&&b[2]>k[0]&&b[1]<k[3]&&b[3]>k[1]);if(ok)used.push(b)}
  o.e.style.visibility=ok?'visible':'hidden';if(ok)o.e.style.transform=`translate(${q[0]}px,${q[1]}px)`}
 if(playing)paint()}
const paint=()=>{if(open)dirty||=requestAnimationFrame(draw)};

// ---------- hands ----------
const pt=new Map,zoom=f=>{cr=Math.min(460,Math.max(5,cr/f));auto=false;paint()};
root.addEventListener('pointerdown',e=>{e.stopPropagation();try{root.setPointerCapture(e.pointerId)}catch{}pt.set(e.pointerId,[e.clientX,e.clientY])});
root.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;e.stopPropagation();const p=[e.clientX,e.clientY];
 if(pt.size===2){const q=[...pt].find(([i])=>i!==e.pointerId)[1],a=Math.hypot(p[0]-q[0],p[1]-q[1]),b=Math.hypot(o[0]-q[0],o[1]-q[1]);if(b>0)zoom(a/b)}else{auto=false;cy-=(p[0]-o[0])*.005;ct=Math.min(1.5,Math.max(.03,ct+(p[1]-o[1])*.005))}pt.set(e.pointerId,p);paint()});
for(const t of['pointerup','pointercancel'])root.addEventListener(t,e=>pt.delete(e.pointerId));
root.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0014)))},{passive:false});
root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')cy-=.12;else if(e.key==='ArrowRight')cy+=.12;else if(e.key==='ArrowUp')ct=Math.min(1.5,ct+.1);else if(e.key==='ArrowDown')ct=Math.max(.03,ct-.1);else if(e.key==='+'||e.key==='=')return zoom(1.25);else if(e.key==='-')return zoom(.8);else return;e.preventDefault();e.stopPropagation();auto=false;paint()});
new ResizeObserver(()=>paint()).observe(root);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();wait.hidden=false;wait.textContent='The simulation stopped. Reload the page to bring it back.'});

const api={
 async open(i=0,go){open=true;root.hidden=false;if(!ready){wait.hidden=false;try{await(api.p||=load());ready=true}catch(e){api.p=null;wait.textContent='The simulation did not load. Choose another view, then try again.';return}}
  if(!open)return;wait.hidden=true;api.goto(i);if(go&&!calm)api.play(true)},
 close(){open=false;api.play(false);root.hidden=true},
 goto(i,f=0){s=i+f;auto=true;shown=-1;state();tell();paint()},
 slide(f){api.play(false);s=toS(f*TOTAL);auto=true;state();tell();paint()},
 play(on=!playing){on=on&&open&&ready;if(on&&s>N-.02){s=0;shown=-1}playing=on;if(on){auto=true;last=performance.now()}api.onplay?.(on);paint()},
 zoom,isOpen:()=>open,arrive:()=>({...arrive}),done:()=>frames.length,fall:(a,b)=>fallAt(X(a),Z(b)),stages:N,starts:START.map(t=>t/TOTAL)};
return api};
