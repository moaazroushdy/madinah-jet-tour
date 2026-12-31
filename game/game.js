import * as THREE from 'three';
// ===== نور المدينة — جولة الجيت المجنّح =====
// North=-Z East=+X. Bearings true from Prophet's Mosque (24.4672,39.6111),
// distances compressed: gameR = 180 + 320*sqrt(km). See MAP_VERIFICATION_AR.md
const $=id=>document.getElementById(id);
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(new URLSearchParams(location.search).get('lite')?1:Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=!new URLSearchParams(location.search).get('lite');renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xd7e9f4,1000,5600);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,10000);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
{const pm=new THREE.PMREMGenerator(renderer);const es=new THREE.Scene();es.background=new THREE.Color(0x8fbcdf);
 const g=new THREE.Mesh(new THREE.SphereGeometry(50,16,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,color:0xa8cfee}));
 const sb=new THREE.Mesh(new THREE.SphereGeometry(6,12,8),new THREE.MeshBasicMaterial({color:0xfff2c0}));sb.position.set(30,28,10);
 es.add(g,sb);if(!new URLSearchParams(location.search).get('lite'))scene.environment=pm.fromScene(es,.04).texture;}
const sun=new THREE.DirectionalLight(0xfff1d6,2.7);sun.position.set(900,1300,500);sun.castShadow=true;
sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-750,right:750,top:750,bottom:-750,near:100,far:3600});
sun.shadow.bias=-0.0004;sun.shadow.normalBias=2.2;sun.shadow.radius=5;
const hemi=new THREE.HemisphereLight(0xc4e2ff,0xcbb27f,.95);
const fill=new THREE.DirectionalLight(0xbfd9ff,.35);fill.position.set(-800,600,-900);
const mosqueGlow=new THREE.PointLight(0xffe2a0,0,1100);mosqueGlow.position.set(0,170,0);
scene.add(sun,hemi,fill,mosqueGlow);
// textures
function tex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=16;t.colorSpace=THREE.SRGBColorSpace;return t;}
const marbleTex=tex(512,512,(g,w,h)=>{g.fillStyle='#f6f2e9';g.fillRect(0,0,w,h);
 for(let i=0;i<300;i++){g.strokeStyle=`rgba(175,168,150,${Math.random()*.25})`;g.beginPath();let x=Math.random()*w,y=Math.random()*h;g.moveTo(x,y);
  for(let j=0;j<5;j++){x+=(Math.random()-.5)*90;y+=(Math.random()-.5)*90;g.lineTo(x,y);}g.stroke();}
 g.strokeStyle='rgba(125,118,100,.5)';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,h);g.stroke();g.beginPath();g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke();}},30,30);
const sandTex=tex(512,512,(g,w,h)=>{g.fillStyle='#dcc096';g.fillRect(0,0,w,h);
 for(let i=0;i<8000;i++){g.fillStyle=`rgba(${165+Math.random()*80|0},${130+Math.random()*60|0},72,.35)`;g.fillRect(Math.random()*w,Math.random()*h,3,2);}},100,100);
const rockTex=tex(512,512,(g,w,h)=>{g.fillStyle='#7a5f4c';g.fillRect(0,0,w,h);
 for(let i=0;i<1000;i++){const s=6+Math.random()*38;g.fillStyle=`rgba(${105+Math.random()*55|0},${78+Math.random()*38|0},${55+Math.random()*25|0},.3)`;
  g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,s,s*.55,Math.random()*3,0,7);g.fill();}},7,7);
const glassTex=tex(256,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#7fb2d9');gr.addColorStop(.5,'#d2ebf8');gr.addColorStop(1,'#5d8fb8');
 g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(35,60,90,.4)';
 for(let y=0;y<h;y+=26)for(let x=0;x<w;x+=26)if(Math.random()>.25)g.fillRect(x+3,y+4,20,18);},2,5);
const facadeTex=tex(256,512,(g,w,h)=>{g.fillStyle='#eadfc6';g.fillRect(0,0,w,h);g.fillStyle='rgba(95,72,42,.85)';
 for(let y=12;y<h-20;y+=34)for(let x=12;x<w-16;x+=34){g.beginPath();g.arc(x+9,y+9,9,Math.PI,0);g.fillRect(x,y+9,18,16);g.fill();}},2,4);
const basaltTex=tex(256,256,(g,w,h)=>{g.fillStyle='#3c3a3e';g.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){g.fillStyle=`rgba(${70+Math.random()*40|0},${68+Math.random()*36|0},${72+Math.random()*36|0},.5)`;
  g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*20,5+Math.random()*12,Math.random()*3,0,7);g.fill();}},8,8);
const M={marble:new THREE.MeshStandardMaterial({map:marbleTex,roughness:.3,metalness:.05}),
 white:new THREE.MeshStandardMaterial({color:0xf8f5ee,roughness:.55}),
 cream:new THREE.MeshStandardMaterial({color:0xefe3c8,roughness:.7}),
 stone:new THREE.MeshStandardMaterial({color:0xcfc2a8,roughness:.85}),
 gold:new THREE.MeshStandardMaterial({color:0xd9a821,roughness:.25,metalness:.92}),
 greenDome:new THREE.MeshStandardMaterial({color:0x1e7a4a,roughness:.35,metalness:.25}),
 sand:new THREE.MeshStandardMaterial({map:sandTex,roughness:1}),
 rock:new THREE.MeshStandardMaterial({map:rockTex,roughness:1,flatShading:true}),
 basalt:new THREE.MeshStandardMaterial({map:basaltTex,roughness:1,flatShading:true}),
 glass:new THREE.MeshStandardMaterial({map:glassTex,roughness:.12,metalness:.55}),
 facade:new THREE.MeshStandardMaterial({map:facadeTex,roughness:.7}),
 road:new THREE.MeshStandardMaterial({color:0x33373d,roughness:.95}),
 green:new THREE.MeshStandardMaterial({color:0x2e7d46,roughness:.9}),
 palmGreen:new THREE.MeshStandardMaterial({color:0x3f9e4d,roughness:.85,flatShading:true}),
 trunk:new THREE.MeshStandardMaterial({color:0x7a5a38,roughness:1}),
 jet:new THREE.MeshStandardMaterial({color:0x8b96a3,roughness:.38,metalness:.5,flatShading:true}),
 jetDark:new THREE.MeshStandardMaterial({color:0x2c333c,roughness:.4,metalness:.7,flatShading:true}),
 canopy:new THREE.MeshStandardMaterial({color:0xffb84d,roughness:.08,metalness:.6,transparent:true,opacity:.82}),
 skin:new THREE.MeshStandardMaterial({color:0xe8b48c,roughness:.65}),
 thobe:new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8}),
 red:new THREE.MeshStandardMaterial({color:0xc23b2e,roughness:.6})};
function box(w,h,d,mat,x=0,y=0,z=0,p=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
function cyl(rt,rb,h,mat,x=0,y=0,z=0,seg=18,p=scene){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m;}
function sph(r,mat,x=0,y=0,z=0,p=scene){const m=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),mat);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m;}
const skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,
 uniforms:{top:{value:new THREE.Color(0x3d7ac2)},bot:{value:new THREE.Color(0xdff0fa)}},
 vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,bot;varying vec3 vP;void main(){float t=clamp(normalize(vP).y*1.6+.25,0.,1.);gl_FragColor=vec4(mix(bot,top,t),1.);}'});
scene.add(new THREE.Mesh(new THREE.SphereGeometry(4600,24,14),skyMat));
const ground=new THREE.Mesh(new THREE.CircleGeometry(3800,64),M.sand);
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
// green oasis patches (date palm belts S/SE/W)
function oasis(x,z,r){const m=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshStandardMaterial({color:0x5d8f4e,roughness:1}));
 m.rotation.x=-Math.PI/2;m.position.set(x,.25,z);m.receiveShadow=true;scene.add(m);}
oasis(300,760,430);oasis(560,560,320);oasis(-760,-260,380);oasis(-420,420,300);oasis(120,980,380);
function mountain(x,z,r,h,seed=1,mat){const geo=new THREE.ConeGeometry(r,h,28,7);const p=geo.attributes.position;let s=seed*9973;
 const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>-h/2+2){const k=1-(y+h/2)/h;
  p.setX(i,p.getX(i)*(1+(rnd()-.5)*.6*k));p.setZ(i,p.getZ(i)*(1+(rnd()-.5)*.6*k));p.setY(i,y+(rnd()-.5)*h*.1*k);}}
 geo.computeVertexNormals();const m=new THREE.Mesh(geo,mat||M.rock);m.position.set(x,h/2-4,z);m.castShadow=m.receiveShadow=true;scene.add(m);return m;}
// distant ring
[[-1500,-900,650,300],[-600,-1500,700,330],[500,-1600,720,340],[1500,-1100,680,320],[1900,100,700,300],
 [1600,1100,720,330],[600,1650,700,310],[-700,1550,680,300],[-1700,700,700,320],[-1900,-300,720,340]].forEach((a,i)=>mountain(a[0],a[1],a[2],a[3],i+5,i%3?M.rock:M.basalt));
function road(x,z,w,l,rot=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,l),M.road);
 m.rotation.x=-Math.PI/2;m.rotation.z=rot;m.position.set(x,.4,z);m.receiveShadow=true;scene.add(m);
 const line=new THREE.Mesh(new THREE.PlaneGeometry(1.8,l),new THREE.MeshBasicMaterial({color:0xf5d76e}));
 line.rotation.x=-Math.PI/2;line.rotation.z=rot;line.position.set(x,.55,z);scene.add(line);}
road(90,560,44,1500,.1);            // Quba road south
road(40,-620,46,1400,-.04);         // Uhud road north
road(-560,-80,42,1300,Math.PI/2-.12);// west to Qiblatain/Aqiq
road(620,-560,44,1500,Math.PI/4);   // airport NE
road(420,620,40,1200,-Math.PI/5);   // Awali SE
{const ring=new THREE.Mesh(new THREE.RingGeometry(360,404,80),M.road);ring.rotation.x=-Math.PI/2;ring.position.y=.4;ring.receiveShadow=true;scene.add(ring);
 const ring2=new THREE.Mesh(new THREE.RingGeometry(980,1024,90),M.road);ring2.rotation.x=-Math.PI/2;ring2.position.y=.35;ring2.receiveShadow=true;scene.add(ring2);}
// palms with dates
const frondGeo=new THREE.ConeGeometry(10,5.5,8);
const palmSpots=[];
function palm(x,z,s=1){palmSpots.push([x,z,s]);}
function buildPalms(){const n=palmSpots.length;const dummy=new THREE.Object3D();
 const trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.55,.85,16,7),M.trunk,n);
 const fronds=new THREE.InstancedMesh(frondGeo,M.palmGreen,n);
 palmSpots.forEach((p,i)=>{dummy.position.set(p[0],8*p[2],p[1]);dummy.scale.setScalar(p[2]);dummy.rotation.set(0,0,0);
  dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix);
  dummy.position.y=18*p[2];dummy.updateMatrix();fronds.setMatrixAt(i,dummy.matrix);});
 trunks.castShadow=fronds.castShadow=true;scene.add(trunks,fronds);}
let seed=7;const srnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
for(let i=0;i<150;i++){const a=srnd()*Math.PI*2,r=300+srnd()*220;palm(Math.cos(a)*r,Math.sin(a)*r,.9+srnd()*.5);}
[[300,760,430],[560,560,320],[-760,-260,380],[120,980,380]].forEach(o=>{for(let i=0;i<55;i++){const a=srnd()*Math.PI*2,r=srnd()*o[2]*.92;palm(o[0]+Math.cos(a)*r,o[1]+Math.sin(a)*r,1+srnd()*.6);}});
const lampMat=new THREE.MeshStandardMaterial({color:0xfff2c0,emissive:0xffca66,emissiveIntensity:.25});
const lampGeo=new THREE.SphereGeometry(1.8,10,8);
for(let i=0;i<52;i++){const a=i/52*Math.PI*2,x=Math.cos(a)*382,z=Math.sin(a)*382;
 cyl(.3,.3,18,M.stone,x,9,z,6);const s=new THREE.Mesh(lampGeo,lampMat);s.position.set(x,19,z);scene.add(s);}
// city blocks + hotels around mosque
function towers(cx,cz,n,spread,hMin,hMax){for(let i=0;i<n;i++){const x=cx+(srnd()-.5)*spread,z=cz+(srnd()-.5)*spread;
 if(Math.hypot(x,z)<330)continue;const h=hMin+srnd()*(hMax-hMin);
 const t=box(26+srnd()*24,h,26+srnd()*24,srnd()>.45?M.glass:M.facade,x,h/2,z);t.rotation.y=srnd()*.6;
 if(srnd()>.6)box(30,5,30,M.gold,x,h+2.5,z);}}
