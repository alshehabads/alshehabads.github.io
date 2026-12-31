{
const CUT='M118.3 2.7C124.0 2.7 128.7 2.6 133.4 2.7C135.7 2.8 138.0 3.3 140.3 3.6C140.8 3.6 141.3 3.7 141.8 3.6C144.1 3.5 146.3 4.0 148.5 4.5C151.8 5.3 155.3 5.8 158.7 6.6C161.4 7.2 164.1 8.2 166.7 9.0C167.5 9.2 168.4 9.3 169.2 9.6C172.9 11.0 176.7 12.4 180.4 14.0C183.0 15.1 185.5 16.5 188.0 17.8C190.0 18.8 191.9 19.7 193.8 20.8C196.5 22.4 199.1 24.0 201.6 25.8C204.8 28.0 207.9 30.3 210.9 32.8C213.9 35.2 216.9 37.7 219.8 40.4C221.4 41.8 222.7 43.6 224.1 45.3C225.8 47.3 227.5 49.4 229.1 51.5C231.0 53.9 232.8 56.5 234.5 59.0C234.9 59.6 235.1 60.4 235.1 61.2C235.4 67.5 235.7 73.7 235.7 73.9C235.0 79.7 235.8 85.5 235.7 91.3C235.3 104.0 236.1 113.8 236.7 129.8C237.5 152.6 236.6 155.2 237.1 177.0C238.0 218.2 237.2 259.4 237.5 300.6C237.5 302.5 237.2 302.7 235.4 303.6C232.6 304.9 229.9 306.4 227.1 307.7C223.7 309.2 220.2 310.6 216.7 312.0C213.6 313.2 210.5 314.3 207.4 315.3C205.4 315.9 203.4 316.4 201.3 316.9C201.3 316.9 198.7 317.5 195.8 318.1C182.6 320.4 164.5 321.9 164.5 321.9C158.0 322.4 150.5 322.9 140.4 323.2C135.6 323.3 135.8 323.2 125.1 323.2C105.4 323.2 98.7 323.6 86.7 323.1C82.1 323.0 78.3 322.8 75.6 322.6C71.7 322.3 67.8 322.1 63.9 321.7C60.4 321.3 56.9 320.5 53.5 319.9C51.7 319.6 47.6 318.8 45.8 318.4C31.1 315.4 13.0 306.1 10.2 305.6C9.3 305.5 8.9 305.2 7.9 305.0C6.6 304.7 5.8 303.7 5.8 302.2C5.7 298.7 5.8 295.2 5.8 291.7C5.8 286.9 5.9 282.1 5.7 277.4C3.8 232.0 5.2 211.6 5.2 211.6C4.9 197.5 4.2 174.1 4.4 158.8C4.4 158.2 4.4 156.3 4.4 153.6C4.4 142.0 4.0 133.2 3.9 128.7C3.8 126.7 3.6 124.0 3.4 66.9C3.4 65.7 3.5 63.3 4.6 60.4C5.2 58.6 6.6 57.1 7.7 55.5C9.6 52.8 11.4 50.1 13.3 47.5C14.4 46.2 15.6 44.9 16.7 43.7C18.0 42.2 19.2 40.6 20.7 39.2C24.8 35.4 28.8 31.6 33.5 28.6C37.5 25.9 41.4 23.0 45.5 20.5C49.5 18.1 53.6 15.9 57.8 14.0C62.7 11.9 67.7 10.2 72.8 8.6C76.2 7.4 79.6 6.5 83.1 5.7C85.5 5.2 88.0 5.0 90.4 4.6C91.7 4.4 93.0 4.1 94.3 3.8C94.7 3.8 95.0 3.7 95.3 3.7C97.5 3.5 99.7 3.5 101.9 3.1C107.7 2.1 113.6 3.0 118.3 2.7Z';
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* تحميل متأخر: الحاجات البعيدة بتنزل لما العميل يقرّب منها، أو بعد ما الصفحة تفتح وتهدى، أيهما أقرب */
const later=[];function near(el,fn){let d=0;const go=()=>{if(!d){d=1;io.disconnect();fn()}},io=new IntersectionObserver(q=>{if(q.some(x=>x.isIntersecting))go()},{rootMargin:'1600px 0px'});io.observe(el);later.push(go)}
addEventListener('load',()=>{if(navigator.connection&&navigator.connection.saveData)return;setTimeout(function f(){const go=later.shift();if(go){go();setTimeout(f,250)}},900)});
near(document.getElementById('award3d'),()=>{const s=document.createElement('script');s.src='js/award3d.js';document.body.append(s)});
const data=window.SHEHAB_CATALOG, esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), ease=x=>x*x*(3-2*x), seg=(t,a,b)=>ease(clamp((t-a)/(b-a)));
$('year').textContent=new Date().getFullYear();

/* ===== نجوم بتطير بهدوء ناحيتك ===== */
const sky=$('near'),kx=sky.getContext('2d');let kw,kh,sp=[],ks=0,kt=0;
const born=z=>({x:Math.random()*2-1,y:Math.random()*2-1,z,g:Math.random()<.28,s:.5+Math.random()*.9});
function skyFit(){const d=Math.min(devicePixelRatio||1,1.5);kw=innerWidth;kh=innerHeight;sky.width=kw*d;sky.height=kh*d;kx.setTransform(d,0,0,d,0,0);const n=kw<700?130:300;sp=Array.from({length:n},()=>born(Math.random()*.95+.05));skyDraw(0)}
function skyDraw(dt){kx.clearRect(0,0,kw,kh);const lift=(scrollY-ks)*.0004;ks=scrollY;
  for(let i=0;i<sp.length;i++){let p=sp[i];p.z-=dt*.042;p.y-=lift/p.z*.35;let X=kw/2+p.x/p.z*kw*.34,Y=kh*.46+p.y/p.z*kh*.34;
    if(p.z<.05||X<-20||X>kw+20||Y<-20||Y>kh+20){p=sp[i]=born(dt?.75+Math.random()*.25:Math.random());continue}
    const k=1-p.z,r=(.5+k*k*2.1)*p.s,al=Math.min(1,(1-p.z)*3)*(.42+k*.58);kx.fillStyle=p.g?`rgba(255,221,155,${al})`:`rgba(255,255,255,${al})`;kx.beginPath();kx.arc(X,Y,r,0,7);kx.fill();
    if(k>.72){const L=(k-.72)*46*p.s,a=Math.atan2(Y-kh*.46,X-kw/2),g=kx.createLinearGradient(X,Y,X-Math.cos(a)*L,Y-Math.sin(a)*L);g.addColorStop(0,`rgba(255,238,200,${al*.6})`);g.addColorStop(1,'rgba(255,238,200,0)');kx.strokeStyle=g;kx.lineWidth=r*1.2;kx.beginPath();kx.moveTo(X,Y);kx.lineTo(X-Math.cos(a)*L,Y-Math.sin(a)*L);kx.stroke()}}}
