/* جرّب تشيله: ملصق الجردل بيتشد من ركنه ويرجع يلزق */
(()=>{const box=document.getElementById('peel');if(!box)return;
const cv=box.querySelector('canvas'),x=cv.getContext('2d'),grab=box.querySelector('.grab'),say=box.querySelector('.say'),go=box.querySelector('.btn');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,S=1040,OX=480,REST=44,MAX=430;
const on=new Image,off=new Image,topY=u=>251+25*((u-525)/365)**2,C=[889,topY(889)];
// حدود الملصق (الجزء اللي ممكن يتشد)
const lab=new Path2D;lab.moveTo(250,topY(250));for(let i=260;i<=868;i+=16)lab.lineTo(i,topY(i));lab.quadraticCurveTo(887,topY(887),889,290);lab.lineTo(899,530);lab.lineTo(897,800);lab.lineTo(250,800);lab.closePath();
let d=REST,v=0,ang=2.42,tug=0,tv=0,drag=null,raf=0,last=0,ready=false,auto=null,hit=1,ring=0,n=0;
const half=(m,nx,ny,s)=>{const p=new Path2D,L=1600,tx=-ny,ty=nx;p.moveTo(m[0]+tx*L,m[1]+ty*L);p.lineTo(m[0]-tx*L,m[1]-ty*L);p.lineTo(m[0]-tx*L+nx*L*s,m[1]-ty*L+ny*L*s);p.lineTo(m[0]+tx*L+nx*L*s,m[1]+ty*L+ny*L*s);p.closePath();return p};
function draw(){const k=cv.width/S;x.setTransform(k,0,0,k,0,0);
  // الجردل نفسه بيميل مع الشدة
  const q=tug;x.fillStyle='#0b0a09';x.fillRect(0,0,S,S);x.translate(520,930);x.rotate(q*.021);x.scale(1.07,1.07);x.translate(-520+q*8,-930);
  x.drawImage(on,0,0,S,S);const D=Math.max(0,d);
  if(D>1){const nx=-Math.cos(ang),ny=-Math.sin(ang),m=[C[0]-nx*D/2,C[1]-ny*D/2],h=D/2; // n بيبص ناحية الركن
    const g=(a,b,st)=>{const G=x.createLinearGradient(m[0]+nx*a,m[1]+ny*a,m[0]+nx*b,m[1]+ny*b);st.forEach(s=>G.addColorStop(s[0],s[1]));return G};
    // اللي تحت الملصق
    x.save();x.clip(lab);x.clip(half(m,nx,ny,1));x.drawImage(off,OX,0);x.fillStyle=g(0,Math.min(90,h),[[0,'rgba(40,34,30,.5)'],[.35,'rgba(60,50,44,.2)'],[1,'rgba(60,50,44,0)']]);x.fillRect(0,0,S,S);
    // خيوط اللزق
    const tx=-ny,ty=nx,len=Math.min(46,D*.13)*(.55+.45*Math.min(1,Math.abs(tug)));if(D>70){x.lineCap='round';for(let i=-46;i<=46;i++){const r=Math.sin(i*12.9898)*43758.5453,f=r-Math.floor(r);if(f<.3)continue;const o=i*9.5+f*14,l=len*(.3+f*.95),a=m[0]+tx*o,b=m[1]+ty*o;x.beginPath();x.moveTo(a-nx*2,b-ny*2);x.quadraticCurveTo(a+nx*l*.5+tx*(f-.6)*9,b+ny*l*.5+ty*(f-.6)*9,a+nx*l+tx*(f-.6)*16,b+ny*l+ty*(f-.6)*16);x.lineWidth=.8+f*1.1;x.strokeStyle=`rgba(255,253,246,${.35+f*.4})`;x.stroke()}}
    x.restore();
    // ضهر الملصق: نفس الجزء معكوس على خط التنية
    const c=m[0]*nx+m[1]*ny,flap=new Path2D,part=half(m,nx,ny,1);
    x.save();
    x.save();x.clip(lab);
    x.transform(1-2*nx*nx,-2*nx*ny,-2*nx*ny,1-2*ny*ny,2*c*nx,2*c*ny);x.clip(part);
    x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=(14+D*.09)*k;x.shadowOffsetX=-nx*(4+D*.03)*k;x.shadowOffsetY=(6+D*.05)*k;x.fillStyle='#dfe3ea';x.fill(lab);x.restore();
    // ضل على الملصق حوالين الطرف المرفوع
    x.save();x.transform(1-2*nx*nx,-2*nx*ny,-2*nx*ny,1-2*ny*ny,2*c*nx,2*c*ny);x.clip(part);x.clip(lab);
    x.fillStyle=g(0,h*1.02+6,[[0,'#8d939e'],[.07,'#c3c9d3'],[.2,'#fbfcff'],[.36,'#eef1f6'],[.62,'#d3d9e3'],[.84,'#eceff5'],[1,'#c9cfda']]);x.fillRect(0,-200,S+300,S+300);
    x.globalAlpha=.16;x.strokeStyle='#8fa0bb';x.lineWidth=1;for(let i=-300;i<1500;i+=13){x.beginPath();x.moveTo(i,0);x.lineTo(i-420,900);x.stroke()}
    x.globalAlpha=1;x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=2.4;x.stroke(lab);x.restore();
    // لمعة التنية
    x.clip(lab);x.beginPath();x.moveTo(m[0]+tx*900,m[1]+ty*900);x.lineTo(m[0]-tx*900,m[1]-ty*900);x.strokeStyle='rgba(70,74,84,.45)';x.lineWidth=1.6;x.stroke();x.restore()}
  if(ring>0){const e=1-ring;x.beginPath();x.arc(C[0]-50,C[1]+50,40+e*230,0,7);x.strokeStyle=`rgba(255,236,190,${ring*.75})`;x.lineWidth=2+10*ring;x.stroke()}
  if(ready){const px=C[0]+Math.cos(ang)*D-20,py=C[1]+Math.sin(ang)*D+24;grab.style.transform=`translate(${(520+(px-520)*1.07)*cv.clientWidth/S}px,${(930+(py-930)*1.07)*cv.clientWidth/S}px) translate(-50%,-50%)`}}
const talk=t=>{if(say.textContent!==t){say.textContent=t;if(!still)say.animate([{transform:'scale(.9)',opacity:.2},{transform:'none',opacity:1}],{duration:220})}};
function step(t){const dt=Math.max(.001,Math.min(.032,(t-last)/1000));last=t;let busy=false;
  if(auto){auto.t+=dt;const u=Math.min(1,auto.t/1.7),s=u<.72?Math.sin(u/.72*Math.PI/2)**1.4:1+Math.sin((u-.72)*70)*.03;pull(REST+s*300,2.42-.2*s);if(u>=1){auto=null;let_go()}busy=true}
  if(drag){const e=drag.d-d;d+=e*Math.min(1,dt*22);let a=drag.a-ang;ang+=a*Math.min(1,dt*14);tv+=((d-REST)/MAX*1.25+Math.sin(t/26)*.05*(d>250)-tug)*dt*160-tv*dt*16;tug+=tv*dt*6;busy=true}
  else if(!auto){v+=(((hit?REST:-20)-d)*620-v*17)*dt;d+=v*dt;if(d<0){d=0;if(Math.abs(v)>40&&!hit){hit=1;ring=1;n++;navigator.vibrate&&navigator.vibrate(18);talk(['رجع لزق مكانه!','تاني؟ لسه لازق','مش هيطلع بسهولة','اللزقة مسكت بجد'][(n-1)%4])}v=-v*.28}
    ang+=(2.42-ang)*Math.min(1,dt*10);tv+=(-tug*520-tv*9)*dt;tug+=tv*dt;ring=Math.max(0,ring-dt*1.9);
    busy=Math.abs(d-REST)>.3||Math.abs(v)>4||Math.abs(tug)>.004||Math.abs(tv)>.04||ring>0;if(!busy){d=REST;v=tug=tv=0}}
  draw();raf=busy?requestAnimationFrame(step):0}
const wake=()=>{if(!raf&&ready){last=performance.now();raf=requestAnimationFrame(step)}};
function pull(D,a){drag={d:D,a};talk(D>250?'شد كمان! الجردل اللي بيتحرك':D>120?'شد…':say.textContent)}
function let_go(){if(!drag)return;drag=null;hit=0;v=-300;wake()}
let from=null;
grab.onpointerdown=e=>{e.preventDefault();auto=null;grab.setPointerCapture(e.pointerId);from=[e.clientX,e.clientY];box.classList.add('used','on');pull(REST+8,ang);wake()};
grab.onpointermove=e=>{if(!from)return;const s=S/cv.clientWidth,dx=(e.clientX-from[0])*s+Math.cos(2.42)*REST,dy=(e.clientY-from[1])*s+Math.sin(2.42)*REST,L=Math.hypot(dx,dy);let a=Math.atan2(dy,dx);if(a<-1.2)a+=2*Math.PI; // لبره = نفس الشدة بزاوية ثابتة
  a=a<.6||a>4?2.42:Math.min(2.8,Math.max(1.95,a));pull(MAX*Math.tanh(L/MAX*1.05),a);wake()};
grab.onpointerup=grab.onpointercancel=()=>{from=null;box.classList.remove('on');let_go()};
const demo=()=>{if(from||auto||!ready)return;auto={t:0};wake()};
go.onclick=demo;grab.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();demo()}};
const size=()=>{const w=Math.min(S,Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)));if(w&&cv.width!==w){cv.width=cv.height=w}if(ready)draw()};
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();on.src='assets/peel/on.webp';off.src='assets/peel/off.webp';
  Promise.all([on.decode(),off.decode()]).then(()=>{ready=true;size();new ResizeObserver(size).observe(cv);box.classList.add('ready');
    if(!still)new IntersectionObserver((q,p)=>{if(q[0].isIntersecting){p.disconnect();setTimeout(demo,350)}},{threshold:.6}).observe(cv)}).catch(()=>{})},{rootMargin:'900px'}).observe(box);
})();