towers(0,-560,42,1100,30,95);towers(560,-180,40,800,28,90);towers(-580,240,40,850,26,85);
towers(240,620,38,900,24,80);towers(-260,-720,34,900,24,78);towers(760,420,30,700,22,70);
// ---------- landmarks: real coords -> game pos ----------
const C={lat:24.4672,lon:39.6111};
function geoPos(lat,lon){const dy=(lat-C.lat)*111.32,dx=(lon-C.lon)*111.32*Math.cos(C.lat*Math.PI/180);
 const km=Math.hypot(dx,dy),brg=(Math.atan2(dx,dy)*180/Math.PI+360)%360;
 const r=km<.01?0:180+320*Math.sqrt(km);
 return{x:Math.sin(brg*Math.PI/180)*r,z:-Math.cos(brg*Math.PI/180)*r,km,brg};}
const LANDMARKS=[];
function landmark(id,name,lat,lon,r,info){const p=geoPos(lat,lon);
 const L={id,name,lat,lon,x:p.x,z:p.z,km:p.km,brg:p.brg,r,info,visited:false};LANDMARKS.push(L);return L;}
function minaret(x,z,h=95,p=scene,mat){cyl(3.6,5.2,h,mat||M.white,x,h/2,z,10,p);
 cyl(5.6,5.6,3.5,M.gold,x,h*.78,z,10,p);
 const sp=new THREE.Mesh(new THREE.ConeGeometry(4.4,22,10),M.greenDome);sp.position.set(x,h+11,z);sp.castShadow=true;p.add(sp);
 const cr=new THREE.Mesh(new THREE.TorusGeometry(2.6,.6,8,20,4.2),M.gold);cr.position.set(x,h+25,z);p.add(cr);}
function dome(x,y,z,r,mat,p=scene){const d=new THREE.Mesh(new THREE.SphereGeometry(r,24,16,0,Math.PI*2,0,Math.PI/2),mat||M.white);
 d.position.set(x,y,z);d.castShadow=true;p.add(d);
 cyl(.5,.5,r*.55,M.gold,x,y+r+r*.24,z,8,p);sph(r*.16,M.gold,x,y+r+r*.55,z,p);return d;}
function mosque(x,z,w,d,minarets,domeMat,rot=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
 const court=box(w*1.5,5,d*1.5,M.marble,0,2.5,0,g);
 box(w,26,d,M.white,0,18,0,g);box(w*1.04,5,d*1.04,M.cream,0,33,0,g);
 // arched facade rows
 for(let i=-3;i<=3;i++){box(7,16,1.4,M.stone,i*w/8,14,d/2+.8,g);box(7,16,1.4,M.stone,i*w/8,14,-d/2-.8,g);}
 dome(0,35,0,Math.min(w,d)*.34,domeMat,g);
 dome(-w*.32,35,0,Math.min(w,d)*.2,M.white,g);dome(w*.32,35,0,Math.min(w,d)*.2,M.white,g);
 const mp=[[-w*.62,-d*.62],[w*.62,-d*.62],[-w*.62,d*.62],[w*.62,d*.62]];
 for(let i=0;i<Math.min(minarets,4);i++)minaret(mp[i][0],mp[i][1],92,g);
 return g;}