skyFit();let sw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==sw||innerHeight>kh+120){sw=innerWidth;skyFit()}});
let calm=0;const hush=()=>calm=performance.now()+160;
if(!still)requestAnimationFrame(function k(n){if(!document.hidden&&n>calm&&(kw>900||n-kt>30)){const dt=Math.min(.05,(n-kt)/1000);kt=n;skyDraw(dt)}requestAnimationFrame(k)});

/* ===== اللوجو المجسم والنجمة اللي بتركب فيه ===== */
const hero=$('hero'),G=$('gold3d'),comet=$('comet'),B=$('orbitBack'),F=$('orbitFront'),bx=B.getContext('2d'),fx=F.getContext('2d');
const LAY=9;for(let i=LAY;i>0;i--){const m=new Image();m.src='assets/brand/side.webp';m.alt='';m.style.transform=`translateZ(${-i*2}px)`;m.style.filter=`brightness(${1.05-i*.055})`;G.prepend(m)}
let hw,hh,cx,cy,RX,RY,dk=[0,0],dr=16,heroOn=false,h0=null,mx=0,my=0,tx=0,ty=0;
function fit(){const d=Math.min(devicePixelRatio||1,1.75),r=hero.getBoundingClientRect(),l=hero.querySelector('h1').getBoundingClientRect();if(!r.width)return;hw=r.width;hh=r.height;
  for(const[c,x]of[[B,bx],[F,fx]]){c.width=hw*d;c.height=hh*d;x.setTransform(d,0,0,d,0,0)}
  cx=l.left-r.left+l.width/2;cy=l.top-r.top+l.height/2;RX=Math.min(l.width*1.0,hw*.46);RY=l.height*.5}
function dockPos(){const r=hero.getBoundingClientRect(),q=$('dock').getBoundingClientRect();dk=[q.left-r.left+q.width*.5,q.top-r.top+q.height*.48];dr=q.width*.56}
const FLY=4.3,LOOP=16;
function at3(T){const inn=seg(T,0,1.7),m=1+(1-inn)*2.4,a=-1.15+T*1.85,x=Math.cos(a)*RX*m,y=Math.sin(a)*RY*m,c=Math.cos(-.17),s=Math.sin(-.17),e=seg(T,3.15,FLY),X=cx+x*c-y*s,Y=cy+x*s+y*c;return[X+(dk[0]-X)*e,Y+(dk[1]-Y)*e,Math.sin(a)*(1-e)+e]}
function star(x,X,Y,R,rot,al){x.save();x.translate(X,Y);let g=x.createRadialGradient(0,0,0,0,0,R*3.2);g.addColorStop(0,`rgba(255,226,150,${.7*al})`);g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.fillRect(-R*4,-R*4,R*8,R*8);
  x.rotate(rot);x.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,k=i%2?R*.44:R;x.lineTo(Math.cos(q)*k,Math.sin(q)*k)}x.closePath();g=x.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#fff');g.addColorStop(.5,'#ffe08d');g.addColorStop(1,'#c98a2a');x.globalAlpha=al;x.fillStyle=g;x.fill();x.restore()}
function heroDraw(ms){
  const T=(ms/1000)%LOOP,s=ms/1000;tx+=(mx-tx)*.06;ty+=(my-ty)*.06;
  G.style.transform=`rotateY(${(Math.sin(s*.7)*13+tx*16).toFixed(2)}deg) rotateX(${(Math.sin(s*.5)*4-ty*10-3).toFixed(2)}deg)`;
  bx.clearRect(0,0,hw,hh);fx.clearRect(0,0,hw,hh);
  if(T<FLY){comet.classList.remove('lit');dockPos();
    for(let i=130;i>0;i--){const t=T-i*.0062;if(t<0)continue;const[X,Y,z]=at3(t),x=z<0?bx:fx,k=1-i/130;x.fillStyle=`rgba(255,${212+k*36|0},${135+k*90|0},${k*k*.42*(z<0?.55:1)*(1-seg(T,FLY-.25,FLY))})`;x.beginPath();x.arc(X,Y,(k*5.5+.3)*(.74+.26*z),0,7);x.fill()}
    const[X,Y,z]=at3(T);star(z<0?bx:fx,X,Y,dr*(1+.25*z*(1-seg(T,3.2,FLY))),(1-seg(T,2.8,FLY))*T*2.2+.18,z<0?.7:1)}
  else{comet.classList.add('lit');const u=(T-FLY)/.9;if(u<1){dockPos();const g=fx.createRadialGradient(dk[0],dk[1],0,dk[0],dk[1],40+u*190),k=(1-u)**2;g.addColorStop(0,`rgba(255,246,215,${.95*k})`);g.addColorStop(.35,`rgba(255,205,110,${.4*k})`);g.addColorStop(1,'rgba(255,190,80,0)');fx.fillStyle=g;fx.fillRect(0,0,hw,hh)}}}
function heroLoop(n){if(!heroOn)return;h0??=n;heroDraw(n-h0);requestAnimationFrame(heroLoop)}
const heroRO=new ResizeObserver(fit);heroRO.observe(hero);fit();
if(still)comet.classList.add('lit');else{const heroIO=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!heroOn){heroOn=true;requestAnimationFrame(heroLoop)}else if(!v)heroOn=false});heroIO.observe(hero);
  hero.onpointermove=e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}};hero.onpointerleave=()=>mx=my=0}

/* ===== شهاب: بيطلع من ورا الكوكب ويسلّم، وبيسلّم تاني لو العميل داس عليه ===== */
{const cv=$('shehab'),x=cv.getContext('2d'),W=cv.width,H=cv.height,m=new Image(),R=(a,b)=>Array.from({length:Math.abs(b-a)+1},(_,i)=>a+i*Math.sign(b-a)),
 // الكادرات: 0-53 وقفة رايح جاي، 54-59 رمشة، 60-73 بيرفع إيده، 74-83 بيشاور بيها
 HI=[...R(60,73),...[1,2,3,4].flatMap(()=>[...R(74,83),...R(82,75)]),...R(73,60)],SW=[...R(53,0),...R(1,53)],BL=R(54,59),ALL=[...HI,...R(53,53),...SW,...BL,...SW,...SW,...BL,...SW];let on=false,t0=0,cur=-1;
const put=i=>{if(i===cur)return;cur=i;x.clearRect(0,0,W,H);x.drawImage(m,i%16*W,(i/16|0)*H,W,H,0,0,W,H)};
function loop(t){if(!on)return;t0||=t;put(ALL[Math.floor((t-t0)*.03)%ALL.length]);requestAnimationFrame(loop)}
m.onload=()=>m.decode().catch(()=>0).then(()=>{put(still?26:60);cv.classList.add('up');if(still)return;t0=0;
  new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;t0=0;requestAnimationFrame(loop)}else if(!v)on=false}).observe(cv);cv.onclick=()=>t0=0});
// واقف على حرف الكوكب: الارتفاع بيتحسب من نفس الدايرة
const stand=()=>{const R=Math.max(900,innerWidth*.85);cv.style.setProperty('--b',96-(R-Math.sqrt(R*R-9e4))-5+'px')};addEventListener('resize',stand);stand();
const go=()=>setTimeout(()=>m.src='assets/new/shehab.webp',still?0:900);document.readyState==='complete'?go():addEventListener('load',go)}

