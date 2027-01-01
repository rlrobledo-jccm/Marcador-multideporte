// Genera los iconos (marcador con balones de fútbol, baloncesto, vóley y tenis delante). Uso: node tools/logo.js
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const ROOT=process.argv[2]||path.join(__dirname,'..'),NAVY='#0b1a3a';
const pol=(r,d)=>[r*Math.cos(d*Math.PI/180),r*Math.sin(d*Math.PI/180)].map(v=>+v.toFixed(1));
const pent=(r,rot)=>[0,1,2,3,4].map(i=>pol(r,rot+72*i).join(',')).join(' ');
const L='#141414';
const futbol=()=>{let s=`<circle r="100" fill="#fff"/><polygon points="${pent(36,-90)}" fill="${L}"/>`;
  for(let i=0;i<5;i++){const a=-90+72*i,[x,y]=pol(36,a),[u,v]=pol(68,a),[cx,cy]=pol(104,a);
    s+=`<path d="M${x},${y}L${u},${v}" stroke="${L}" stroke-width="8"/><polygon transform="translate(${cx},${cy})" points="${pent(36,a+180)}" fill="${L}"/>`;}
  return s};
const basket=()=>`<circle r="100" fill="#f07f1c"/><g fill="none" stroke="${L}" stroke-width="8"><path d="M-100,0H100M0,-100V100"/><circle cx="-122" r="86"/><circle cx="122" r="86"/></g>`;
const tenis=()=>`<circle r="100" fill="#d3ea2c"/><g fill="none" stroke="#fff" stroke-width="13"><circle cx="-112" cy="-36" r="84"/><circle cx="112" cy="36" r="84"/></g>`;
const voley=()=>{const col=['#1f4fd8','#ffc91f','#fff'];let f='',l='';
  // cada borde: curva del centro al filo; cada gajo lleva dos costuras paralelas a su primer borde
  const C=pol(70,-58),E=pol(100,0),q=(A,B,D,t)=>[0,1].map(k=>(1-t)**2*A[k]+2*t*(1-t)*B[k]+t*t*D[k]);
  const rot=(p,d)=>{const c=Math.cos(d*Math.PI/180),s=Math.sin(d*Math.PI/180);return [p[0]*c-p[1]*s,p[0]*s+p[1]*c]};
  const n=p=>p.map(v=>v.toFixed(1)).join(',');
  for(let i=0;i<3;i++){const a=120*i,C1=rot(C,a),E1=rot(E,a),C2=rot(C,a+120),E2=rot(E,a+120);
    f+=`<path d="M0,0Q${n(C1)} ${n(E1)}A100,100 0 0 1 ${n(E2)}Q${n(C2)} 0,0Z" fill="${col[i]}"/>`;
    l+=`<path d="M0,0Q${n(C1)} ${n(E1)}"/>`;
    for(const t of [.36,.7]){const m=q([0,0],C2,E2,t),d=k=>n([m[0]+k[0],m[1]+k[1]]);l+=`<path d="M${n(m)}Q${d(C1)} ${d(E1)}"/>`}}
  return `${f}<g fill="none" stroke="${NAVY}" stroke-width="7">${l}</g>`};
// Marcador detrás (2-1) y los cuatro balones delante, abajo. k = tamaño del conjunto respecto al lienzo.
const DOS='M-52,-42C-50,-78 -28,-92 2,-92C34,-92 54,-74 54,-46C54,-20 36,-4 12,18L-14,42H56V72H-56V44L-4,-6C12,-22 20,-30 20,-44C20,-56 12,-63 0,-63C-13,-63 -20,-55 -22,-42Z';
const UNO='M-46,-66L2,-90H26V44H56V72H-50V44H-10V-54L-46,-38Z';
const svg=(k,bg)=>{
  const card=(x,c,d,ink)=>`<rect x="${x-106}" y="-212" width="212" height="350" rx="42" fill="${c}"/><path transform="translate(${x},-62) scale(1.15)" d="${d}" fill="${ink}"/>`;
  const balls=[futbol,basket,voley,tenis].map((f,i)=>`<g transform="translate(${-177+118*i},140) scale(.54)"><circle r="115" fill="${NAVY}"/><g clip-path="url(#c)">${f()}</g></g>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" style="display:block"><defs><clipPath id="c"><circle r="100"/></clipPath></defs>${bg}<g transform="translate(256,256) scale(${k})">${card(-114,'#1f4fd8',DOS,'#fff')}${card(114,'#f5b800',UNO,'#141414')}${balls}</g></svg>`};
const full=svg(1,`<rect width="512" height="512" fill="${NAVY}"/>`), round=svg(.94,`<rect width="512" height="512" rx="100" fill="${NAVY}"/>`);
const mask=svg(.76,`<rect width="512" height="512" fill="${NAVY}"/>`), fore=svg(.55,''); // fore: zona segura del icono adaptable de Android
const res='android/app/src/main/res/';
const out=[['icon-192.png',192,full],['icon-512.png',512,full],['apple-touch-icon.png',180,full],['icon-maskable-512.png',512,mask]];
for(const [d,k] of [['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]])out.push([`${res}mipmap-${d}/ic_launcher.png`,48*k,round],[`${res}mipmap-${d}/ic_launcher_foreground.png`,108*k,fore]);
(async()=>{const b=await chromium.launch(),p=await b.newPage();
  for(const [f,s,g] of out){await p.setViewportSize({width:s,height:s});await p.setContent(`<body style="margin:0;background:transparent">${g}`);const o=path.join(ROOT,f);fs.mkdirSync(path.dirname(o),{recursive:true});await p.screenshot({path:o,omitBackground:true})}
  await b.close()})();