// Prophet's Mosque: vast marble courtyards, retractable umbrella canopies, green dome SE, 10 minarets
{const g=new THREE.Group();scene.add(g);
 const court=cyl(255,268,7,M.marble,0,3.5,0,64,g);
 box(330,44,240,M.white,0,29,-10,g);box(342,6,252,M.cream,0,53,-10,g);
 for(let i=-7;i<=7;i++){box(9,20,2,M.stone,i*21,18,112,g);box(9,20,2,M.stone,i*21,18,-132,g);}
 // rows of white domes on roof
 for(let ix=-3;ix<=3;ix++)for(let iz=-2;iz<=1;iz++){if(ix>1&&iz>0)continue;dome(ix*44,56,-10+iz*52,15,M.white,g);}
 // GREEN DOME (southeast part of mosque)
 cyl(30,34,34,M.cream,118,73,58,24,g);
 const gd=new THREE.Mesh(new THREE.SphereGeometry(30,28,18,0,Math.PI*2,0,Math.PI/2),M.greenDome);
 gd.position.set(118,90,58);gd.scale.y=1.25;gd.castShadow=true;g.add(gd);
 cyl(.8,.8,26,M.gold,118,136,58,8,g);sph(3,M.gold,118,152,58,g);
 // umbrella canopies in courtyards
 const umbMat=new THREE.MeshStandardMaterial({color:0xf3ead2,roughness:.75,side:THREE.DoubleSide});
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2,x=Math.cos(a)*215,z=Math.sin(a)*215;
  cyl(.7,.9,30,M.stone,x,22,z,7,g);
  const u=new THREE.Mesh(new THREE.ConeGeometry(21,8,10,1,true),umbMat);u.position.set(x,40,z);u.castShadow=true;g.add(u);}
 // 10 minarets
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.15;minaret(Math.cos(a)*238,Math.sin(a)*238,128,g);}
 // light pillars
 window.__pillars=[];
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;
  const beam=new THREE.Mesh(new THREE.ConeGeometry(15,430,14,1,true),
   new THREE.MeshBasicMaterial({color:0xfff0b8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  beam.position.set(Math.cos(a)*180,280,Math.sin(a)*180);g.add(beam);window.__pillars.push(beam);}}
landmark('prophet','المسجد النبوي والقبة الخضراء',24.4672,39.6111,340,
 'ثاني أقدس مساجد المسلمين، أسسه النبي ﷺ بعد الهجرة. القبة الخضراء في جنوبه الشرقي، وحوله ساحات رخامية بمظلات عملاقة و10 مآذن. نشاهده من الخارج ومن ارتفاع محترم.');
// Baqi cemetery east: low walls, gravel, small markers (respectful, no flyover low)
{const L=landmark('baqi','مقبرة البقيع',24.4669,39.6150,190,
 'مقبرة أهل المدينة شرق المسجد النبوي، دُفن فيها كثير من الصحابة وأمهات المؤمنين. مكان للذكر والدعاء، نمر بجانبه باحترام ولا نحلّق فوقه منخفضًا.');
 box(190,7,150,M.stone,L.x,3.5,L.z);box(176,2,136,new THREE.MeshStandardMaterial({color:0xbfae8e,roughness:1}),L.x,7.5,L.z);
 for(let i=0;i<40;i++)box(3,2.2,1.4,M.stone,L.x+(srnd()-.5)*160,8.6,L.z+(srnd()-.5)*120);
 for(let i=0;i<14;i++)palm(L.x-105, L.z-70+i*11,1);}
{const L=landmark('ghamama','مسجد الغمامة والمصلى',24.4660,39.6080,150,
 'جنوب غرب المسجد النبوي، موضع مصلى العيد وصلاة الاستسقاء، وسُمي الغمامة لما يُروى أن سحابة ظللت النبي ﷺ وهو يصلي. حوله مساجد أبي بكر وعمر وعلي التاريخية.');
 mosque(L.x,L.z,64,52,1,M.greenDome,.4);mosque(L.x-95,L.z+55,44,38,1,M.white,.2);mosque(L.x+80,L.z+70,40,34,1,M.white,-.3);}
{const L=landmark('quba','مسجد قباء',24.4392,39.6172,200,
 'أول مسجد أُسس على التقوى في الإسلام، جنوب المدينة. من تطهر في بيته ثم صلى فيه ركعتين كان له أجر عمرة. قبابه البيضاء ومآذنه الأربع علامة جنوب المدينة.');
 mosque(L.x,L.z,110,92,4,M.white,.15);}
{const L=landmark('jumuah','مسجد الجمعة',24.4444,39.6145,130,
 'في وادي رانونا بين قباء والمسجد النبوي، صلى فيه النبي ﷺ أول جمعة بالمدينة في طريقه من قباء يوم الهجرة.');
 mosque(L.x,L.z,54,46,1,M.white,.1);}
{const L=landmark('qubawalk','ممشى قباء وسوق التمور',24.4530,39.6140,150,
 'طريق مشاة حديث يربط المسجد النبوي بمسجد قباء، تصطف على جانبيه النخيل والمقاهي وأسواق تمر المدينة الشهير كالعجوة والعنبرة.');
 for(let i=0;i<22;i++){palm(L.x-26,L.z-120+i*11,1.1);palm(L.x+26,L.z-120+i*11,1.1);}
 box(16,10,120,M.facade,L.x+52,5,L.z);box(16,10,120,M.facade,L.x-52,5,L.z);}
{const L=landmark('qiblatain','مسجد القبلتين',24.4842,39.5787,170,
 'شمال غرب المدينة على حرة الوبرة، فيه تحوّلت القبلة من المسجد الأقصى إلى الكعبة أثناء الصلاة في السنة الثانية للهجرة، فصلى الصحابة ركعتين إلى كل جهة.');
 mosque(L.x,L.z,84,70,2,M.white,-.5);mountain(L.x-60,L.z+90,190,70,31,M.basalt);}
{const L=landmark('seven','المساجد السبعة والخندق',24.4783,39.5953,180,
 'عند سفح جبل سلع شمال غرب المدينة، موضع غزوة الخندق (الأحزاب) حيث حفر الصحابة الخندق بمشورة سلمان الفارسي، وحوله مساجد تاريخية صغيرة.');
 mosque(L.x,L.z,48,40,1,M.white,.3);mosque(L.x+80,L.z+40,36,30,0,M.white);mosque(L.x-75,L.z+55,34,28,0,M.white);
 const trench=box(320,4,20,new THREE.MeshStandardMaterial({color:0x4a3826,roughness:1}),L.x,2,L.z-95);trench.rotation.y=.25;}
{const L=landmark('sela','جبل سلع',24.4720,39.5900,210,
 'جبل صخري أسود غرب المسجد النبوي، كان حدًّا طبيعيًا في دفاع المدينة يوم الخندق، وتطل قمته على المساجد السبعة والأحياء القديمة.');
 mountain(L.x,L.z,240,150,41,M.basalt);mountain(L.x+120,L.z+70,170,105,42,M.basalt);}
{const L=landmark('bani','مسجد بني حرام',24.4760,39.5930,120,
 'عند سفح جبل سلع في حي بني حرام، مسجد تاريخي مرتبط بأحداث غزوة الخندق وأحياء المدينة الأولى.');
 mosque(L.x,L.z,42,36,1,M.white,.2);}
{const L=landmark('uhud','جبل أحد',24.5095,39.6128,300,
 'شمال المدينة، قال عنه النبي ﷺ: «أُحد جبل يحبنا ونحبه». عنده وقعت غزوة أحد في السنة الثالثة للهجرة، وهو سلسلة جبلية حمراء ممتدة.');
 const u=mountain(L.x,L.z,430,260,51);u.scale.set(1.7,1,.75);
 mountain(L.x-420,L.z+40,300,190,52);mountain(L.x+430,L.z+30,310,200,53);}
{const L=landmark('martyrs','مقبرة شهداء أحد ومسجد سيد الشهداء',24.5006,39.6140,170,
 'عند سفح أحد، مقبرة شهداء غزوة أحد وفيهم حمزة بن عبد المطلب سيد الشهداء، وبجانبها مسجد سيد الشهداء. مكان للسلام والدعاء والاعتبار.');
 mosque(L.x-70,L.z+30,66,54,2,M.white,.05);
 box(150,6,100,M.stone,L.x+70,3,L.z);for(let i=0;i<24;i++)box(3,2,1.4,M.stone,L.x+70+(srnd()-.5)*130,7,L.z+(srnd()-.5)*84);}
{const L=landmark('rumah','جبل الرماة',24.4985,39.6135,130,
 'تل صغير جنوب جبل أحد، وضع عليه النبي ﷺ الرماة يوم أحد لحماية ظهر المسلمين، وقصته درس خالد في طاعة الأمر والثبات.');
 mountain(L.x,L.z,95,62,55);}
{const L=landmark('biruthman','بئر عثمان بن عفان',24.4950,39.5850,140,
 'بئر رومة شمال غرب المدينة، اشتراها عثمان بن عفان وتصدق بها على المسلمين، وحولها اليوم بساتين نخيل ومزارع.');
 cyl(26,30,8,M.stone,L.x,4,L.z,24);cyl(20,20,3,new THREE.MeshStandardMaterial({color:0x3d7ea6,roughness:.15,metalness:.3}),L.x,8,L.z,24);
 for(let i=0;i<26;i++){const a=srnd()*Math.PI*2,r=55+srnd()*80;palm(L.x+Math.cos(a)*r,L.z+Math.sin(a)*r,1.15);}}
{const L=landmark('aqiq','وادي العقيق',24.4900,39.5500,220,
 'وادٍ مبارك غرب المدينة تحفه بساتين النخيل، قال عنه النبي ﷺ إنه وادٍ مبارك، وكان متنزه أهل المدينة وقصورهم قديمًا.');
 const w=box(560,3,64,new THREE.MeshStandardMaterial({color:0x7d9b5a,roughness:1}),L.x,1.5,L.z);w.rotation.y=.5;
 for(let i=0;i<60;i++)palm(L.x+(srnd()-.5)*480,L.z+(srnd()-.5)*150,1.2);}
{const L=landmark('railway','محطة سكة حديد الحجاز والعنبرية',24.4640,39.5960,170,
 'محطة تاريخية غرب المسجد النبوي من عهد الدولة العثمانية، كانت نهاية خط سكة حديد الحجاز القادم من دمشق، وبجانبها مسجد العنبرية بقبابه ومئذنته.');
 box(170,24,44,M.facade,L.x,12,L.z);box(178,6,52,M.red,L.x,27,L.z);
 for(let i=0;i<7;i++)box(12,14,2,M.stone,L.x-66+i*22,12,L.z+23);
 road(L.x,L.z+70,10,420,Math.PI/2);road(L.x,L.z+88,10,420,Math.PI/2);
 // old locomotive
 const tr=new THREE.Group();tr.position.set(L.x-40,0,L.z+79);scene.add(tr);
 cyl(6,6,34,M.jetDark,0,9,0,14,tr).rotation.z=Math.PI/2;box(16,16,14,M.jetDark,-26,11,0,tr);
 cyl(2.4,3.4,12,M.jetDark,18,17,0,10,tr);box(58,4,13,M.red,0,3.4,0,tr);
 mosque(L.x+135,L.z-40,52,44,1,M.greenDome,.3);}
{const L=landmark('fahd','مجمع الملك فهد لطباعة المصحف الشريف',24.5240,39.5610,200,
 'شمال غرب المدينة، أكبر مطبعة مصاحف في العالم، يطبع ملايين النسخ من المصحف الشريف وترجمات معانيه ويوزعها على مسلمي العالم.');
 box(220,34,150,M.facade,L.x,17,L.z);box(228,7,158,M.greenDome,L.x,37,L.z);
 dome(L.x,40,L.z,42,M.greenDome);minaret(L.x-140,L.z-90,105);minaret(L.x+140,L.z-90,105);
 for(let i=0;i<18;i++)palm(L.x-130+i*15,L.z+105,1);}
{const L=landmark('darmadinah','متحف دار المدينة',24.4750,39.5420,160,
 'متحف غرب المدينة يعرض تاريخها وتراثها بمجسمات للمسجد النبوي والأحياء القديمة والأسواق والحرف المدينية عبر العصور.');
 box(150,30,100,M.cream,L.x,15,L.z);box(158,6,108,M.red,L.x,33,L.z);dome(L.x,36,L.z,34,M.white);
 for(let i=0;i<14;i++)palm(L.x-90+i*14,L.z+72,1);}
{const L=landmark('awali','العوالي وبساتين التمر',24.4300,39.6320,230,
 'جنوب شرق المدينة، منطقة بساتين النخيل والمزارع الشهيرة بتمر العجوة والعنبرة والصفاوي، وفيها آبار ومزارع تاريخية.');
 for(let i=0;i<80;i++)palm(L.x+(srnd()-.5)*420,L.z+(srnd()-.5)*320,1.25);
 box(70,16,50,M.cream,L.x,8,L.z);}
{const L=landmark('ayr','جبل عير',24.3900,39.5550,280,
 'جبل جنوب المدينة، حدّ حرم المدينة من الجنوب، قال النبي ﷺ: «المدينة حرم ما بين عير إلى ثور»، وهو علامة طريق الهجرة والجنوب.');
 const m=mountain(L.x,L.z,380,230,61,M.basalt);m.scale.set(1.5,1,.8);}
{const L=landmark('airport','مطار الأمير محمد بن عبدالعزيز الدولي',24.5530,39.7050,260,
 'شمال شرق المدينة، بوابة ضيوف الرحمن الجوية إلى المدينة المنورة، بمبنى ركاب حديث تحيط به النخيل.');
 box(300,30,90,M.glass,L.x,15,L.z);box(320,7,104,M.white,L.x,34,L.z);
 road(L.x+60,L.z+170,60,560,Math.PI/2.3);
 for(let i=0;i<16;i++)palm(L.x-160+i*21,L.z+80,1);}
{const L=landmark('datesmarket','سوق التمور المركزي',24.4580,39.5980,140,
 'سوق تمر المدينة الشهير، تُعرض فيه أصناف العجوة والعنبرة والمبروم والصفاوي، هدية الزوار الأولى من المدينة المنورة.');
 box(130,18,84,M.facade,L.x,9,L.z);box(138,5,92,M.red,L.x,21,L.z);
 for(let i=0;i<12;i++){box(14,6,14,new THREE.MeshStandardMaterial({color:[0xb5651d,0x8a4b12,0xd98e32][i%3],roughness:.8}),L.x-66+i*12,3,L.z+58);}}
// light pillars per landmark (dim after visit)
LANDMARKS.forEach(L=>{const beam=new THREE.Mesh(new THREE.ConeGeometry(13,380,14,1,true),
 new THREE.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 beam.position.set(L.x,240,L.z);scene.add(beam);L.beam=beam;});
// ---------- winged stealth jet + rider ----------
const player=new THREE.Group();scene.add(player);
const jetGroup=new THREE.Group();player.add(jetGroup);
// fuselage: angular stealth body (original design, F-35-style grammar, no brand)
function shapeMesh(pts,depth,mat){const sh=new THREE.Shape();sh.moveTo(pts[0][0],pts[0][1]);
 for(let i=1;i<pts.length;i++)sh.lineTo(pts[i][0],pts[i][1]);
 const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.5,bevelSize:.5,bevelSegments:1});
 const m=new THREE.Mesh(g,mat);m.castShadow=true;return m;}
{ // top-view fuselage silhouette extruded vertically
 const fus=shapeMesh([[0,11],[2.2,5],[3.4,-1],[3,-7],[1.8,-9.5],[-1.8,-9.5],[-3,-7],[-3.4,-1],[-2.2,5]],2.6,M.jet);
 fus.rotation.x=Math.PI/2;fus.position.y=1.4;jetGroup.add(fus);
 const nose=new THREE.Mesh(new THREE.ConeGeometry(1.7,7,6),M.jetDark);
 nose.rotation.x=-Math.PI/2;nose.position.set(0,.2,13.5);nose.castShadow=true;jetGroup.add(nose);
 // canopy bubble
 const can=sph(2.1,M.canopy,0,1.9,5.2,jetGroup);can.scale.set(.85,.62,1.9);
 // chine edges
 [-1,1].forEach(s=>{const ch=box(.5,.5,13,M.jetDark,s*2.9,.7,1,jetGroup);ch.rotation.y=s*.14;});
 // intakes
 [-1,1].forEach(s=>{const inn=box(2.2,2,6.5,M.jetDark,s*3.6,-.2,-.5,jetGroup);inn.rotation.y=-s*.1;
  box(1.7,1.5,.4,new THREE.MeshBasicMaterial({color:0x0a0e14}),s*3.6,-.2,2.9,jetGroup);});
 // nozzle + afterburner cone
 cyl(1.7,2.1,2.6,M.jetDark,0,.1,-10.2,14,jetGroup).rotation.x=Math.PI/2;
 window.__burner=new THREE.Mesh(new THREE.ConeGeometry(1.55,9,16,1,true),
  new THREE.MeshBasicMaterial({color:0x66c2ff,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 window.__burner.rotation.x=Math.PI/2;window.__burner.position.set(0,.1,-16);jetGroup.add(window.__burner);
 window.__burnerCore=new THREE.Mesh(new THREE.ConeGeometry(.85,6,14,1,true),
  new THREE.MeshBasicMaterial({color:0xffd27a,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 window.__burnerCore.rotation.x=Math.PI/2;window.__burnerCore.position.set(0,.1,-14.4);jetGroup.add(window.__burnerCore);
 // nav lights
 window.__navL=sph(.42,new THREE.MeshBasicMaterial({color:0xff3333}),-11.6,.4,-4.4,jetGroup);
 window.__navR=sph(.42,new THREE.MeshBasicMaterial({color:0x33ff77}),11.6,.4,-4.4,jetGroup);
 sph(.4,new THREE.MeshBasicMaterial({color:0xffffff}),0,.6,-11.6,jetGroup);}
// wings (fold/unfold on transform)
function makeWing(side){const g=new THREE.Group();g.position.set(side*2.6,.5,-1);jetGroup.add(g);
 const w=shapeMesh([[0,3.4],[side*9.4,-2.6],[side*9.4,-4.6],[0,-5.2]],.55,M.jet);
 w.rotation.x=Math.PI/2;g.add(w);
 const tip=box(.5,1.7,2.6,M.jetDark,side*9.2,.7,-3.6,g);tip.rotation.z=-side*.35;
 const flap=box(6.4,.4,1.7,M.jetDark,side*5.4,-.1,-5.1,g);
 // gold crescent-ish roundel (abstract circle)
 const rd=new THREE.Mesh(new THREE.CircleGeometry(1.5,20),new THREE.MeshBasicMaterial({color:0xffd77a}));
 rd.rotation.x=-Math.PI/2;rd.position.set(side*6.2,.62,-2.6);g.add(rd);
 return g;}
const wingL=makeWing(-1),wingR=makeWing(1);
// twin canted tails + stabilators
[-1,1].forEach(s=>{const t=shapeMesh([[0,0],[0,4.6],[2.6,4.6],[3.4,0]],.45,M.jet);
 t.position.set(s*2.5,1,-9.6);t.rotation.z=-s*.42;t.rotation.y=s*.12;jetGroup.add(t);
 const st=shapeMesh([[0,1.4],[s*5.4,-1.6],[s*5.4,-3],[0,-3.2]],.45,M.jetDark);
 st.rotation.x=Math.PI/2;st.position.set(s*2.2,.2,-7.4);jetGroup.add(st);});
// rider: smiling pilot in white thobe + red-check ghutra, visible above canopy line
const rider=new THREE.Group();rider.position.set(0,2.2,4.4);rider.scale.setScalar(1.3);jetGroup.add(rider);
{const torso=cyl(1.25,1.6,3.4,M.thobe,0,1.2,0,12,rider);
 const head=sph(1.45,M.skin,0,3.9,0,rider);
 const ghutra=new THREE.Mesh(new THREE.ConeGeometry(1.85,2.6,10),new THREE.MeshStandardMaterial({color:0xc23b2e,roughness:.85}));
 ghutra.position.set(0,5.1,-.25);ghutra.castShadow=true;rider.add(ghutra);
 const band=new THREE.Mesh(new THREE.TorusGeometry(1.5,.24,8,20),M.jetDark);
 band.rotation.x=Math.PI/2.25;band.position.set(0,4.85,.1);rider.add(band);
 sph(.17,new THREE.MeshBasicMaterial({color:0x1a1a1a}),-.52,4.05,1.32,rider);
 sph(.17,new THREE.MeshBasicMaterial({color:0x1a1a1a}),.52,4.05,1.32,rider);
 const smile=new THREE.Mesh(new THREE.TorusGeometry(.55,.11,8,16,Math.PI),new THREE.MeshBasicMaterial({color:0x7a3b1e}));
 smile.position.set(0,3.55,1.36);smile.rotation.z=Math.PI;rider.add(smile);
 window.__armL=cyl(.42,.42,3.2,M.thobe,-1.9,1.5,.7,8,rider);window.__armL.rotation.z=.75;window.__armL.rotation.x=-.5;
 window.__armR=cyl(.42,.42,3.2,M.thobe,1.9,1.5,.7,8,rider);window.__armR.rotation.z=-.75;window.__armR.rotation.x=-.5;
 // jetpack tanks behind rider (visible in jetpack mode)
 window.__tanks=new THREE.Group();window.__tanks.position.set(0,1.4,-2.1);rider.add(window.__tanks);
 [-1,1].forEach(s=>{cyl(.85,.85,3.6,M.jetDark,s*.95,0,0,12,window.__tanks);
  sph(.85,M.gold,s*.95,1.9,0,window.__tanks);cyl(.5,.75,1,M.gold,s*.95,-2.2,0,10,window.__tanks);});}
// halo (grows with faith)
const halo=new THREE.Mesh(new THREE.TorusGeometry(3.4,.34,12,40),
 new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff3c0,emissiveIntensity:1.5,roughness:.2}));
halo.rotation.x=Math.PI/2.4;halo.position.set(0,8.6,4.4);jetGroup.add(halo);
const halo2=new THREE.Mesh(new THREE.TorusGeometry(4.3,.2,10,40),
 new THREE.MeshStandardMaterial({color:0xffd77a,emissive:0xffc94d,emissiveIntensity:1.2,roughness:.2}));
halo2.rotation.x=Math.PI/1.8;halo2.position.copy(halo.position);jetGroup.add(halo2);
const haloLight=new THREE.PointLight(0xfff0c0,1.2,90);haloLight.position.set(0,9,4);jetGroup.add(haloLight);
// contrail / smoke particles
const PMAX=420,pGeo=new THREE.BufferGeometry(),pPos=new Float32Array(PMAX*3),pLife=new Float32Array(PMAX);
pGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const particles=new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xffffff,size:2.6,transparent:true,opacity:.55,depthWrite:false}));
scene.add(particles);let pIdx=0;
function puff(x,y,z,life=1.4){pPos[pIdx*3]=x;pPos[pIdx*3+1]=y;pPos[pIdx*3+2]=z;pLife[pIdx]=life;pIdx=(pIdx+1)%PMAX;}
// airship + modern planes
const airship=new THREE.Group();scene.add(airship);
{const body=sph(26,new THREE.MeshStandardMaterial({color:0xf2e7cf,roughness:.5}),0,0,0,airship);body.scale.set(2.6,1,1);
 const stripe=sph(26.3,new THREE.MeshStandardMaterial({color:0x1e7a4a,roughness:.5}),0,-4,0,airship);stripe.scale.set(2.6,.55,1.01);
 box(30,9,12,M.cream,0,-27,0,airship);
 for(let i=0;i<8;i++)box(2.6,3,.4,M.glass,-12+i*3.5,-26,6.2,airship);
 // Arabic banner canvas
 const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');
 g.fillStyle='#14532d';g.fillRect(0,0,1024,160);g.fillStyle='#ffd77a';g.font='bold 92px Tahoma';g.textAlign='center';
 g.fillText('نور المدينة 🕌',512,112);
 const bt=new THREE.CanvasTexture(c);bt.colorSpace=THREE.SRGBColorSpace;
 [-1,1].forEach(s=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(88,14),new THREE.MeshBasicMaterial({map:bt,side:THREE.DoubleSide}));
  b.position.set(0,-6,s*26.6);if(s<0)b.rotation.y=Math.PI;airship.add(b);});
 [-1,1].forEach(s=>{const f=box(3,20,12,M.greenDome,-64,s*11,0,airship);f.rotation.x=s*.6;});
 window.__prop=box(.8,15,2.2,M.jetDark,-34,-27,0,airship);
 sph(2,new THREE.MeshBasicMaterial({color:0xff4444}),0,28,0,airship);}