/* ===== زرار اليافطة ===== */
const store=$('store'),power=$('power');
power.onclick=()=>{const on=power.getAttribute('aria-checked')!=='true';power.setAttribute('aria-checked',on);$('powerText').textContent=on?'اطفي اليافطة':'نوّر اليافطة';clearTimeout(power.t);store.classList.remove('strike');
  if(on&&!still){void store.offsetWidth;store.classList.add('strike');power.t=setTimeout(()=>store.classList.remove('dark'),620)}else store.classList.toggle('dark',!on)};

/* ===== صفوف المنتجات ===== */
const cat=id=>data.find(c=>c.id===id);
// كل سطر صف في الصفحة: [القسم في catalog.js، رقم الصورة، نسبة العرض للطول لو عايز تغيرها]
const rows={
  flags:[[['desk-flags',0],['desk-flags',1]]],
  last:[[['desk-stand',0]]],
  panels:[[['acrylic-panels','مروحة',3.2]]],
  certs:[[['certificates',0,1.16],['framed','فولدر',1.16]]],
  prints:[[['mugs',0,1],['prescriptions',0],['banner-printing',0,.9],['rollup',0]]],
  embro:[[['polo','فولدر',1.4],['embroidered-caps','فولدر',1.4]]],
  grad:[[['graduation-shirts',0],['graduation-outfits',0],['graduation-outfits',1]]]};
// الأقسام اللي بتتعرض كفولدر: أي صورة تضاف للقسم في catalog.js بتدخل الفولدر لوحدها
const names={'acrylic-panels':['لوحات أكريليك','مدارس، عيادات، وأكاديميات'],'embroidered-caps':['كابات بالتطريز','ألوان وتصميمات مختلفة'],framed:['شهادة مع برواز زجاج','برواز دهبي أو أسود'],crystal:['درع كريستال','في علبة قطيفة'],polo:['تيشرتات بالتطريز','بولو للمحلات والبراندات'],'velvet-awards':['دروع قطيفة','أزرق، أسود، ونبيتي'],'wood-awards':['دروع خشبية','بجناحين، مموّج، وبيضاوي'],'imported-awards':['دروع مستوردة','في علبة خشب']};
const folder=(id,r,fan)=>{const m=cat(id).images,[t,d]=names[id];return`<button class="folder${fan?' fan':''}" type="button" data-open="${id}" data-i="0"${r?` style="--r:${r}"`:''}><span class="stack">${m.slice(0,fan?3:1).map(x=>`<img src="${x.thumb}" alt="" loading="lazy">`).join('')}</span><span class="lip glass"><b>${t}</b><span>${d}</span>${m.length>1?`<i>${m.length===2?'شكلين':m.length+(m.length>10?' شكل':' أشكال')}</i>`:''}</span></button>`};
for(const el of document.querySelectorAll('.more')){if(!el.querySelector('h3'))el.querySelector('.sub').remove();
  const g=document.createElement('div');g.className='rows';g.innerHTML=rows[el.dataset.group].map(r=>`<div class="jr${r.length<3&&/flags|last/.test(el.dataset.group)?' slim':''}">`+r.map(([id,i,a])=>{if(i==='فولدر'||i==='مروحة')return folder(id,a,i==='مروحة');const m=cat(id).images[i],q=a||m.w/m.h;return`<button class="card${q>1.15?' w':''}" type="button" data-open="${id}" data-i="${i}" style="--r:${q.toFixed(3)}"><img src="${m.thumb}" alt="" loading="lazy"><b>${esc(m.label)}</b></button>`}).join('')+'</div>').join('');el.append(g);const odd=g.querySelectorAll('.card:not(.w)');if(odd.length%2)odd[odd.length-1].classList.add('solo');
  if(!still)g.onpointermove=e=>{const c=e.pointerType==='mouse'&&e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.cssText+=`;--px:${x*100}%;--py:${y*100}%;--ry:${(x-.5)*9}deg;--rx:${(.5-y)*7}deg`;c.onpointerleave=()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}}}

/* ===== فولدرات الدروع ===== */
$('folders').innerHTML=['velvet-awards','crystal','wood-awards','imported-awards'].map(id=>folder(id)).join('');

/* ===== الصور: مموّهة لحد ما تنزل، وبتنزل بالترتيب في الخلفية قبل ما العميل يوصلها ===== */
{const L=[...document.querySelectorAll('img[loading=lazy]')],B=window.SHEHAB_BLUR||{};
for(const m of L){const b=B[m.getAttribute('src')];if(b)m.style.background=`url(data:image/webp;base64,${b}) center/cover`}
const next=()=>{const m=L.shift();if(!m)return;if(m.complete&&m.naturalWidth)return next();m.addEventListener('load',next,{once:true});m.addEventListener('error',next,{once:true});m.loading='eager'};
addEventListener('load',()=>{if(!navigator.connection?.saveData)setTimeout(()=>{for(let i=0;i<4;i++)next()},400)})}

/* ===== شريط المنتجات: دوسة تنزّلك على المنتج على طول ===== */
const spy=$('spy'),nav=document.querySelector('.nav');
// الروابط اللي بتبدأ بـ p- بتروح للقسم الصغير اللي بالـ id ده، ولو مش موجود بتروح لأول صورة من نفس المنتج
const secs=[...spy.children].map(a=>{const id=a.hash.slice(1);return[a,$(id)||document.querySelector(`main .more [data-open="${id.slice(2)}"]`)]});
let here=null,want=null,trip=0;
const topOf=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y};
const bar=()=>Math.max(0,nav.offsetHeight+parseFloat(getComputedStyle(nav).top));
const center=(a,b)=>{const r=spy.getBoundingClientRect(),q=a.getBoundingClientRect();spy.scrollBy({left:q.left+q.width/2-r.left-r.width/2,behavior:b||'smooth'})};
// زرار الواتساب الثابت: بيظهر بعد أول شاشة، وبيختفي عند أرقام التواصل، والرسالة فيها اسم المنتج اللي قدام العميل
const wa=$('wa');function waBtn(a){const end=$('how').getBoundingClientRect().top<innerHeight*.75;wa.classList.toggle('on',scrollY>innerHeight*.6&&!end);const m=a?'عايز أسأل عن '+a.textContent:'عايز أسأل عن شغلكم';if(wa.m!==m){wa.m=m;wa.href='https://wa.me/201008181252?text='+encodeURIComponent(m)}}
function where(){let n=null,ny=-1e9;const L=innerHeight*.45;for(const s of secs){const y=s[1].getBoundingClientRect().top;if(y<L&&y>ny+30){n=s;ny=y}}
  if(want&&(trip||n&&Math.abs(want[1].getBoundingClientRect().top-ny)<90))n=want;else want=null;
  if(!want&&$('contact').getBoundingClientRect().top<L)n=null;
  const a=n&&n[0];waBtn(a);if(a===here)return;here=a;for(const[b]of secs){b.classList.toggle('is',b===a);b===a?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')}
  if(a)center(a);else if(scrollY<innerHeight)spy.scrollTo({left:0,behavior:'smooth'})}
function jump(s){const e=s[1],card=e.matches('button'),h=e.offsetHeight,b=bar();
  const goal=()=>{const y=topOf(e)-b,free=innerHeight-b;return Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,card?y-Math.max(20,(free-h)/2):y+(e.matches('section')?parseFloat(getComputedStyle(e).paddingTop):0)-26))};
  want=s;const id=++jump.id,y0=scrollY,t0=performance.now(),D=still?1:750;trip=1;
  const stop=()=>{if(id===jump.id)jump.id++;trip=0;['wheel','touchstart','keydown'].forEach(k=>removeEventListener(k,stop))};['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,stop,{passive:true}));
  requestAnimationFrame(function f(){if(id!==jump.id)return;const k=Math.min(1,(performance.now()-t0)/D),q=k<.5?8*k**4:1-(-2*k+2)**4/2;scrollTo({top:y0+(goal()-y0)*q,behavior:'instant'});
    if(k<1)return requestAnimationFrame(f);stop();where();if(card){e.classList.remove('found');void e.offsetWidth;e.classList.add('found');setTimeout(()=>e.classList.remove('found'),2200)}})}
jump.id=0;
spy.onclick=e=>{const a=e.target.closest('a'),s=a&&secs.find(x=>x[0]===a);if(!s||e.ctrlKey||e.metaKey)return;e.preventDefault();history.replaceState(null,'',a.hash);jump(s)};
{const A=$('spyA'),B=$('spyB'),ends=()=>{const x=Math.abs(spy.scrollLeft),m=spy.scrollWidth-spy.clientWidth;A.disabled=x<4;B.disabled=x>m-4;spy.classList.toggle('s0',x<4);spy.classList.toggle('s1',x>m-4)};
A.onclick=()=>spy.scrollBy({left:spy.clientWidth*.75,behavior:'smooth'});B.onclick=()=>spy.scrollBy({left:-spy.clientWidth*.75,behavior:'smooth'});
spy.addEventListener('scroll',ends,{passive:true});addEventListener('resize',ends);ends()}
addEventListener('scroll',where,{passive:true});where();
{const s=secs.find(x=>x[0].hash===location.hash);if(s)addEventListener('load',()=>jump(s))}

/* ===== البوكس المعدن: اكتب اسمك وشوفه منوّر ===== */
{const sc=$('mscene'),pl=$('plate'),nm=$('mName'),nu=$('mNum'),pw=$('mPower');
// أركان الإطار المضيء في الصورة، عشان الاسم ياخد نفس ميل البوكس
const V={1:{q:[[714,1101],[975,1077],[1004,1745],[740,1703]].map(([a,b])=>[a-250,b-470]),h:1000,n:[104,366,225],d:[118,290,125],im:['metal-off','metal-bare','metal-frame'],say:'بالتكتافون'},
2:{q:/*Q2*/[[433.0, 581.7], [853.7, 628.5], [866.4, 1296.2], [423.9, 1313.1]]/*Q2*/,h:570,n:[150,326,184],d:[104,290,108],im:['metal2-off','metal2-bare','metal2-on'],say:'بدون تكتافون'}};let ver=1,Q=V[1].q;
function place(){const k=sc.clientWidth/1199;if(!k)return;const[a,b,c,d]=Q.map(q=>q.map(v=>v*k)),dx1=b[0]-c[0],dx2=d[0]-c[0],dy1=b[1]-c[1],dy2=d[1]-c[1],sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D,A=(b[0]-a[0]+g*b[0])/400,B=(d[0]-a[0]+h*d[0])/V[ver].h,E=(b[1]-a[1]+g*b[1])/400,F=(d[1]-a[1]+h*d[1])/V[ver].h;
  pl.style.transform=`matrix3d(${A},${E},0,${g/400},${B},${F},0,${h/V[ver].h},0,0,1,0,${a[0]},${a[1]},0,1)`}
// الكلمة الإنجليزي الطويلة اللازقة بتتقسم عند حرف كابيتال أو شرطة أو كلمة معروفة، عشان تنزل سطرين بدل ما تصغر
const KW='advertising|company|group|trading|engineering|pharmacy|clinic|hospital|center|centre|store|house|home|villa|family|office|design|studio|restaurant|cafe|hotel|school|academy|contracting|construction|decor|furniture|import|export|egypt|tower|garden|print|media';
const bits=w=>w.length<12||!/^[\x21-\x7e]+$/.test(w)?[w]:w.replace(/([a-z])(?=[A-Z])|([-_.&/+])(?=\w)/g,'$1$2 ').split(' ').flatMap(q=>q.length<12?[q]:q.replace(new RegExp('('+KW+')','gi'),' $1 ').replace(/^(abd[eu]l|abdal)(?=\w{5})/i,'$1 ').trim().split(/\s+/));
function put(el,t,max,wide,high){el.innerHTML='';const s=document.createElement('span');el.append(s);const own=t.split(/\n+/).map(q=>q.trim()).filter(Boolean),w=t.split(/\s+/).flatMap(q=>{const b=bits(q);return b.map((v,i)=>i<b.length-1?v:v+' ')});let best=0;
  for(let n=1;n<=(own.length>1?1:Math.min(3,w.length));n++){let L=[];let c=w.slice(),left=t.length/n;if(own.length>1)L=own.length>3?[own[0],own[1],own.slice(2).join(' ')]:own;else{while(L.length<n-1){let r=[c.shift()];while(c.length>n-L.length-1&&(r.join('')+c[0]).trim().length<=left+2)r.push(c.shift());L.push(r.join('').trim())}L.push(c.join('').trim());L=L.map((q,i)=>i<L.length-1?q.replace(/[-_.\/+]$/,''):q)}
    s.textContent='';L.forEach((q,i)=>{if(i)s.append(document.createElement('br'));s.append(q)});s.style.cssText='font-size:100px;white-space:nowrap;display:block;width:max-content;text-align:center';const f=Math.min(max,100*wide/s.offsetWidth,100*high/s.offsetHeight);if(f>best){best=f;put.h=s.innerHTML}}
  s.innerHTML=put.h;s.style.fontSize=best+'px'}
function type(){let a=nm.value.trim(),b=nu.value.trim();const my=!!(a||b),A0=a,B0=b;if(ver===2&&!my){a='Villa';b='E67'}sc.classList.toggle('ar',/[\u0600-\u06ff]/.test(a||b));sc.classList.toggle('typed',!!(a||b));$('mbox').classList.toggle('has',my);if(a||b){$('pName').replaceChildren();$('pNum').replaceChildren();if(a)put($('pName'),a,...V[ver].n);if(b)put($('pNum'),b,...V[ver].d)}a=A0;b=B0;
  $('mAsk').href='https://wa.me/201008181252?text='+encodeURIComponent('عايز بوكس معدن مضيء '+V[ver].say+(a?'، الاسم: '+a.replace(/\s*\n+\s*/g,' / '):'')+(b?'، الرقم: '+b:''));place()}
nm.oninput=nu.oninput=()=>{if(!sc.classList.contains('lit'))sw2(true);type()};
function sw2(v){sc.classList.toggle('lit',v);pw.setAttribute('aria-checked',v);$('mPowerText').textContent=v?'اطفي البوكس':'نوّر البوكس'}
// نوع البوكس: بالتكتافون أو من غيره
const pick=v=>{for(const b of $('mSeg').children){const on=+b.dataset.v===v;b.classList.toggle('is',on);b.setAttribute('aria-pressed',on)}if(v!==ver){ver=v;Q=V[v].q;sc.classList.toggle('v2',v===2);[...sc.querySelectorAll('img')].slice(0,3).forEach((m,i)=>m.src='assets/new/'+V[v].im[i]+'.webp')}type();requestAnimationFrame(type);if(v===2)Promise.all(['700 40px SignScript','700 40px SignSerif'].map(f=>document.fonts?.load(f,'Villa 67'))).then(type)};
$('mSeg').onclick=e=>{const b=e.target.closest('button');if(b){pick(+b.dataset.v);sw2(true)}};for(const b of document.querySelectorAll('[data-design=metal]'))b.addEventListener('click',()=>pick(+b.dataset.v||1));
pw.onclick=()=>sw2(!sc.classList.contains('lit'));const mRO=new ResizeObserver(place);mRO.observe(sc);type();document.fonts?.ready.then(type);
if(!still){sw2(false);const mIO=new IntersectionObserver(e=>{if(e[0].isIntersecting){mIO.disconnect();setTimeout(()=>sw2(true),500)}},{threshold:.45});mIO.observe(sc)}}