const planes=[];
function makePlane(col){const g=new THREE.Group();scene.add(g);
 const body=cyl(3.2,3.2,34,M.white,0,0,0,14,g);body.rotation.z=Math.PI/2;
 const nose=sph(3.2,M.white,17,0,0,g);nose.scale.set(1.5,1,1);
 box(5,1.2,30,new THREE.MeshStandardMaterial({color:col,roughness:.5}),-1,-1,0,g);
 box(4,10,1.2,new THREE.MeshStandardMaterial({color:col,roughness:.5}),-16,5,0,g);
 box(3.4,1,13,M.white,-16,1,0,g);
 [-1,1].forEach(s=>{cyl(1.7,1.7,6,M.jetDark,2,-3.4,s*9,12,g).rotation.z=Math.PI/2;
  sph(.55,new THREE.MeshBasicMaterial({color:s<0?0xff3333:0x33ff77}),-1,0,s*15.4,g);});
 for(let i=0;i<10;i++)box(1.6,1.6,.3,M.glass,-12+i*3,1.2,3.15,g);
 return g;}
planes.push({g:makePlane(0x1e7a4a),r:1500,h:430,sp:.021,ph:0});
planes.push({g:makePlane(0x2456a6),r:1750,h:520,sp:-.016,ph:2.4});
planes.push({g:makePlane(0xc9971c),r:1300,h:360,sp:.027,ph:4.4});
// birds
const birds=[];for(let i=0;i<26;i++){const b=new THREE.Group();
 const w1=box(3.4,.18,1.1,M.white,-1.7,0,0,b),w2=box(3.4,.18,1.1,M.white,1.7,0,0,b);
 b.userData={w1,w2,a:srnd()*6.28,r:300+srnd()*700,h:120+srnd()*160,sp:.05+srnd()*.06};scene.add(b);birds.push(b);}
buildPalms();
// ---------- collectibles ----------
const pathOrder=['prophet','baqi','ghamama','railway','seven','qiblatain','biruthman','uhud','martyrs','rumah','sela','qubawalk','jumuah','quba','awali','ayr','aqiq','darmadinah','fahd','airport'];
const orbs=[],chests=[],pickups=[];
const orbMat=new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffd77a,emissiveIntensity:2.2,roughness:.2});
function addOrb(x,y,z){const o=sph(2.8,orbMat,x,y,z);o.castShadow=false;
 orbs.push({m:o,taken:false,ph:Math.random()*6});}
pathOrder.forEach((id,i)=>{const L=LANDMARKS.find(l=>l.id===id),N=LANDMARKS.find(l=>l.id===pathOrder[(i+1)%pathOrder.length]);
 for(let k=0;k<8;k++){const t=k/8,x=L.x+(N.x-L.x)*t,z=L.z+(N.z-L.z)*t;
  if(Math.hypot(x,z)<300)continue; // keep respectful distance from mosque center
  addOrb(x,85+Math.sin(t*Math.PI)*55+((k%3)*9),z);}});
const chestMat=new THREE.MeshStandardMaterial({color:0x8a5a1e,roughness:.55});
for(let i=0;i<16;i++){const L=LANDMARKS[i%LANDMARKS.length];const a=srnd()*6.28;
 const x=L.x+Math.cos(a)*(L.r*.75),z=L.z+Math.sin(a)*(L.r*.75);if(Math.hypot(x,z)<320)continue;
 const g=new THREE.Group();g.position.set(x,78+srnd()*50,z);scene.add(g);
 box(9,6,7,chestMat,0,0,0,g);const lid=box(9.4,3,7.4,M.gold,0,4.2,0,g);
 box(2,3,.6,M.gold,0,1.6,3.7,g);sph(2.2,orbMat,0,8,0,g);
 chests.push({g,lid,opened:false,ph:srnd()*6});}
const pickupKinds=[['dates','🌴 تمر عجوة +طاقة',0xb5651d],['water','💧 ماء +طاقة',0x3d9be9],['honey','🍯 عسل توربو',0xffb300],['magnet','🧲 مغناطيس نور',0xc23b2e],['shield','🛡️ درع',0x7be4ff],['x2','✖️2 نقاط',0xffd700]];
for(let i=0;i<34;i++){const a=srnd()*6.28,r=380+srnd()*1050;const k=pickupKinds[i%pickupKinds.length];
 const m=sph(3,new THREE.MeshStandardMaterial({color:k[2],emissive:k[2],emissiveIntensity:.7,roughness:.35}),
  Math.cos(a)*r,80+srnd()*110,Math.sin(a)*r);m.castShadow=false;
 pickups.push({m,kind:k[0],label:k[1],taken:false,ph:srnd()*6});}
// obstacles: cranes, dust devils, pigeon flocks (gentle bounce)
const obstacles=[];
for(let i=0;i<9;i++){const a=srnd()*6.28,r=520+srnd()*800,x=Math.cos(a)*r,z=Math.sin(a)*r;
 cyl(2,2.6,120,M.gold,x,60,z,8);const arm=box(74,3,3,M.gold,x,122,z);arm.rotation.y=srnd()*3;
 obstacles.push({x,z,r:26,type:'crane'});}
for(let i=0;i<6;i++){const a=srnd()*6.28,r=600+srnd()*800,x=Math.cos(a)*r,z=Math.sin(a)*r;
 const d=new THREE.Mesh(new THREE.ConeGeometry(26,120,14,1,true),
  new THREE.MeshBasicMaterial({color:0xd9bd8d,transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide}));
 d.position.set(x,60,z);scene.add(d);obstacles.push({x,z,r:34,type:'dust',m:d});}
// ---------- audio (WebAudio synth, no Quran/adhan) ----------
let AC=null,master=null,jetOsc=null,jetGain=null,windGain=null,muted=false,volume=.7;
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();
 master=AC.createGain();master.gain.value=volume;master.connect(AC.destination);
 jetOsc=AC.createOscillator();jetOsc.type='sawtooth';jetOsc.frequency.value=70;
 const jf=AC.createBiquadFilter();jf.type='lowpass';jf.frequency.value=520;
 jetGain=AC.createGain();jetGain.gain.value=0;jetOsc.connect(jf).connect(jetGain).connect(master);jetOsc.start();
 const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const noise=AC.createBufferSource();noise.buffer=buf;noise.loop=true;
 const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=700;
 windGain=AC.createGain();windGain.gain.value=0;noise.connect(wf).connect(windGain).connect(master);noise.start();
}catch(e){}}
function tone(f,dur=.18,type='sine',vol=.25,slide=0){if(!AC||muted)return;const o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),AC.currentTime+dur);
 g.gain.setValueAtTime(vol,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+dur);
 o.connect(g).connect(master);o.start();o.stop(AC.currentTime+dur);}
const sfx={collect:c=>tone(660+c*60,.22,'sine',.3,420),chest:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.32,'triangle',.32),i*95)),
 bell:()=>{tone(880,.9,'sine',.28);tone(1320,.7,'sine',.16);},near:()=>tone(240,.3,'sawtooth',.16,700),
 pickup:()=>tone(520,.25,'triangle',.28,380),transform:()=>tone(180,.55,'sawtooth',.22,720),
 level:()=>[440,554,659,880].forEach((f,i)=>setTimeout(()=>tone(f,.3,'triangle',.3),i*110)),
 bird:()=>tone(1900+Math.random()*600,.12,'sine',.05,500),plane:()=>tone(120,.9,'sawtooth',.05,60)};
// ---------- state ----------
const S={started:false,paused:false,mode:'path',jetMode:true,transformT:1,camMode:0,timeIdx:0,
 pos:new THREE.Vector3(0,150,560),heading:Math.PI,pitch:0,bank:0,speed:0,throttle:.45,
 score:0,combo:1,comboT:0,coins:0,keys:0,faith:0,energy:85,xp:0,level:1,dist:0,
 magnetT:0,shield:false,x2T:0,turboT:0,chapter:0,visitedCount:0,nearT:0};
const chapters=[
 {t:'الفصل 1: الوصول إلى مدينة النور',b:'وصلتَ المدينة المنورة بجيتك المجنّح. المسجد النبوي وقبته الخضراء أمامك، والبقيع شرقًا والغمامة غربًا. طِر باحترام حول المعالم واجمع كرات النور.',g:'🎯 زر المسجد النبوي والبقيع والغمامة'},
 {t:'الفصل 2: طريق الخندق',b:'اتجه شمال غرب إلى المساجد السبعة وجبل سلع ومسجد القبلتين، حيث تحوّلت القبلة وحُفر الخندق. افتح صناديق الكنز في الطريق.',g:'🎯 زر المساجد السبعة والقبلتين وسلع'},
 {t:'الفصل 3: عند جبل أحد',b:'شمالًا ينتظرك جبل أحد الذي يحبنا ونحبه، ومقبرة الشهداء وجبل الرماة. مرّ بسلام واعتبار واجمع النور.',g:'🎯 زر أحد والشهداء والرماة'},
 {t:'الفصل 4: قباء والعوالي',b:'جنوبًا مسجد قباء أول مسجد أُسس على التقوى، وممشى قباء وبساتين العوالي وتمر العجوة. تزود بالتمر والماء.',g:'🎯 زر قباء والجمعة والعوالي'},
 {t:'الفصل 5: المدينة كاملة',b:'أكمل جولة المدينة: وادي العقيق ومتحف دار المدينة ومجمع الملك فهد والمطار وجبل عير. هالتك تكتمل بنور المدينة كلها.',g:'🎯 زر بقية المعالم حتى تكتمل الهالة'}];
const missions=[['اجمع 30 كرة نور',()=>S.score>=300],['زر 6 معالم',()=>S.visitedCount>=6],
 ['افتح 3 صناديق كنز',()=>S.keys>=3],['حوّل الجيت بـ G',()=>S.transformed],['طِر 5 كم',()=>S.dist>=5]];
function toast(msg,ms=2600){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');
 clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add('hidden'),ms);}
function floatNum(txt){const d=document.createElement('div');d.className='floatNum';d.textContent=txt;
 d.style.left=(44+Math.random()*14)+'%';d.style.top='42%';$('hud').appendChild(d);setTimeout(()=>d.remove(),1350);}