/* ===== البوب أب: شنطة، هيكل، جرافيك، جاهز ===== */
{const cv=$('pop'),x=cv.getContext('2d'),st=$('popStage'),tex=new Image(),wm=new Image();tex.src='assets/new/popup.webp';wm.src='assets/brand/wordmark.webp';
const H=960,TH=900,R=1100,SE=[0,167,459,727,997,1158],R2=58;let W=0,Hh,D,p=still?1:0,ry=-.42,rx=.1,an=0,auto=0,dg=null,shown=-1,full=2,raf=0,lt=0,slow=0,rest=0;
const say=['البوب أب كله بيتشال في شنطة واحدة.','الهيكل بيطلع مطوي ويتفرد لحجمه الكامل.','الجرافيك بيتعلق على الهيكل شريحة جنب شريحة.','جاهز: الشرايح بقت صورة واحدة كبيرة ورا جناحك.'];
// نقطة على سطح البوب أب عند مكان u في التصميم (بيرجع x و z واتجاه السطح)
function on(u){const L=SE[1],E=SE[4],m=(L+E)/2,arc=a=>[R*Math.sin(a),R*(1-Math.cos(a)),a];if(u>=L&&u<=E)return arc((u-m)/R);
  const r=u>E,a=arc(((r?E:L)-m)/R),k=Math.abs(u-(r?E:L))/R2,f=Math.abs(a[2]),X=R2*(Math.sin(f)-Math.sin(f-k)),Z=R2*(Math.cos(f-k)-Math.cos(f));return[a[0]+(r?X:-X),a[1]+Z,r?f-k:k-f]}
const S=()=>Math.min(W/1420,Hh/1240),fold=(q,e)=>[q[0]*(.09+.91*e),q[1],q[2]*(.25+.75*e)];
function pr(q){const c=Math.cos(ry),s=Math.sin(ry),z0=q[2]-60,a=q[0]*c+z0*s,z=-q[0]*s+z0*c,y=q[1]*Math.cos(rx)+z*Math.sin(rx),zz=z*Math.cos(rx)-q[1]*Math.sin(rx),k=3400/(3400-zz)*S();return[W/2+a*k,Hh*.52+y*k,zz]}
const node=(i,j,b,e)=>{const o=on(SE[1]+i*(SE[4]-SE[1])/3),d=b?175:16;return fold([o[0]+Math.sin(o[2])*d,H/2-14-j*(H-28)/3*(.3+.7*e),o[1]-Math.cos(o[2])*d],e)};
function draw(){
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,Hh);const e=seg(p,.14,.48),bag=seg(p,.03,.17),it=[],sc=S();
  const f0=pr([0,H/2,60]),sw=(160+600*e)*sc;x.save();x.translate(f0[0],f0[1]);x.scale(1,.2);let g=x.createRadialGradient(0,0,0,0,0,sw);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-sw,-sw,sw*2,sw*2);x.restore();
  const bar=(a,b,w,c,n=3)=>{for(let k=0;k<n;k++){const m=t=>a.map((v,i)=>v+(b[i]-v)*t),A=pr(m(k/n)),B=pr(m((k+1)/n));bars.push([(A[2]+B[2])/2,A[0],A[1],B[0],B[1],w,c])}},bars=[];
  if(p>.05){const w=Math.max(1.4,W/330);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const A=node(i,j,0,e),B=node(i,j,1,e);
      if(i<3){bar(A,node(i+1,j,1,e),w*.8,'#c9ccd2');bar(B,node(i+1,j,0,e),w*.8,'#aeb2ba')}
      if(j<3){bar(A,node(i,j+1,1,e),w*.8,'#c9ccd2');bar(B,node(i,j+1,0,e),w*.8,'#aeb2ba')}
      for(const q of[A,B]){const P=pr(q),s=w*1.5;bars.push([P[2]+3,P[0]-s,P[1]-s,s*2])}}
    const v=seg(p,.48,.56);if(v>0)for(let i=0;i<4;i++){const a=node(i,3,0,1),b=node(i,0,0,1);bar(a,a.map((n,k)=>n+(b[k]-n)*v),w*1.7,'#45464c',6)}}
  if(bars.length){bars.sort((a,b)=>a[0]-b[0]);const N=5,z0=bars[0][0],zd=(bars[bars.length-1][0]-z0||1)/N;let i=0;
    for(let l=1;l<=N;l++){const from=i;while(i<bars.length&&(l===N||bars[i][0]<z0+zd*l))i++;if(from===i)continue;const L=bars.slice(from,i);it.push([z0+zd*(l-.5),()=>{x.lineCap='round';const by=new Map();for(const b of L)if(b.length>4){const k=b[6]+b[5];(by.get(k)||by.set(k,[]).get(k)).push(b)}
      const pth=G=>{x.beginPath();for(const b of G){x.moveTo(b[1],b[2]);x.lineTo(b[3],b[4])}};for(const G of by.values()){pth(G);x.strokeStyle='#17171a';x.lineWidth=G[0][5]+1.6;x.stroke()}for(const G of by.values()){pth(G);x.strokeStyle=G[0][6];x.lineWidth=G[0][5];x.stroke()}
      x.beginPath();for(const b of L)if(b.length===4)x.rect(b[1],b[2],b[3],b[3]);x.fillStyle='#0c0c0e';x.strokeStyle='#6d6f76';x.lineWidth=.8;x.fill();x.stroke()}])}}
  if(tex.complete&&tex.naturalWidth)for(let k=0;k<5;k++){const v=seg(p,.56+k*.07,.65+k*.07);if(v<=0)continue;const dy=-(1-v)*330,n=Math.ceil((SE[k+1]-SE[k])/(W<700&&k>0&&k<4?26:13)),du=(SE[k+1]-SE[k])/n;
    for(let i=0;i<n;i++){const u=SE[k]+i*du,o=on(u),q=on(u+du),A=pr([o[0],-H/2+dy,o[1]]),B=pr([o[0],H/2+dy,o[1]]),C=pr([q[0],-H/2+dy,q[1]]),E=pr([q[0],H/2+dy,q[1]]);
      for(const P of[A,B,C,E])P[0]=Math.round(P[0]*D)/D;const w=C[0]-A[0];if(!w)continue;it.push([(A[2]+C[2]+B[2]+E[2])/4,()=>{x.globalAlpha=Math.min(1,v*3);
        if(w<=0){x.fillStyle=x.strokeStyle='#1b1b1f';x.lineWidth=1;x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(C[0],C[1]);x.lineTo(E[0],E[1]);x.lineTo(B[0],B[1]);x.closePath();x.fill();x.stroke()}
        else{const W2=du*(1+1/D/w);x.setTransform(D*w/du,D*(C[1]-A[1])/du,0,D*(B[1]-A[1])/TH,D*A[0],D*A[1]);x.drawImage(tex,u,0,Math.min(W2,1158-u),TH,0,0,Math.min(W2,1158-u),TH);
          x.fillStyle=`rgba(10,8,5,${clamp(.24-.24*Math.cos(o[2]+ry*.6+.25),0,.4)})`;x.fillRect(0,0,W2,TH);
          x.setTransform(D,0,0,D,0,0)}
        x.globalAlpha=1},w>0?2:0])}}
  it.sort((a,b)=>(a[2]??1)-(b[2]??1)||a[0]-b[0]);for(const q of it)q[1]();
  const ba=1-seg(p,.5,.62);if(ba>0){const w=230*sc,h=470*sc,X=W/2-w/2-bag*W*.35,Y=Hh*.52+H/2*sc-h+18*sc;x.globalAlpha=ba;
    x.strokeStyle='#8d8f96';x.lineWidth=5*sc;x.beginPath();x.roundRect(X+w*.28,Y-58*sc,w*.44,90*sc,10*sc);x.stroke();const g=x.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#19191c');g.addColorStop(.3,'#54545c');g.addColorStop(.55,'#2d2d32');g.addColorStop(1,'#101012');x.fillStyle=g;x.beginPath();x.roundRect(X,Y,w,h,[34*sc,34*sc,14*sc,14*sc]);x.fill();x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=1.2;x.stroke();
    x.strokeStyle='#d9ae5c';x.lineWidth=2.4*sc;x.beginPath();x.moveTo(X+6*sc,Y+80*sc);x.lineTo(X+w-6*sc,Y+80*sc);x.stroke();x.fillStyle='#2a2a2e';for(const c of[.16,.84]){x.beginPath();x.arc(X+w*c,Y+h+4*sc,15*sc,0,7);x.fill()}
    if(wm.complete&&wm.naturalWidth)x.drawImage(wm,X+w*.14,Y+h*.42,w*.72,w*.72*wm.naturalHeight/wm.naturalWidth);x.globalAlpha=1}
  if(p===shown)return;shown=p;$('popRange').value=p*1000;const i=p<.14?0:p<.56?1:p<.93?2:3;if($('popSay').textContent!==say[i])$('popSay').textContent=say[i];document.querySelectorAll('[data-p]').forEach((b,k)=>b.classList.toggle('is',k===i))}