function showStory(i){S.chapter=Math.min(i,chapters.length-1);const c=chapters[S.chapter];
 $('storyTitle').textContent=c.t;$('storyBody').textContent=c.b;$('storyGoal').textContent=c.g;
 $('storyCard').classList.remove('hidden');$('chapterPill').textContent='📖 الفصل '+(S.chapter+1)+'/5';S.paused=true;}
$('storyBtn').onclick=()=>{$('storyCard').classList.add('hidden');S.paused=false;initAudio();};
$('restBtn').onclick=()=>{S.energy=90;$('restCard').classList.add('hidden');S.paused=false;toast('🌴 تزودت بالتمر والماء، أكمل الرحلة');};
function addFaith(n){S.faith=Math.min(100,S.faith+n);const s=.75+S.faith/100*1.15;halo.scale.setScalar(s);halo2.scale.setScalar(s);
 haloLight.intensity=.8+S.faith/100*2.2;}
function addScore(n){S.score+=n*S.combo*(S.x2T>0?2:1);S.xp+=n;
 if(S.xp>=S.level*260){S.level++;S.xp=0;sfx.level();toast('⬆️ مستوى '+S.level+'! هالة أكبر وأجنحة أسرع');addFaith(4);}}
function burst(x,y,z,n=26){for(let i=0;i<n;i++)puff(x+(Math.random()-.5)*14,y+(Math.random()-.5)*14,z+(Math.random()-.5)*14,1+Math.random());}
// input
const keys={};let joyX=0,joyY=0,mouseDX=0,mouseDY=0;
addEventListener('keydown',e=>{keys[e.code]=true;
 if(e.code==='KeyF')toggleMode();if(e.code==='KeyT')cycleTime();if(e.code==='KeyG')toggleJet();
 if(e.code==='KeyC'){S.camMode=(S.camMode+1)%3;toast(['🎥 كاميرا خلفية','🎥 كاميرا قريبة','🎥 كاميرا سينمائية'][S.camMode]);}
 if(e.code==='KeyP'){S.paused=!S.paused;toast(S.paused?'⏸️ إيقاف':'▶️ أكمل');}
 if(e.code==='KeyM')toggleMute();});
addEventListener('keyup',e=>keys[e.code]=false);
let dragging=false,lx=0,ly=0;
canvas.addEventListener('pointerdown',e=>{dragging=true;lx=e.clientX;ly=e.clientY;});
addEventListener('pointerup',()=>dragging=false);
addEventListener('pointermove',e=>{if(!dragging)return;mouseDX+=(e.clientX-lx)*.004;mouseDY+=(e.clientY-ly)*.004;lx=e.clientX;ly=e.clientY;});
function toggleMode(){S.mode=S.mode==='path'?'free':'path';
 $('modePill').textContent=S.mode==='path'?'🛤️ وضع المسار':'🧭 استكشاف حر';
 toast(S.mode==='path'?'🛤️ وضع المسار: اتبع كرات النور':'🧭 استكشاف حر: سياحة دينية بلا مسار');}
function toggleJet(){S.jetMode=!S.jetMode;S.transformed=true;sfx.transform();
 $('jetPill').textContent=S.jetMode?'🦅 مقاتلة مجنّحة':'🚀 جيت باك';
 toast(S.jetMode?'🦅 تحوّلت إلى مقاتلة مجنّحة! سرعة وحارق لاحق':'🚀 وضع الجيت باك: تحويم ومناورة هادئة');burst(S.pos.x,S.pos.y,S.pos.z,20);}
function toggleMute(){muted=!muted;$('sndBtn').textContent=muted?'🔇':'🔊';if(master)master.gain.value=muted?0:volume;}
$('sndBtn').onclick=()=>{initAudio();toggleMute();};
$('volSlider').oninput=e=>{volume=e.target.value/100;if(master&&!muted)master.gain.value=volume;};
const times=[{n:'نهار',top:0x3d7ac2,bot:0xdff0fa,sun:2.7,hemi:.95,fog:0xd7e9f4,glow:0,lamp:.25},
 {n:'غروب',top:0x3a4a8f,bot:0xffb36b,sun:1.5,hemi:.55,fog:0xf2c48d,glow:.7,lamp:1.4},
 {n:'ليل',top:0x060d26,bot:0x16304f,sun:.35,hemi:.32,fog:0x0d1c33,glow:2.2,lamp:2.6}];
function cycleTime(){S.timeIdx=(S.timeIdx+1)%3;const t=times[S.timeIdx];
 skyMat.uniforms.top.value.setHex(t.top);skyMat.uniforms.bot.value.setHex(t.bot);
 sun.intensity=t.sun;hemi.intensity=t.hemi;scene.fog.color.setHex(t.fog);
 mosqueGlow.intensity=t.glow*900;lampMat.emissiveIntensity=t.lamp;
 (window.__pillars||[]).forEach(p=>p.material.opacity=S.timeIdx===2?.16:S.timeIdx===1?.07:0);
 LANDMARKS.forEach(L=>L.beam.material.opacity=(S.timeIdx===2&&!L.visited)?.13:0);
 toast('🌅 الزمن: '+t.n);}
$('startBtn').onclick=()=>{S.started=true;$('start').style.display='none';initAudio();showStory(0);};
// touch
const joyBase=$('joyBase'),joyKnob=$('joyKnob');let joyId=null;
joyBase.addEventListener('pointerdown',e=>{joyId=e.pointerId;joyBase.setPointerCapture(joyId);joyMove(e);});
joyBase.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e);});
joyBase.addEventListener('pointerup',()=>{joyId=null;joyX=joyY=0;joyKnob.style.transform='translate(0,0)';});
function joyMove(e){const r=joyBase.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
 let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}joyX=dx;joyY=dy;
 joyKnob.style.transform=`translate(${dx*38}px,${dy*38}px)`;}
let touchBoost=false,touchBrake=false;
const hold=(id,set)=>{const el=$(id);el.addEventListener('pointerdown',e=>{e.preventDefault();set(true);});
 el.addEventListener('pointerup',()=>set(false));el.addEventListener('pointerleave',()=>set(false));};
hold('btnBoost',v=>touchBoost=v);hold('btnBrake',v=>touchBrake=v);
$('btnMode').onclick=toggleMode;$('btnTime').onclick=cycleTime;$('btnJet').onclick=toggleJet;
$('btnStory').onclick=()=>showStory(S.chapter);
$('btnPhoto').onclick=()=>{renderer.render(scene,camera);const a=document.createElement('a');
 a.download='madinah-jet.png';a.href=canvas.toDataURL('image/png');a.click();toast('📸 تم حفظ الصورة');};
$('throttle').oninput=e=>S.throttle=e.target.value/100;
function updateQuest(){$('quest').innerHTML='<b>🕌 معالم المدينة '+S.visitedCount+'/'+LANDMARKS.length+'</b><br>'+
 LANDMARKS.map(L=>`<span class="${L.visited?'done':''}">${L.visited?'✅':'⬜'} ${L.name}</span>`).join('<br>');
 $('missions').innerHTML='<b>🎯 مهام اليوم</b><br>'+missions.map(m=>`<span class="${m[1]()?'done':''}">${m[1]()?'✅':'⬜'} ${m[0]}</span>`).join('<br>');}
updateQuest();
// ---------- main loop ----------
const clockT=new THREE.Clock();let elapsed=0,saveT=0;
try{const sv=JSON.parse(localStorage.getItem('madinahJet')||'null');
 if(sv){S.score=sv.score||0;S.coins=sv.coins||0;S.level=sv.level||1;addFaith(sv.faith||0);
  (sv.visited||[]).forEach(id=>{const L=LANDMARKS.find(l=>l.id===id);if(L&&!L.visited){L.visited=true;S.visitedCount++;}});updateQuest();}}catch(e){}
const compassNames=['شمال','شمال شرق','شرق','جنوب شرق','جنوب','جنوب غرب','غرب','شمال غرب'];
let frameCount=0;const STILL=new URLSearchParams(location.search).get('still');
function animate(){requestAnimationFrame(animate);frameCount++;if(STILL&&frameCount>70)return;const dt=Math.min(clockT.getDelta(),.05);elapsed+=dt;
 if(S.started&&!S.paused){
  // flight physics: fighter bank-to-turn, pitch, throttle, afterburner
  const bankIn=(keys.KeyA||keys.ArrowLeft?-1:0)+(keys.KeyD||keys.ArrowRight?1:0)+joyX;
  const pitchIn=(keys.ArrowUp?-1:0)+(keys.ArrowDown?1:0)+joyY;
  if(keys.KeyW)S.throttle=Math.min(1,S.throttle+dt*.55);
  if(keys.KeyS)S.throttle=Math.max(0,S.throttle-dt*.55);
  $('throttle').value=S.throttle*100;
  const boost=(keys.Space||touchBoost)&&S.energy>2,brake=keys.ShiftLeft||keys.ShiftRight||touchBrake;
  const maxSp=(S.jetMode?175:88)*(1+S.level*.03)*(S.turboT>0?1.35:1);
  let target=S.throttle*maxSp;if(boost)target=maxSp*1.55;if(brake)target=S.jetMode?26:6;
  S.speed+=(target-S.speed)*Math.min(1,dt*(boost?1.5:.85));
  const bankTarget=THREE.MathUtils.clamp(bankIn,-1,1)*(S.jetMode?1.05:.6);
  S.bank+=(bankTarget-S.bank)*Math.min(1,dt*4.2);
  S.heading-=S.bank*dt*(S.jetMode?1.25:.9)*(0.45+S.speed/maxSp*.75);
  S.heading-=mouseDX;mouseDX*=.55;
  const pitchTarget=THREE.MathUtils.clamp(-pitchIn,-1,1)*.62+mouseDY*2.2;mouseDY*=.55;
  S.pitch+=(THREE.MathUtils.clamp(pitchTarget,-.75,.75)-S.pitch)*Math.min(1,dt*3.4);
  const vx=Math.sin(S.heading)*Math.cos(S.pitch),vz=Math.cos(S.heading)*Math.cos(S.pitch),vy=Math.sin(S.pitch);
  S.pos.x+=vx*S.speed*dt;S.pos.z+=vz*S.speed*dt;S.pos.y+=vy*S.speed*dt;
  if(!S.jetMode&&brake)S.pos.y+=Math.sin(elapsed*2.2)*dt*3; // hover bob
  S.dist+=S.speed*dt/520;
  // respectful keep-out: never low over Prophet's Mosque / Baqi
  const dMosque=Math.hypot(S.pos.x,S.pos.z);
  if(dMosque<330&&S.pos.y<235){S.pos.y=235;if(elapsed-S.nearT>6){S.nearT=elapsed;toast('🕌 ارتفاع محترم فوق المسجد النبوي');}}
  const baqi=LANDMARKS.find(l=>l.id==='baqi');
  if(Math.hypot(S.pos.x-baqi.x,S.pos.z-baqi.z)<150&&S.pos.y<150)S.pos.y=150;
  S.pos.y=THREE.MathUtils.clamp(S.pos.y,26,640);
  const rr=Math.hypot(S.pos.x,S.pos.z);if(rr>2350){S.pos.x*=2350/rr;S.pos.z*=2350/rr;toast('🧭 حدود خريطة المدينة');}
  // energy
  S.energy-=(boost?5.2:1.15)*dt*(0.5+S.throttle);
  if(S.energy<=0){S.energy=0;S.paused=true;$('restCard').classList.remove('hidden');}
  if(S.comboT>0){S.comboT-=dt;if(S.comboT<=0)S.combo=1;}
  if(S.magnetT>0)S.magnetT-=dt;if(S.x2T>0)S.x2T-=dt;if(S.turboT>0)S.turboT-=dt;
  // transform animation
  S.transformT+=((S.jetMode?1:0)-S.transformT)*Math.min(1,dt*3.2);
  const fold=1-S.transformT;
  wingL.rotation.z=fold*1.25;wingR.rotation.z=-fold*1.25;
  wingL.scale.setScalar(.45+.55*S.transformT);wingR.scale.setScalar(.45+.55*S.transformT);
  jetGroup.scale.setScalar(.5+.22*S.transformT);
  if(window.__tanks)window.__tanks.visible=fold>.35;
  rider.position.y=2.2+fold*1.6;
  // afterburner visuals + contrails
  const burn=boost?1:S.throttle*.45;
  window.__burner.material.opacity=burn*.75;window.__burnerCore.material.opacity=burn*.9;
  window.__burner.scale.set(1,1,.6+burn*1.5+Math.sin(elapsed*40)*.12);
  if(S.speed>55&&Math.random()<.85){const bx=S.pos.x-vx*15,bz=S.pos.z-vz*15;
   puff(bx-Math.cos(S.heading)*8,S.pos.y-1,bz+Math.sin(S.heading)*8,1.5);
   puff(bx+Math.cos(S.heading)*8,S.pos.y-1,bz-Math.sin(S.heading)*8,1.5);}
  // audio follow
  if(AC&&!muted){jetGain.gain.value=.015+S.throttle*.05+(boost?.05:0);
   jetOsc.frequency.value=62+S.speed*.85+(boost?55:0);windGain.gain.value=Math.min(.14,S.speed/1600);}
  // collect orbs
  orbs.forEach(o=>{if(o.taken)return;o.m.position.y+=Math.sin(elapsed*2.4+o.ph)*dt*3;
   o.m.rotation.y+=dt*2;
   let d=o.m.position.distanceTo(S.pos);
   if(S.magnetT>0&&d<130){o.m.position.lerp(S.pos,dt*3.2);d=o.m.position.distanceTo(S.pos);}
   if(d<17){o.taken=true;o.m.visible=false;S.combo=Math.min(9,S.combo+ (S.comboT>0?1:0));S.comboT=4;
    addScore(10);S.coins+=2;addFaith(.35);sfx.collect(S.combo);floatNum('⭐ +'+(10*S.combo));burst(o.m.position.x,o.m.position.y,o.m.position.z,10);}});
  chests.forEach(c=>{if(c.opened)return;c.g.position.y+=Math.sin(elapsed*1.8+c.ph)*dt*2.4;c.g.rotation.y+=dt*.7;
   if(c.g.position.distanceTo(S.pos)<22){c.opened=true;c.lid.rotation.x=-1.9;S.keys++;S.coins+=60;addScore(80);addFaith(2.4);
    sfx.chest();floatNum('🎁 +60🪙');toast('🎁 صندوق كنز! +60 عملة ومفتاح نور');burst(c.g.position.x,c.g.position.y+6,c.g.position.z,34);}});
  pickups.forEach(p=>{if(p.taken)return;p.m.position.y+=Math.sin(elapsed*2.6+p.ph)*dt*3;p.m.rotation.y+=dt*2.4;
   if(p.m.position.distanceTo(S.pos)<18){p.taken=true;p.m.visible=false;sfx.pickup();floatNum(p.label);
    if(p.kind==='dates')S.energy=Math.min(100,S.energy+26);
    if(p.kind==='water')S.energy=Math.min(100,S.energy+20);
    if(p.kind==='honey'){S.turboT=6;S.energy=Math.min(100,S.energy+10);}
    if(p.kind==='magnet')S.magnetT=14;if(p.kind==='shield')S.shield=true;if(p.kind==='x2')S.x2T=20;
    addScore(15);}});
  // obstacles gentle bounce
  obstacles.forEach(o=>{if(o.m)o.m.rotation.y+=dt*2.2;
   const d=Math.hypot(S.pos.x-o.x,S.pos.z-o.z);
   if(d<o.r&&S.pos.y<150){if(S.shield){S.shield=false;toast('🛡️ الدرع حماك!');}
    else{S.speed*=.45;S.combo=1;toast(o.type==='dust'?'🌪️ زوبعة رملية! أبطأتك':'🏗️ رافعة! انتبه');sfx.near();}
    S.pos.x+=(S.pos.x-o.x)/(d||1)*30;S.pos.z+=(S.pos.z-o.z)/(d||1)*30;}});
  // landmark visit + info
  let nearest=null,nd=1e9;
  LANDMARKS.forEach(L=>{const d=Math.hypot(S.pos.x-L.x,S.pos.z-L.z);if(d<nd){nd=d;nearest=L;}
   if(!L.visited&&d<L.r+70){L.visited=true;S.visitedCount++;addFaith(3.2);addScore(60);sfx.bell();
    toast('✅ زرت: '+L.name+' ('+S.visitedCount+'/'+LANDMARKS.length+')',3400);burst(L.x,130,L.z,30);updateQuest();
    if(S.visitedCount===6&&S.chapter===0)showStory(1);
    else if(S.visitedCount===11&&S.chapter===1)showStory(2);
    else if(S.visitedCount===15&&S.chapter===2)showStory(3);
    else if(S.visitedCount===19&&S.chapter===3)showStory(4);
    else if(S.visitedCount===LANDMARKS.length)toast('🤍 اكتملت هالة نور المدينة! زرت كل المعالم',6000);}});
  if(nearest&&nd<nearest.r+150){$('infoCard').classList.remove('hidden');
   $('infoTitle').textContent='🕌 '+nearest.name;$('infoBody').textContent=nearest.info;
   $('infoDist').textContent=nearest.km<.1?'قلب المدينة المنورة':
    `يبعد ${nearest.km.toFixed(1)} كم عن المسجد النبوي · اتجاه ${Math.round(nearest.brg)}° (${compassNames[Math.round(nearest.brg/45)%8]}) في الواقع`;}
  else $('infoCard').classList.add('hidden');
  // HUD
  $('score').textContent=S.score;$('combo').textContent='x'+S.combo;
  $('coins').textContent=S.coins;$('keys').textContent=S.keys;
  $('faithNum').textContent=Math.round(S.faith);$('faithFill').style.width=S.faith+'%';
  $('energyNum').textContent=Math.round(S.energy);$('energyFill').style.width=S.energy+'%';
  $('levelNum').textContent=S.level;$('xpFill').style.width=Math.min(100,S.xp/(S.level*260)*100)+'%';
  $('speed').textContent=Math.round(S.speed*3.6);$('alt').textContent=Math.round(S.pos.y);
  $('distNum').textContent=S.dist.toFixed(1);
  const headingDeg=((Math.atan2(vx,-vz)*180/Math.PI)+360)%360;
  $('compass').textContent=compassNames[Math.round(headingDeg/45)%8];
  $('speedLines').style.opacity=S.speed>120?Math.min(.85,(S.speed-120)/130):0;
  saveT+=dt;if(saveT>4){saveT=0;try{localStorage.setItem('madinahJet',JSON.stringify(
   {score:S.score,coins:S.coins,level:S.level,faith:S.faith,visited:LANDMARKS.filter(l=>l.visited).map(l=>l.id)}));}catch(e){}}
 }
 // player transform + idle animation
 player.position.copy(S.pos);
 player.rotation.set(0,S.heading,0);
 jetGroup.rotation.z=S.bank;jetGroup.rotation.x=-S.pitch*.85;
 halo.rotation.z+=dt*.9;halo2.rotation.z-=dt*1.3;
 if(window.__armL){window.__armL.rotation.x=-.5+Math.sin(elapsed*2)*.12;window.__armR.rotation.x=-.5-Math.sin(elapsed*2)*.12;}
 const strobe=(elapsed%1.1)<.08;if(window.__navL)window.__navL.visible=strobe||S.timeIdx!==2;
 if(window.__navR)window.__navR.visible=strobe||S.timeIdx!==2;
 // particles fade by sinking
 for(let i=0;i<PMAX;i++){if(pLife[i]>0){pLife[i]-=dt;pPos[i*3+1]-=dt*2.2;if(pLife[i]<=0)pPos[i*3+1]=-999;}}
 pGeo.attributes.position.needsUpdate=true;
 // airship circles player area, planes orbit city, birds flap
 const aa=elapsed*.045;airship.position.set(Math.cos(aa)*820,330+Math.sin(elapsed*.4)*16,Math.sin(aa)*820);
 airship.rotation.y=-aa;if(window.__prop)window.__prop.rotation.x+=dt*22;
 planes.forEach(p=>{const a=elapsed*p.sp+p.ph;p.g.position.set(Math.cos(a)*p.r,p.h+Math.sin(elapsed*.5+p.ph)*14,Math.sin(a)*p.r);
  p.g.rotation.y=-a+(p.sp>0?0:Math.PI);if(Math.random()<.0015)sfx.plane();});
 birds.forEach(b=>{const u=b.userData;u.a+=dt*u.sp;b.position.set(Math.cos(u.a)*u.r,u.h+Math.sin(elapsed*2+u.r)*8,Math.sin(u.a)*u.r);
  b.rotation.y=-u.a;const f=Math.sin(elapsed*11+u.r)*.75;u.w1.rotation.z=f;u.w2.rotation.z=-f;
  if(Math.random()<.0007)sfx.bird();});
 // camera: chase with FOV kick on boost
 const camDist=[72,40,96][S.camMode],camH=[20,10,34][S.camMode];
 const back=new THREE.Vector3(-Math.sin(S.heading)*camDist,camH,-Math.cos(S.heading)*camDist);
 const desired=S.pos.clone().add(back);
 camera.position.lerp(desired,Math.min(1,dt*4.4));
 camera.lookAt(S.pos.x+Math.sin(S.heading)*46,S.pos.y+4,S.pos.z+Math.cos(S.heading)*46);
 const targetFov=62+Math.max(0,S.speed-95)*.09;camera.fov+=(targetFov-camera.fov)*dt*3;camera.updateProjectionMatrix();
 sun.position.set(S.pos.x+900,1300,S.pos.z+500);sun.target.position.copy(S.pos);sun.target.updateMatrixWorld();
 drawMinimap();
 renderer.render(scene,camera);
}
function drawMinimap(){const c=$('minimap'),g=c.getContext('2d'),W=c.width,H=c.height;
 g.clearRect(0,0,W,H);g.fillStyle='rgba(10,22,40,.88)';g.beginPath();g.arc(W/2,H/2,W/2-2,0,7);g.fill();
 const sc=(W/2-8)/2400;
 LANDMARKS.forEach(L=>{const x=W/2+L.x*sc,y=H/2+L.z*sc;
  g.fillStyle=L.visited?'#7be495':'#ffd77a';g.beginPath();g.arc(x,y,L.id==='prophet'?5:3,0,7);g.fill();});
 g.fillStyle='#fff';g.font='bold 13px Tahoma';g.textAlign='center';g.fillText('ش',W/2,16);
 const px=W/2+S.pos.x*sc,py=H/2+S.pos.z*sc;
 g.save();g.translate(px,py);g.rotate(Math.atan2(Math.sin(S.heading),-Math.cos(S.heading))+Math.PI);
 g.fillStyle='#ff5a4d';g.beginPath();g.moveTo(0,-8);g.lineTo(5,6);g.lineTo(-5,6);g.closePath();g.fill();g.restore();}
animate();
// test hooks
window.__game={S,LANDMARKS,orbs,chests,player,toggleJet,toggleMode,cycleTime,showStory};
// screenshot/test autostart: ?auto=1&view=mosque|jet|quba|uhud|night|jetpack
{const q=new URLSearchParams(location.search);
 if(q.get('auto')){S.started=true;$('start').style.display='none';
  const v=q.get('view')||'mosque';
  const set=(x,y,z,h)=>{S.pos.set(x,y,z);S.heading=h;S.throttle=.5;S.speed=70;};
  if(v==='mosque')set(0,190,560,Math.PI);
  if(v==='jet')set(-260,150,300,Math.PI*.82);
  if(v==='quba'){const L=LANDMARKS.find(l=>l.id==='quba');set(L.x-60,130,L.z+330,Math.PI);}
  if(v==='uhud'){const L=LANDMARKS.find(l=>l.id==='uhud');set(L.x+40,180,L.z+560,Math.PI);}
  if(v==='night'){set(320,210,520,Math.PI*1.08);S.timeIdx=1;cycleTime();}
  if(v==='jetpack'){set(-200,140,380,Math.PI*.9);toggleJet();}
  camera.position.set(S.pos.x-Math.sin(S.heading)*58,S.pos.y+17,S.pos.z-Math.cos(S.heading)*58);}}

// ================= V4: story missions, NPC guides, ring race, garage, weather, music, achievements =================
const V4={questIdx:0,race:{on:false,idx:0,t0:0,best:+(localStorage.getItem('madinahBest')||0)},
 weather:0,weatherT:0,music:false,musicStep:0,musicT:0,photo:false,filter:0,
 ach:JSON.parse(localStorage.getItem('madinahAch')||'[]'),skin:0,up:{engine:0,magnet:0,halo:0},
 daily:JSON.parse(localStorage.getItem('madinahDaily')||'null'),balloons:[],balloonScore:0,ng:+(localStorage.getItem('madinahNG')||0)};