const size=d=>{D=d;cv.width=Math.round(W*D);cv.height=Math.round(Hh*D)};
function step(n){hush();const g=n-lt;lt=n;if(g<120){slow=slow*.8+g*.2;if(slow>36&&D>Math.max(1,full*.75)){size(Math.max(1,full*.75));slow=16}}draw();clearTimeout(rest);rest=setTimeout(()=>{if(D<full){size(full);draw()}},220)}
const ask=()=>{if(!raf)raf=requestAnimationFrame(n=>{raf=0;step(n)})};
function go(tp,tr=ry,ms){cancelAnimationFrame(an);const a=p,b=ry,d=ms||Math.max(700,Math.abs(tp-a)*4200);if(still){p=tp;ry=tr;return draw()}let s;an=requestAnimationFrame(function k(n){s??=n;const q=clamp((n-s)/d);p=a+(tp-a)*q;ry=b+(tr-b)*ease(q);step(n);if(q<1)an=requestAnimationFrame(k)})}
const front=()=>Math.cos(ry)>0,name=f=>$('popBack').textContent=f?'شوف الضهر':'ارجع للوش';
document.querySelector('.steps').onclick=e=>{const b=e.target.closest('button');if(b){auto=1;go(+b.dataset.p)}};
$('popRange').oninput=e=>{auto=1;cancelAnimationFrame(an);p=e.target.value/1000;ask()};
$('popBack').onclick=()=>{auto=1;const f=front();ry=Math.atan2(Math.sin(ry),Math.cos(ry));go(Math.max(p,.5),f?Math.PI-.5:-.42,1500);name(!f)};
st.onpointerdown=e=>{auto=1;cancelAnimationFrame(an);dg=[e.clientX,e.clientY,ry,rx];st.setPointerCapture(e.pointerId)};
st.onpointermove=e=>{if(dg){ry=dg[2]+(e.clientX-dg[0])*.007;rx=clamp(dg[3]+(e.clientY-dg[1])*.003,-.05,.5);ask()}};
st.onpointerup=st.onpointercancel=()=>{if(dg){dg=null;name(front())}};
const popRO=new ResizeObserver(()=>{if(!st.clientWidth)return;full=Math.min(devicePixelRatio||1,2);W=st.clientWidth;Hh=st.clientHeight;size(full);draw()});popRO.observe(st);tex.onload=wm.onload=()=>W&&draw();
if(!still){const popIO=new IntersectionObserver(e=>{if(e[0].isIntersecting){popIO.disconnect();if(!auto)go(1,-.42,6500)}},{threshold:.5});popIO.observe(st)}}

/* ===== الأعلام ===== */
const fl=[...document.querySelectorAll('[data-flag]')].map((c,i)=>{const m=new Image(),o={c,m,i,x:c.getContext('2d')};m.onload=()=>flagDraw(o,1);near(c,()=>m.src=`assets/new/flag${c.dataset.flag}.webp`);return o});
function flagDraw({c,m,i,x},T){if(!m.complete||!m.naturalWidth)return;const d=Math.min(devicePixelRatio||1,2),W=Math.round(c.clientWidth*d);if(!W)return;const H=Math.round(W*150/64);if(c.width!==W){c.width=W;c.height=H}
  x.clearRect(0,0,W,H);const k=H/1500,st=3;
  for(let y=0;y<H;y+=st){const q=1-y/H,off=(Math.sin(T*1.25+i*1.7)*q*q*.05+Math.sin(T*2.6+i+q*5)*q*q*.009)*W*1.4;x.drawImage(m,0,y/k,640,st/k,off,y,W,st)}
  x.globalCompositeOperation='source-atop';for(let j=0;j<2;j++){const p=((T*.17+i*.3+j*.5)%1)*1.5-.25,g=x.createLinearGradient(W*(p-.16),H*.1,W*(p+.16),H*.2);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.15)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H*.78)}x.globalCompositeOperation='source-over'}