const $v4=(t,cls,html)=>{const d=document.createElement(t);if(cls)d.className=cls;if(html)d.innerHTML=html;return d;};
// ---- UI dock + panels ----
const dock=$v4('div','v4dock');document.body.appendChild(dock);
const panel=$v4('div','v4panel hidden');document.body.appendChild(panel);
const raceHud=$v4('div','v4race hidden');document.body.appendChild(raceHud);
const arrowHud=$v4('div','v4arrow');document.body.appendChild(arrowHud);
function showPanel(html){panel.innerHTML=html+'<button class="v4close" onclick="document.querySelector(\'.v4panel\').classList.add(\'hidden\')">إغلاق ✖</button>';panel.classList.remove('hidden');}
const dockBtn=(label,fn)=>{const b=$v4('button','',label);b.onclick=()=>{initAudio();fn();};dock.appendChild(b);return b;};
// ---- NPC guides at landmarks (respectful, outside sacred areas) ----
const npcNames=['المرشد سالم','المرشدة نورة','العم أبو فهد','المرشد يوسف','الحاجة أم خالد','المرشد عمر','الشاب ريان','المرشدة سارة'];
const npcLines=['أهلًا بك في مدينة النور! طِر حول المعالم واجمع النور.','هل جرّبت سباق الحلقات؟ زر R يبدأ السباق!','تمر العجوة يمنحك طاقة، ابحث عنه في البساتين.','زر G يحوّل جيتك بين المقاتلة والجيت باك.','الورشة تطوّر محركك وهالتك بالعملات.','صوّر أجمل لقطة بزر V، وبدّل الفلاتر!','المطر والغبار يغيّران الطيران، انتبه للرياح.','كل معلم تزوره يكبر نور هالتك.'];
const npcs=[];
LANDMARKS.slice(0,16).forEach((L,i)=>{
 if(Math.hypot(L.x,L.z)<340)return;
 const g=new THREE.Group();const a=i*2.4;g.position.set(L.x+Math.cos(a)*(L.r*.8+18),0,L.z+Math.sin(a)*(L.r*.8+18));scene.add(g);
 const robeCol=[0xffffff,0x2e5f8a,0x7a4a2b,0x3f7a52,0x5b4a8a][i%5];
 cyl(1.5,2.1,6.4,new THREE.MeshStandardMaterial({color:robeCol,roughness:.85}),0,3.2,0,10,g);
 sph(1.55,M.skin,0,7.6,0,g);
 const cap=new THREE.Mesh(new THREE.ConeGeometry(1.9,2.4,10),new THREE.MeshStandardMaterial({color:i%2?0xc23b2e:0xf5f0e0,roughness:.9}));
 cap.position.y=9.3;g.add(cap);
 sph(.18,new THREE.MeshBasicMaterial({color:0x1a1a1a}),-.55,7.8,1.4,g);
 sph(.18,new THREE.MeshBasicMaterial({color:0x1a1a1a}),.55,7.8,1.4,g);
 const armL=cyl(.45,.45,4.6,new THREE.MeshStandardMaterial({color:robeCol}),-2.3,4.6,0,8,g);
 const armR=cyl(.45,.45,4.6,new THREE.MeshStandardMaterial({color:robeCol}),2.3,4.6,0,8,g);
 armR.rotation.z=-2.4; // waving arm up
 const ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,.35,8,28),new THREE.MeshBasicMaterial({color:0xffd77a,transparent:true,opacity:.85}));
 ring.rotation.x=Math.PI/2;ring.position.y=.6;g.add(ring);
 const beam=new THREE.Mesh(new THREE.ConeGeometry(3,60,10,1,true),new THREE.MeshBasicMaterial({color:0xffd77a,transparent:true,opacity:.14,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
 beam.position.y=34;g.add(beam);
 npcs.push({g,armR,ring,name:npcNames[i%npcNames.length],line:npcLines[i%npcLines.length],ph:i*1.7,cool:0,place:L.name});
});
// ---- story quest chain ----
const questChain=[
 {id:'quba',t:'رسالة إلى قباء',b:'المرشد سالم يطلب إيصال رسالة ترحيب إلى مسجد قباء جنوبًا.',r:120},
 {id:'qiblatain',t:'نور القبلتين',b:'حلّق حول مسجد القبلتين حيث تحوّلت القبلة.',r:140},
 {id:'uhud',t:'سلام عند أحد',b:'مرّ باحترام قرب جبل أحد ومقبرة الشهداء.',r:160},
 {id:'railway',t:'قطار الحجاز',b:'زر محطة سكة حديد الحجاز التاريخية.',r:140},
 {id:'aqiq',t:'وادي العقيق',b:'اتبع وادي العقيق غرب المدينة.',r:160},
 {id:'awali',t:'تمر العوالي',b:'اجمع تمر العجوة من بساتين العوالي.',r:180},
 {id:'airport',t:'بوابة الزوار',b:'حلّق قرب مطار الأمير محمد بن عبدالعزيز.',r:180},
 {id:'prophet',t:'خاتمة النور',b:'عد وحلّق من ارتفاع محترم حول المسجد النبوي لتكتمل الرحلة.',r:300}];
const questMarker=new THREE.Mesh(new THREE.ConeGeometry(16,300,16,1,true),
 new THREE.MeshBasicMaterial({color:0x7be4ff,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
scene.add(questMarker);
function questTarget(){return LANDMARKS.find(l=>l.id===questChain[Math.min(V4.questIdx,questChain.length-1)].id);}
function showQuest(){const q=questChain[V4.questIdx];
 if(!q){showPanel('<h2>🏆 أكملت قصة نور المدينة!</h2><p>كل الرسائل وصلت. العب سباق الحلقات، طوّر جيتك في الورشة، أو ابدأ جولة جديدة بمستوى أصعب (New Game+).</p><button class="v4big" id="ngBtn">🔁 جولة جديدة +</button>');
  const b=document.getElementById('ngBtn');if(b)b.onclick=newGamePlus;return;}
 showPanel(`<h2>📜 المهمة ${V4.questIdx+1}/${questChain.length}: ${q.t}</h2><p>${q.b}</p><p>🎁 المكافأة: ${q.r} عملة · اتبع العمود السماوي والسهم أعلى الشاشة.</p>`);}
// ---- ring race ----
const rings=[];const ringMat=new THREE.MeshStandardMaterial({color:0xffd77a,emissive:0xffaa00,emissiveIntensity:1.4,roughness:.3,metalness:.6});
const ringMatNext=new THREE.MeshStandardMaterial({color:0x7be4ff,emissive:0x22aaff,emissiveIntensity:2,roughness:.3});
for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=620+Math.sin(i*2.1)*260;
 const x=Math.cos(a)*r,z=Math.sin(a)*r,y=110+((i*37)%120);
 const m=new THREE.Mesh(new THREE.TorusGeometry(26,2.2,12,40),ringMat);
 m.position.set(x,y,z);m.lookAt(Math.cos(a+.5)*r,y,Math.sin(a+.5)*r);scene.add(m);
 rings.push({m,x,y,z});}
function startRace(){V4.race.on=true;V4.race.idx=0;V4.race.t0=performance.now();
 raceHud.classList.remove('hidden');toast('🏁 سباق الحلقات بدأ! مرّ من الحلقة السماوية',3200);sfx.level();}
function endRace(){const t=(performance.now()-V4.race.t0)/1000;V4.race.on=false;raceHud.classList.add('hidden');
 const best=!V4.race.best||t<V4.race.best;if(best){V4.race.best=t;localStorage.setItem('madinahBest',t);}
 const reward=Math.max(80,Math.round(600-t*3));S.coins+=reward;addScore(200);sfx.chest();
 showPanel(`<h2>🏁 أنهيت سباق الحلقات!</h2><p>⏱️ وقتك: <b>${t.toFixed(1)} ثانية</b>${best?' — رقم قياسي جديد! 🏆':''}<br>أفضل وقت: ${V4.race.best.toFixed(1)} ثانية<br>🎁 +${reward} عملة</p><button class="v4big" onclick="window.__v4.startRace();document.querySelector('.v4panel').classList.add('hidden')">🔁 العب تاني</button>`);
 unlock('racer');}
// ---- balloons mini-game ----
function spawnBalloons(){V4.balloons.forEach(b=>scene.remove(b.g));V4.balloons=[];V4.balloonScore=0;
 for(let i=0;i<10;i++){const a=Math.random()*6.28,r=480+Math.random()*900;
  const g=new THREE.Group();g.position.set(Math.cos(a)*r,100+Math.random()*130,Math.sin(a)*r);scene.add(g);
  const col=[0xff5a4d,0x4da3ff,0xffd23f,0x7be495,0xc77dff][i%5];
  const b=sph(7,new THREE.MeshStandardMaterial({color:col,roughness:.35,emissive:col,emissiveIntensity:.35}),0,0,0,g);
  b.scale.y=1.2;cyl(.12,.12,10,M.white,0,-12,0,5,g);box(3,3,3,M.gold,0,-19,0,g);
  V4.balloons.push({g,taken:false,ph:Math.random()*6});}
 toast('🎈 لعبة البالونات: المس 10 بالونات ملوّنة!',3600);}
// ---- garage: skins + upgrades ----
const skins=[['فضي شبحي',0x8b96a3,0x2c333c],['ذهبي ملكي',0xd9a821,0x6b4a00],['أخضر المدينة',0x1e7a4a,0x0d3d24],
 ['أحمر صقر',0xc23b2e,0x4a1008],['أزرق سماوي',0x3d7ac2,0x122c4a],['بنفسجي ليلي',0x6b4a9e,0x241238],['أبيض نور',0xf5f2ea,0x9a8f74]];
function applySkin(){const s=skins[V4.skin%skins.length];M.jet.color.setHex(s[1]);M.jetDark.color.setHex(s[2]);
 toast('🎨 لون الجيت: '+s[0]);}
function showGarage(){showPanel(`<h2>🛠️ ورشة الجيت</h2><p>🪙 عملاتك: <b>${S.coins}</b></p>
 <p>🎨 اللون الحالي: <b>${skins[V4.skin%skins.length][0]}</b></p>
 <button class="v4big" id="skinBtn">🎨 بدّل اللون (50🪙)</button>
 <p>🚀 محرك مستوى ${V4.up.engine}/5 — سرعة وطاقة أكثر</p><button class="v4big" id="upEngine">طوّر المحرك (${150+V4.up.engine*120}🪙)</button>
 <p>🧲 مغناطيس مستوى ${V4.up.magnet}/5 — جذب نور أقوى</p><button class="v4big" id="upMagnet">طوّر المغناطيس (${120+V4.up.magnet*100}🪙)</button>
 <p>🤍 هالة مستوى ${V4.up.halo}/5 — نور وإيمان أسرع</p><button class="v4big" id="upHalo">طوّر الهالة (${120+V4.up.halo*100}🪙)</button>`);
 const buy=(cost,fn)=>{if(S.coins<cost){toast('🪙 عملاتك لا تكفي، اجمع كرات النور والصناديق');return;}S.coins-=cost;fn();sfx.chest();showGarage();};
 document.getElementById('skinBtn').onclick=()=>buy(50,()=>{V4.skin++;applySkin();unlock('skin');});
 document.getElementById('upEngine').onclick=()=>{if(V4.up.engine<5)buy(150+V4.up.engine*120,()=>{V4.up.engine++;S.energy=100;unlock('upgrade');});};
 document.getElementById('upMagnet').onclick=()=>{if(V4.up.magnet<5)buy(120+V4.up.magnet*100,()=>{V4.up.magnet++;unlock('upgrade');});};
 document.getElementById('upHalo').onclick=()=>{if(V4.up.halo<5)buy(120+V4.up.halo*100,()=>{V4.up.halo++;addFaith(8);unlock('upgrade');});};}
// ---- achievements + daily ----
const achDefs={first:'🌟 أول نور',racer:'🏁 بطل الحلقات',skin:'🎨 مصمم جيت',upgrade:'🛠️ مهندس الورشة',
 quest:'📜 رسول المدينة',balloon:'🎈 صياد البالونات',photo:'📸 مصور المدينة',visit10:'🕌 زائر المعالم',rich:'🪙 جامع الكنوز',night:'🌙 طيار الليل'};
function unlock(id){if(V4.ach.includes(id))return;V4.ach.push(id);localStorage.setItem('madinahAch',JSON.stringify(V4.ach));
 toast('🏆 إنجاز جديد: '+achDefs[id],3800);sfx.level();}
function showAch(){const today=new Date().toDateString();
 if(!V4.daily||V4.daily.day!==today){V4.daily={day:today,orbs:S.score,visits:S.visitedCount,done:false};
  localStorage.setItem('madinahDaily',JSON.stringify(V4.daily));}
 showPanel('<h2>🏆 الإنجازات '+V4.ach.length+'/'+Object.keys(achDefs).length+'</h2><p>'+
  Object.entries(achDefs).map(([k,v])=>`${V4.ach.includes(k)?'✅':'⬜'} ${v}`).join('<br>')+
  `</p><h2>📅 تحدي اليوم</h2><p>اجمع نورًا بقيمة 400 نقطة وزر معلمين جدد اليوم.<br>أفضل وقت سباق: ${V4.race.best?V4.race.best.toFixed(1)+' ثانية':'لم تلعب بعد'}<br>جولات New Game+: ${V4.ng}</p>`);}
function newGamePlus(){V4.ng++;localStorage.setItem('madinahNG',V4.ng);V4.questIdx=0;
 orbs.forEach(o=>{o.taken=false;o.m.visible=true;});chests.forEach(c=>{c.opened=false;c.lid.rotation.x=0;});
 S.energy=100;panel.classList.add('hidden');toast('🔁 جولة جديدة +'+V4.ng+'! النور والكنوز عادت، والمكافآت أكبر',4200);sfx.level();}
// ---- weather ----
const weathers=['☀️ صافي','🌤️ نسيم','🌧️ مطر خفيف','🌪️ غبار'];
const rainGeo=new THREE.BufferGeometry();const rainPos=new Float32Array(900*3);
for(let i=0;i<900;i++){rainPos[i*3]=(Math.random()-.5)*700;rainPos[i*3+1]=Math.random()*320;rainPos[i*3+2]=(Math.random()-.5)*700;}
rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0x9fd0ff,size:2.2,transparent:true,opacity:.75}));
rain.visible=false;scene.add(rain);
// clouds + stars + fireworks helpers (graphics)
const clouds=[];
for(let i=0;i<26;i++){const g=new THREE.Group();const a=Math.random()*6.28,r=500+Math.random()*1900;
 g.position.set(Math.cos(a)*r,420+Math.random()*180,Math.sin(a)*r);scene.add(g);
 const cm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.82});
 for(let j=0;j<5;j++){const s=sph(22+Math.random()*26,cm,(j-2)*26,Math.random()*10,Math.random()*16-8,g);s.scale.y=.45;s.castShadow=false;}
 clouds.push({g,sp:2+Math.random()*4});}