let flOn=false;const flLoop=n=>{if(!flOn)return;for(const o of fl)flagDraw(o,n/1000);requestAnimationFrame(flLoop)};
if(!still){const flIO=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!flOn){flOn=true;requestAnimationFrame(flLoop)}else if(!v)flOn=false});flIO.observe(document.querySelector('.fleet'))}

/* ===== عرض الصور ===== */
const viewer=$('viewer'),slides=$('slides');let cur=null,at=0,pushed=false;
function openCat(id,i){
  cur=cat(id);at=i;$('vTitle').textContent=cur.title;$('vDesc').textContent=cur.description;
  slides.innerHTML=cur.images.map(m=>`<img src="${m.src}" alt="${esc(m.label)}" loading="lazy">`).join('');
  $('vAsk').href='https://wa.me/201008181252?text='+encodeURIComponent('عايز أسأل عن '+cur.title);
  viewer.showModal();slides.children[i].scrollIntoView({behavior:'instant',inline:'center',block:'nearest'});info();
  try{history.pushState({v:1},'');pushed=true}catch{}
}
function info(){$('vLabel').textContent=cur.images[at].label;$('vCount').textContent=cur.images.length>1?(at+1)+' من '+cur.images.length:'';const one=cur.images.length<2;$('vPrev').hidden=$('vNext').hidden=one}
const move=(box,i)=>box.children[clamp(i,0,box.children.length-1)].scrollIntoView({behavior:still?'instant':'smooth',inline:'center',block:'nearest'});
const mid=box=>{const r=box.getBoundingClientRect(),c=r.left+r.width/2;let b=0,m=1e9;[...box.children].forEach((e,i)=>{const q=e.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-c);if(d<m)m=d,b=i});return b};
slides.onscroll=()=>{if(cur){at=mid(slides);info()}};
$('vPrev').onclick=()=>move(slides,at-1);$('vNext').onclick=()=>move(slides,at+1);
$('vClose').onclick=()=>viewer.close();viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
viewer.onkeydown=e=>{const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(k){e.preventDefault();move(slides,at+k)}};
viewer.onclose=()=>{cur=null;if(pushed){pushed=false;try{history.back()}catch{}}};
addEventListener('popstate',()=>{if(viewer.open){pushed=false;viewer.close()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openCat(b.dataset.open,+b.dataset.i)});

/* ===== علبة نانودام: المقاسات بالمللي من ملف التصميم ===== */
const world=$('world'),stage=$('stage'),P={};
const dustT='polygon(0 100%,3% 62%,15% 0,86% 0,99% 100%)',dustT2='polygon(1% 100%,14% 0,85% 0,97% 62%,100% 100%)',dustB='polygon(0 0,13% 100%,84% 100%,97% 38%,100% 0)',dustB2='polygon(0 0,3% 38%,16% 100%,87% 100%,100% 0)';
const tuckT='inset(0 1.5% round 42% 42% 0 0/95% 95% 0 0)',tuckB='inset(0 1.5% round 0 0 42% 42%/0 0 95% 95%)',notch=1;
// اسم، أب، x، y، عرض، ارتفاع، محور، نقطة الطي، قص، ماسك
[['front',null,53.9,65.3,39,160,'','50% 50%'],['right','front',92.9,65.3,39,160,'Y','0 50%'],['back','right',131.9,65.3,39,160,'Y','0 50%',,notch],['glue','back',170.9,65.3,14.5,160,'Y','0 50%','polygon(0 0,100% 2.4%,100% 97.6%,0 100%)'],
['left','front',15.4,65.3,38.5,160,'Y','100% 50%'],['lid','front',54.1,26.8,38.6,38.5,'X','50% 100%'],['tuck','lid',54.3,14.8,38.2,12,'X','50% 100%',tuckT],
['d1','left',15.4,48.3,38.5,17,'X','50% 100%',dustT],['d2','right',92.9,48.3,39,17,'X','50% 100%',dustT2],['d3','left',15.4,225.3,38.5,17,'X','50% 0',dustB2],['d4','right',92.9,225.3,39,17,'X','50% 0',dustB],
['base','back',132.1,225.3,38.6,38.5,'X','50% 0'],['btuck','base',132.3,263.8,38.2,12,'X','50% 0',tuckB]
].forEach(([n,p,x,y,w,h,ax,o,clip,mask])=>{
  const e=document.createElement('div');e.style.transformOrigin=o;
  const f=document.createElement('div'),b=document.createElement('div');f.className='f';b.className='f b';e.append(f,b);
  if(n==='glue')f.style.background='#f7f4ec';else near(world,()=>f.style.backgroundImage='url(assets/new/nanodam-sheet.webp)');
  if(clip){f.style.clipPath=clip;b.style.clipPath=clip.startsWith('poly')?'polygon('+clip.slice(8,-1).split(',').map(q=>{const[a,c]=q.trim().split(' ');return 100-parseFloat(a)+'% '+c}).join(',')+')':clip}
  P[n]={mask,e,f,b,p,x,y,w,h,ax};(p?P[p].e:world).append(e)});
let U=2,t=.62,rx=-20,ry=-34,anim=0;
function size(){if(!stage.clientHeight)return;
  U=Math.min(stage.clientHeight/262,stage.clientWidth/182)*.98;
  for(const n in P){const q=P[n],r=q.p?P[q.p]:{x:q.x+q.w/2,y:q.y+q.h/2};Object.assign(q.e.style,{left:(q.x-r.x)*U+'px',top:(q.y-r.y)*U+'px',width:q.w*U+'px',height:q.h*U+'px'});
    if(q.mask)for(const k of[q.f,q.b])k.style.maskImage=k.style.webkitMaskImage=`radial-gradient(circle at 50% 0,transparent ${6*U}px,#000 ${6*U+1}px)`;
    q.f.style.backgroundSize=`${172*U}px ${264*U}px`;q.f.style.backgroundPosition=`${-(q.x-14)*U}px ${-(q.y-13)*U}px`}
  pose()}
function pose(){
  const w=seg(t,.04,.36),A={right:90*seg(t,.02,.3),back:90*seg(t,.08,.36),glue:92*seg(t,0,.14),left:-90*seg(t,.14,.38),
    d3:-91*seg(t,.38,.46),d4:-91*seg(t,.4,.48),btuck:-93*seg(t,.44,.56),base:-90*seg(t,.48,.62),
    d1:92*seg(t,.64,.74),d2:92*seg(t,.67,.77),tuck:93*seg(t,.76,.9),lid:90*seg(t,.8,1)};
  const M={},s=1+.45*w,X=rx*w,Y=ry*w+(1-w)*0;
  world.style.transform=`translateZ(0) scale(${s*(1-.25*seg(t,.1,.36)*(1-seg(t,.72,1)))}) translateY(${22*U*seg(t,.1,.36)*(1-seg(t,.72,1))}px) rotateX(${X}deg) rotateY(${Y}deg) translate3d(${-26.6*U*(1-w)}px,0,${19.5*U*w}px)`;
  const R=new DOMMatrix().rotateAxisAngle(1,0,0,X).rotateAxisAngle(0,1,0,Y);
  for(const n in P){const q=P[n],a=A[n]||0;if(q.ax)q.e.style.transform=`rotate${q.ax}(${a}deg)`;
    M[n]=(q.p?M[q.p]:R).multiply(q.ax?new DOMMatrix().rotateAxisAngle(q.ax==='X'?1:0,q.ax==='Y'?1:0,0,a):new DOMMatrix());
    const m=M[n],l=m.m31*-.3+m.m32*-.5+m.m33*.81;q.f.style.setProperty('--s',(.42*(1-clamp(l*.9+.28))).toFixed(3));q.b.style.setProperty('--s',(.16+.4*(1-clamp(-l*.8+.3))).toFixed(3))}
  // جوه العلبة مش بيبان بعد القفل، فبنخفيه عشان الحروف تفضل نضيفة
  for(const n of['d3','d4','base','btuck'])P[n].b.style.visibility=t>.6?'hidden':'';for(const n of['d1','d2','lid','tuck'])P[n].b.style.visibility=t>.97?'hidden':'';
  $('fold').value=t*1000;for(const b of document.querySelectorAll('#boxes .seg button'))b.classList.toggle('is',Math.abs(b.dataset.t-t)<.01)}
function to(v){cancelAnimationFrame(anim);if(still){t=v;return pose()}const a=t,d=Math.max(500,Math.abs(v-a)*2600);let s;anim=requestAnimationFrame(function k(n){s??=n;const p=clamp((n-s)/d);t=a+(v-a)*p;hush();pose();if(p<1)anim=requestAnimationFrame(k)})}
document.querySelector('#boxes .seg').onclick=e=>{const b=e.target.closest('button');if(b)to(+b.dataset.t)};
$('fold').oninput=e=>{cancelAnimationFrame(anim);t=e.target.value/1000;pose()};
let drag=null;stage.onpointerdown=e=>{drag=[e.clientX,e.clientY,rx,ry,0];stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(!drag)return;const x=e.clientX-drag[0],y=e.clientY-drag[1];if(Math.hypot(x,y)>5)drag[4]=1;ry=drag[3]+x*.5;rx=clamp(drag[2]-y*.35,-75,60);pose()};
stage.onpointerup=()=>{if(drag&&!drag[4])to(t>.8?.62:1);drag=null};stage.onpointercancel=()=>drag=null;
const boxRO=new ResizeObserver(size);boxRO.observe(stage);size();

/* ===== رف العلب ===== */
const rail=$('rail'),shelf=[['nanogreen','نانودام هايبر تونيك'],['damlase','شراب داملاز'],['vocodam','نقط فوكودام',1],['nanoblue','نانودام سبراي'],['damlight','سيروم دام لايت'],['flurodam','فلورودام'],['bokadam','أرز بوكا دام']];
rail.innerHTML=shelf.map(([f,n,low])=>`<button type="button" class="${low?'low':''}" aria-label="${n}"><img data-src="assets/new/${f}.webp" alt="" draggable="false"></button>`).join('');
let on=-1;const mark=()=>{const i=mid(rail);if(i===on)return;on=i;[...rail.children].forEach((b,k)=>b.classList.toggle('is',k===i));$('boxName').textContent=shelf[i][1]};
rail.onscroll=()=>requestAnimationFrame(mark);rail.onclick=e=>{const b=e.target.closest('button');if(b)move(rail,[...rail.children].indexOf(b))};
$('prev').onclick=()=>move(rail,on-1);$('next').onclick=()=>move(rail,on+1);
rail.onkeydown=e=>{const k={ArrowLeft:1,ArrowRight:-1}[e.key];if(k){e.preventDefault();move(rail,on+k)}};
function centre(i){const r=rail.getBoundingClientRect(),q=rail.children[i].getBoundingClientRect();rail.scrollLeft+=q.left+q.width/2-r.left-r.width/2;mark()}
const first1=()=>{if(rail.clientWidth)centre(1)};near(rail,()=>Promise.all([...rail.querySelectorAll('img')].map((m,i)=>{m.src=m.dataset.src;m.alt=shelf[i][1];return m.decode().catch(()=>0)})).then(first1));

/* ===== الملصق ===== */
const lab='assets/new/burger-label.webp';
$('sheet').innerHTML=[0,1,2,3].map(i=>`<svg viewBox="0 0 241 326"><path d="${CUT}" fill="#cfd5e2"/><image width="241" height="326"${i?'':' id="live"'}/><path class="${i?'':'cut'}" d="${CUT}" fill="none"${i?'':' id="cut" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"'}/></svg>`).join('');
document.querySelector('.meat').innerHTML=[0,95,200,290].map(a=>`<img data-src="assets/new/patty.webp" alt="" style="transform:rotate(${a}deg)">`).join('');
near($('press'),()=>{$('label').src=lab;$('sheet').querySelectorAll('image').forEach(m=>m.setAttribute('href',lab));document.querySelectorAll('.meat img').forEach(m=>m.src=m.dataset.src)});
let run=0;async function press(){
  if(still||run)return;run=1;const L=$('label'),live=$('live'),cut=$('cut');
  L.style.visibility='hidden';live.style.opacity=1;
  await cut.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1900,easing:'ease-in-out',fill:'forwards'}).finished;
  const a=live.getBoundingClientRect(),b=L.getBoundingClientRect(),dx=a.left+a.width/2-b.left-b.width/2,dy=a.top+a.height/2-b.top-b.height/2,s=a.width/b.width;
  L.style.visibility='';live.style.opacity=0;cut.getAnimations().forEach(x=>x.cancel());$('press').style.zIndex=2;
  await L.animate([{transform:`translate(${dx}px,${dy}px) scale(${s}) rotate(-2deg)`},{transform:`translate(${dx*.55}px,${dy*.5-50}px) scale(${Math.max(1,s)*1.12}) rotate(6deg)`,offset:.5},{transform:'none'}],{duration:1300,easing:'cubic-bezier(.5,0,.2,1)'}).finished;
  $('pack').animate([{transform:'none'},{transform:'scale(.975)'},{transform:'none'}],{duration:320});run=0}
$('replay').onclick=press;$('replay').hidden=still;
$('pack').onpointermove=e=>{const r=$('pack').getBoundingClientRect();$('pack').style.setProperty('--gx',(e.clientX-r.left)/r.width*100+'%');$('pack').style.setProperty('--gy',(e.clientY-r.top)/r.height*100+'%')};
const seen=new IntersectionObserver(es=>{if(es[0].isIntersecting){seen.disconnect();press()}},{threshold:.55});seen.observe($('pack'));
first1();
}