const starGeo=new THREE.BufferGeometry();const starPos=new Float32Array(700*3);
for(let i=0;i<700;i++){const a=Math.random()*6.28,e=Math.random()*1.2+.15,r=4200;
 starPos[i*3]=Math.cos(a)*Math.cos(e)*r;starPos[i*3+1]=Math.sin(e)*r;starPos[i*3+2]=Math.sin(a)*Math.cos(e)*r;}
starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:9,transparent:true,opacity:0}));
scene.add(stars);
function fireworks(x,y,z){for(let i=0;i<46;i++)puff(x+(Math.random()-.5)*90,y+(Math.random()-.5)*70,z+(Math.random()-.5)*90,1.8+Math.random());
 sfx.chest();}
function cycleWeather(){V4.weather=(V4.weather+1)%weathers.length;applyWeather();toast('الطقس: '+weathers[V4.weather]);}
function applyWeather(){rain.visible=V4.weather===2;
 scene.fog.near=V4.weather===3?420:V4.weather===2?700:1000;
 scene.fog.far=V4.weather===3?2600:V4.weather===2?3600:5600;
 if(V4.weather===2)scene.fog.color.setHex(0x9db8cc);}
// ---- generative music (calm oud-like plucks + pad, no vocals) ----
const scale=[220,261.6,293.7,329.6,392,440,523.3,587.3];
function musicTick(dt){if(!V4.music||!AC||muted)return;V4.musicT-=dt;
 if(V4.musicT<=0){V4.musicT=.42;const n=scale[(V4.musicStep*3+((V4.musicStep/8)|0))%scale.length];
  tone(n,.5,'triangle',.09);if(V4.musicStep%8===0)tone(110,2.6,'sine',.07);
  if(V4.musicStep%4===2)tone(n*2,.3,'sine',.035);V4.musicStep++;}}
// ---- photo mode ----
const filters=['none','sepia(.45) saturate(1.4)','hue-rotate(28deg) saturate(1.5)','contrast(1.18) saturate(1.25)','grayscale(.35) contrast(1.1)'];
function photoMode(){V4.photo=!V4.photo;document.getElementById('hud').style.opacity=V4.photo?0:1;
 dock.style.opacity=V4.photo?0:1;toast(V4.photo?'📸 وضع التصوير: V خروج · B فلتر · Enter حفظ':'📸 خرجت من وضع التصوير');unlock('photo');}
// dock buttons
dockBtn('📜<small>مهمة</small>',showQuest);
dockBtn('🏁<small>سباق</small>',startRace);
dockBtn('🎈<small>بالونات</small>',spawnBalloons);
dockBtn('🛠️<small>ورشة</small>',showGarage);
dockBtn('🏆<small>إنجازات</small>',showAch);
dockBtn('🌦️<small>طقس</small>',cycleWeather);
dockBtn('🎵<small>موسيقى</small>',()=>{V4.music=!V4.music;toast(V4.music?'🎵 موسيقى هادئة تعمل':'🔇 الموسيقى توقفت');});
dockBtn('📸<small>تصوير</small>',photoMode);
addEventListener('keydown',e=>{
 if(e.code==='KeyR')startRace();if(e.code==='KeyQ')showQuest();if(e.code==='KeyV')photoMode();
 if(e.code==='KeyN'){initAudio();V4.music=!V4.music;toast(V4.music?'🎵 موسيقى تعمل':'🔇 موسيقى توقفت');}
 if(e.code==='KeyB'&&V4.photo){V4.filter=(V4.filter+1)%filters.length;canvas.style.filter=filters[V4.filter];}
 if(e.code==='Enter'&&V4.photo){renderer.render(scene,camera);const a=document.createElement('a');
  a.download='madinah-photo.png';a.href=canvas.toDataURL('image/png');a.click();toast('📸 تم حفظ الصورة');}
 if(e.code==='KeyH')showGarage();});
// ---- v4 loop ----
let v4last=performance.now(),v4save=0;
function v4loop(now){requestAnimationFrame(v4loop);const dt=Math.min(.05,(now-v4last)/1000);v4last=now;
 const t=now/1000;musicTick(dt);
 // NPC wave + dialogue
 npcs.forEach(n=>{n.armR.rotation.x=Math.sin(t*5+n.ph)*.55;n.g.rotation.y=Math.atan2(S.pos.x-n.g.position.x,S.pos.z-n.g.position.z);
  n.ring.scale.setScalar(1+Math.sin(t*3+n.ph)*.12);if(n.cool>0)n.cool-=dt;
  if(S.started&&!S.paused&&n.cool<=0&&S.pos.distanceTo(n.g.position)<95){n.cool=26;
   toast(`💬 ${n.name} عند ${n.place}: ${n.line}`,5200);sfx.bell();addFaith(.6);}});
 // quest marker + arrow + completion
 const qt=questTarget();
 if(qt&&V4.questIdx<questChain.length){questMarker.visible=true;questMarker.position.set(qt.x,190,qt.z);
  questMarker.material.opacity=.16+Math.sin(t*3)*.07;questMarker.rotation.y+=dt;
  const dx=qt.x-S.pos.x,dz=qt.z-S.pos.z,dist=Math.hypot(dx,dz);
  const bearing=Math.atan2(dx,dz);let rel=bearing-S.heading;
  arrowHud.innerHTML=S.started?`📜 ${questChain[V4.questIdx].t} <span style="display:inline-block;transform:rotate(${(-rel*57.3).toFixed(0)}deg)">⬆️</span> ${Math.round(dist)}م`:'';
  if(S.started&&!S.paused&&dist<qt.r+80){const q=questChain[V4.questIdx];V4.questIdx++;
   S.coins+=q.r*(1+V4.ng*.5);addScore(120);addFaith(4);fireworks(qt.x,190,qt.z);unlock('quest');
   toast(`✅ أنجزت: ${q.t} · +${Math.round(q.r*(1+V4.ng*.5))}🪙`,4600);
   if(V4.questIdx>=questChain.length)setTimeout(showQuest,1800);}}
 else{questMarker.visible=false;arrowHud.innerHTML='';}
 // rings race
 rings.forEach((r,i)=>{r.m.rotation.z+=dt*.6;
  r.m.material=V4.race.on&&i===V4.race.idx?ringMatNext:ringMat;
  const s=V4.race.on&&i===V4.race.idx?1+Math.sin(t*6)*.09:1;r.m.scale.setScalar(s);});
 if(V4.race.on){const r=rings[V4.race.idx];
  raceHud.innerHTML=`🏁 حلقة ${V4.race.idx+1}/12 · ⏱️ ${((now-V4.race.t0)/1000).toFixed(1)}ث`;
  if(S.pos.distanceTo(r.m.position)<30){sfx.collect(V4.race.idx);burst(r.x,r.y,r.z,22);V4.race.idx++;
   if(V4.race.idx>=rings.length)endRace();else toast('⭕ حلقة! التالية سماوية',1400);}}
 // balloons
 V4.balloons.forEach(b=>{if(b.taken)return;b.g.position.y+=Math.sin(t*1.6+b.ph)*dt*7;b.g.rotation.y+=dt*.8;
  if(S.started&&S.pos.distanceTo(b.g.position)<20){b.taken=true;b.g.visible=false;V4.balloonScore++;
   S.coins+=25;addScore(40);sfx.pickup();floatNum('🎈 +25🪙');burst(b.g.position.x,b.g.position.y,b.g.position.z,16);
   if(V4.balloonScore>=10){unlock('balloon');showPanel('<h2>🎈 فزت بلعبة البالونات!</h2><p>لمست البالونات العشرة كلها. +250🪙 إجمالًا.</p>');}}});
 // weather effects
 if(V4.weather===2){rain.position.set(S.pos.x,0,S.pos.z);
  const p=rainGeo.attributes.position;for(let i=0;i<900;i++){let y=p.getY(i)-dt*260;if(y<0)y=320;p.setY(i,y);}p.needsUpdate=true;}
 if(S.started&&!S.paused&&(V4.weather===1||V4.weather===3))S.pos.x+=dt*(V4.weather===3?17:5); // wind push
 V4.weatherT+=dt;if(V4.weatherT>95){V4.weatherT=0;V4.weather=(V4.weather+1)%weathers.length;applyWeather();
  if(S.started)toast('🌦️ تغيّر الطقس: '+weathers[V4.weather]);}
 // graphics life: clouds drift, stars at night, halo sparkle
 clouds.forEach(c=>{c.g.position.x+=dt*c.sp;if(c.g.position.x>2600)c.g.position.x=-2600;});
 stars.material.opacity=S.timeIdx===2?.95:S.timeIdx===1?.3:0;
 if(S.timeIdx===2)unlock('night');
 if(S.started&&Math.random()<.25)puff(S.pos.x+(Math.random()-.5)*16,S.pos.y+7+Math.random()*5,S.pos.z+(Math.random()-.5)*16,1.1);
 // upgrade effects: engine energy regen, magnet pull, halo faith trickle
 if(S.started&&!S.paused){S.energy=Math.min(100,S.energy+dt*V4.up.engine*.55);
  if(V4.up.magnet>0)orbs.forEach(o=>{if(!o.taken&&o.m.position.distanceTo(S.pos)<42+V4.up.magnet*22)o.m.position.lerp(S.pos,dt*2.4);});
  if(V4.up.halo>0&&Math.random()<dt*.2)addFaith(.12);}
 if(S.score>0)unlock('first');if(S.visitedCount>=10)unlock('visit10');if(S.coins>=800)unlock('rich');
 v4save+=dt;if(v4save>5){v4save=0;try{localStorage.setItem('madinahV4',JSON.stringify({q:V4.questIdx,skin:V4.skin,up:V4.up}));}catch(e){}}
}
try{const sv4=JSON.parse(localStorage.getItem('madinahV4')||'null');
 if(sv4){V4.questIdx=sv4.q||0;V4.skin=sv4.skin||0;Object.assign(V4.up,sv4.up||{});applySkin();}}catch(e){}
requestAnimationFrame(v4loop);
window.__v4={V4,startRace,showQuest,showGarage,showAch,spawnBalloons,cycleWeather,photoMode,npcs,rings,questChain};
// screenshot views v4: ?auto=1&view=race|npc|balloons|weather
{const q=new URLSearchParams(location.search);const v=q.get('view');
 if(q.get('auto')&&v==='race'){startRace();const r=rings[0];S.pos.set(r.x-Math.sin(S.heading)*0,r.y,r.z+150);S.heading=Math.PI;}
 if(q.get('auto')&&v==='npc'&&npcs[0]){S.pos.set(npcs[0].g.position.x+55,60,npcs[0].g.position.z+120);S.heading=Math.PI;}
 if(q.get('auto')&&v==='balloons'){spawnBalloons();if(V4.balloons[0])S.pos.set(V4.balloons[0].g.position.x,V4.balloons[0].g.position.y,V4.balloons[0].g.position.z+150);S.heading=Math.PI;}
 if(q.get('auto')&&v==='weather'){V4.weather=2;applyWeather();S.pos.set(-260,170,420);S.heading=Math.PI*.9;}
 if(q.get('auto'))camera.position.set(S.pos.x-Math.sin(S.heading)*58,S.pos.y+17,S.pos.z-Math.cos(S.heading)*58);}
