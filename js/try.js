/* ===== جرّبه بتصميمك =====
   لإضافة منتج جديد: صورة فاضية للمنتج + مكان الطباعة (map) وبعدها <div class="try" data-try="الاسم"></div> في الصفحة. */
{
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
const PHONE='201008181252',top_=(()=>{try{return self===top}catch{return false}})();
const quad=(Q)=>{const[a,b,c,d]=Q,x1=b[0]-c[0],x2=d[0]-c[0],y1=b[1]-c[1],y2=d[1]-c[1],sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],D=x1*y2-x2*y1,g=(sx*y2-x2*sy)/D,h=(x1*sy-sx*y1)/D;
  return(u,v)=>{const w=g*u+h*v+1;return[((b[0]-a[0]+g*b[0])*u+(d[0]-a[0]+h*d[0])*v+a[0])/w,((b[1]-a[1]+g*b[1])*u+(d[1]-a[1]+h*d[1])*v+a[1])/w]}};
const INK=[['أبيض','#ffffff'],['أسود','#161616'],['دهبي','#e9b44c'],['أحمر','#d0202e'],['أزرق','#1557a8'],['أخضر','#0f7a4a']];
const P={
 // التيشرت: وش وضهر، كل ناحية ليها تصميمها، والطلب بيجمع الاتنين
 tee:{clean:true,two:true,tee:true,w:1120,h:1400,mask:'tee-mask',flat:[1000,1500],pad:.06,ask:{img:['حط الصورة أو اللوجو','غيّر الصورة'],bg:['ضيف صورة تانية','غيّر الصورة التانية']},side:'الوش',title:'وش التيشرت',item:'تيشرت تخرج',say:'حط صورتك أو لوجو الكلية، واكتب الاسم. اسحب أي حاجة بإيدك وغيّر حجمها.',img:'tee',shade:'tee-shade',fold:'tee-fold',at:{img:[.27,.24],bg:[.74,.8],a:[.52,.24,.27],b:[.62,.37]},map:(u,v)=>[295+u*530,395+v*795]},
 teeback:{clean:true,two:true,tee:true,w:1120,h:1400,mask:'tee-back-mask',flat:[1000,1500],pad:.06,ask:{img:['حط الصورة أو اللوجو','غيّر الصورة'],bg:['ضيف صورة تانية','غيّر الصورة التانية']},side:'الضهر',title:'ضهر التيشرت',item:'تيشرت تخرج',say:'اكتب اسم الدفعة أو اسمك ورقمك، وحط أي صورة تحبها.',img:'tee-back',shade:'tee-back-shade',fold:'tee-back-fold',at:{img:[.27,.24],bg:[.74,.8],a:[.52,.16,.18],b:[.62,.3]},map:(u,v)=>[295+u*530,310+v*795]},
 // img: الصورة زي ما هي، shade: نسخة محايدة للضل، mask: حدود المنتج، map: مكان الطباعة
 flag:{clean:true,tall:true,two:true,cloth:[['أبيض','#ffffff'],['أسود','#161616'],['كحلي','#14305c'],['أزرق','#1557a8'],['أحمر','#c81e2b'],['أخضر','#0c6a40'],['دهبي','#e9b44c'],['بيج','#ecdcc0']],title:'جرّب علمك',item:'علم ريشة',say:'اختار لون العلم، وحط اللوجو والخلفية بتاعتك أو اكتب اسم مكانك.',w:1080,h:1620,img:'flag',shade:'flag-shade',mask:'flag-mask',flat:[600,2300],pad:.09,at:{img:[.42,.31],bg:[.8,.8],a:[.53,.45,.5],b:[.6,.52]},map:(u,v)=>[456+u*296,76+v*1128]},
 mug:{clean:true,title:'طباعة على مجات',say:'حط صورتك أو اللوجو بتاعك، أو اكتب اسم، وشوف شكله على المج.',w:1254,h:1254,img:'mug-photo',shade:'mug',top:'mug-top',mask:'mug-body',flat:[900,960],pad:.05,map:(u,v)=>{const t=(u-.5)*1.5+.06;return[719+317*Math.sin(t),372+v*560+(27+v*15)*(Math.cos(t)-1)+(1-v)*4]}}};

/* لف التصميم على سطح المنتج */
const gc=document.createElement('canvas'),gl=gc.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:true});let pg;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};pg=gl.createProgram();
  gl.attachShader(pg,sh(gl.VERTEX_SHADER,'attribute vec4 a;varying vec2 t;void main(){t=a.zw;gl_Position=vec4(a.xy,0.,1.);}'));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 t;uniform sampler2D s;void main(){gl_FragColor=texture2D(s,t);}'));gl.linkProgram(pg);gl.useProgram(pg);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.enableVertexAttribArray(0);gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);gl.useProgram(pg);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)}
function warp(c,flat){if(!gl)return null;if(gc.width!==c.w||gc.height!==c.h){gc.width=c.w;gc.height=c.h}gl.viewport(0,0,c.w,c.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  if(!c.mesh){const n=c.dent?72:36,a=[],p=(i,j)=>{const u=i/n,v=j/n;let[x,y]=c.map(u,v);if(c.dent)[x,y]=c.dent(x,y);return[x/c.w*2-1,1-y/c.h*2,u,v]};for(let i=0;i<n;i++)for(let j=0;j<n;j++)a.push(...p(i,j),...p(i+1,j),...p(i,j+1),...p(i+1,j),...p(i+1,j+1),...p(i,j+1));c.mesh=new Float32Array(a)}
  gl.bufferData(gl.ARRAY_BUFFER,c.mesh,gl.DYNAMIC_DRAW);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,flat);gl.drawArrays(gl.TRIANGLES,0,c.mesh.length/4);return gc}

// التيشرت: الطباعة بتمشي مع الطيّات، وبتاخد نور وضل ونسيج القماش
function cloth(c,m){const w=280,h=350,[o,g]=mk(w,h);g.drawImage(m,0,0,w,h);const d=g.getImageData(0,0,w,h).data,k=c.w/w,at=(x,y)=>{x=Math.min(w-1.01,Math.max(0,x/k-.5));y=Math.min(h-1.01,Math.max(0,y/k-.5));const i=x|0,j=y|0,a=x-i,b=y-j,p=(j*w+i)*4;return((d[p]*(1-a)+d[p+4]*a)*(1-b)+(d[p+w*4]*(1-a)+d[p+w*4+4]*a)*b-128)/127};
  c.dent=(x,y)=>[x+(at(x+16,y)-at(x-16,y))*4,y-at(x,y)*3.2];c.mesh=null;
  const X=240,Y=260,W=640,H=990,[q,z]=mk(W,H),I=z.createImageData(W,H),p=I.data;let s=9;for(let j=0;j<H;j++){let f=0;for(let i=0;i<W;i++){const v=at(X+i,Y+j);s=s*16807%2147483647;f+=(s/2147483647-.5-f)*.3;const kn=Math.sin(6.283*(j/4.4+Math.abs(i/6.5%1-.5)*1.3))*.022+f*.26,l=.055+kn+(v>0?v*.17:v*.36),e=(j*W+i)*4;p[e]=p[e+1]=p[e+2]=l>0?255:0;p[e+3]=Math.min(150,Math.abs(l)*255)}}z.putImageData(I,0,0);return[q,X,Y]}

window.SHEHAB_TRY={warp,quad};
const pic=s=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>r(null);m.src=s});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const sw=(id,t,L,on)=>`<fieldset class="sw" data-s="${id}"><legend>${t}</legend>${L.map(([n,c],i)=>`<button type="button" style="--c:${c}" data-c="${c}" data-n="${n}" aria-label="${n}" title="${n}" aria-pressed="${i===on}"></button>`).join('')}</fieldset>`;

for(const el of document.querySelectorAll('[data-try]')){
  const k=el.dataset.try,c=P[k],id=n=>`${k}-${n}`;el.classList.add('glass');if(c.two)el.classList.add('two');
  const slots=c.two?['img','bg']:['img'],ask=c.ask||{img:[c.two?'حط اللوجو هنا':'حط اللوجو أو الصورة هنا','غيّر '+(c.two?'اللوجو':'الصورة')],bg:['حط خلفية أو صورة تانية','غيّر الخلفية أو الصورة']};
  el.innerHTML=`<div class="tscene"><canvas width="${c.w}" height="${c.h}" role="img" aria-label="${c.title} بتصميمك"></canvas><div class="helper" aria-hidden="true"><img src="assets/new/shehab-thumb.webp" alt="" width="167" height="340" loading="lazy"><p>${c.help||"حط اللوجو أو اكتب اسمك، وحرّكه بإيدك"}</p></div><span class="grip" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4 4 20M20 4h-6m6 0v6M4 20h6m-6 0v-6"/></svg></span><span class="tip glass">${matchMedia("(pointer:coarse)").matches?"حرّكه بصباعك، وكبّره بصباعين":"اسحبه بالماوس، وكبّره من الركن"}</span></div>
  <div class="ctl"><div><h3>${c.title}</h3><p>${c.say}</p></div>
  ${c.cloth?sw('cloth','لون العلم',c.cloth,0).replace('</fieldset>',`<label class="anyc" title="أي لون تاني"><input type="color" value="#7a1f5c" aria-label="اختار أي لون تاني للعلم"></label></fieldset>`):''}
  ${slots.map(n=>`<div class="tbox" data-n="${n}"><input class="sr" id="${id(n)}" type="file" accept="image/*"><label class="drop" for="${id(n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7 9m5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg><b>${ask[n][0]}</b><span>دوس واختار الصورة من جهازك</span></label>
  <div class="tup"><button class="btn" type="button" data-a="full" hidden></button><button class="btn" type="button" data-a="white" hidden></button><button class="btn" type="button" data-a="del" hidden>شيل الصورة</button></div></div>`).join('')}
  <p class="tmsg" role="status"></p>
  <label class="fld" for="${id('a')}">الكلام<input id="${id('a')}" type="text" maxlength="40" autocomplete="off" placeholder="اكتب الاسم هنا"></label>
  <label class="fld" for="${id('b')}">سطر تاني<input id="${id('b')}" type="text" maxlength="50" autocomplete="off" placeholder="رقم أو وصف (اختياري)"></label>
  ${sw('ink','لون الكلام',INK,1)}
  ${c.tall?'<div><button class="btn" type="button" data-a="turn" aria-pressed="false">اكتب الكلام بالطول</button></div>':''}
  <label class="tsize sr" for="${id('z')}"><span>صغير</span><input id="${id('z')}" type="range" min="20" max="400" value="100" aria-label="حجم الجزء اللي اخترته"><span>كبير</span></label>
  <div class="row"><a class="btn gold" data-a="ask" target="_blank" rel="noopener">اطلب ده</a><button class="btn" type="button" data-a="save" hidden>احفظ الصورة</button></div></div>`;
  const q=s=>el.querySelector(s),cv=q('canvas'),x=cv.getContext('2d'),[fc,f]=mk(...c.flat),[tc,t]=mk(c.w,c.h),A=q('#'+id('a')),B=q('#'+id('b')),Z=q('#'+id('z')),msg=q('.tmsg'),[FW,FH]=c.flat;
  const s={ink:INK[1],hot:0,cloth:c.cloth?.[0],pic:Object.fromEntries(slots.map(n=>[n,{img:null,raw:null,full:n==='bg'&&!c.tee,key:false}])),sel:'a',o:{img:{x:0,y:0,s:1},bg:{x:0,y:0,s:1},a:{x:0,y:0,s:1},b:{x:0,y:0,s:1}},box:{}};let L={},busy=0;
  const text=(v,y,max,wt,o,n)=>{f.font=`${wt} 200px Alexandria,sans-serif`;const w=f.measureText(v).width,z=Math.min(max,200*FW*(1-c.pad*2)/w)*o.s;f.font=`${wt} ${z}px Alexandria,sans-serif`;f.fillStyle=s.ink[1];f.textAlign='center';f.textBaseline='middle';f.direction='rtl';const X=FW/2+o.x,Y=y*FH+o.y;f.fillText(v,X,Y);const W=f.measureText(v).width;s.box[n]=[X-W/2,Y-z*.62,W,z*1.24]};
  // الكلام بالطول: بيتقري من تحت لفوق، والسطر التاني جنبه
  const tallText=(v,X0,y,len,max,wt,o,n)=>{f.font=`${wt} 200px Alexandria,sans-serif`;const z=Math.min(max,200*len/f.measureText(v).width)*o.s,X=X0*FW+o.x,Y=y*FH+o.y;f.font=`${wt} ${z}px Alexandria,sans-serif`;f.fillStyle=s.ink[1];f.textAlign='center';f.textBaseline='middle';f.direction='rtl';const W=f.measureText(v).width;f.save();f.translate(X,Y);f.rotate(-Math.PI/2);f.fillText(v,0,0);f.restore();s.box[n]=[X-z*.62,Y-W/2,z*1.24,W]};
  const Q=c.at||{img:[.5,.34],a:[.7,.42,.5],b:[.85,.62]};
  const dash=(X,Y,W,H,c1)=>{f.save();f.strokeStyle=c1;f.lineWidth=5;f.setLineDash([20,14]);f.beginPath();f.roundRect(X,Y,W,H,26);f.stroke();f.restore()};
  const hole=[FW*.14,FH*.2,FW*.72,FH*.6];
  function spot(){const[X,Y,W,H]=hole;f.fillStyle='rgba(255,255,255,.34)';f.beginPath();f.roundRect(X,Y,W,H,26);f.fill();dash(X,Y,W,H,'#1c1c1e');const y=Y+H*.36,r=FW*.085;f.fillStyle='#1c1c1e';f.beginPath();f.arc(FW/2,y,r,0,7);f.fill();f.strokeStyle='#ffd982';f.lineWidth=11;f.lineCap='round';f.beginPath();f.moveTo(FW/2-r*.45,y);f.lineTo(FW/2+r*.45,y);f.moveTo(FW/2,y-r*.45);f.lineTo(FW/2,y+r*.45);f.stroke();
    f.fillStyle='#1c1c1e';f.textAlign='center';f.textBaseline='middle';f.direction='rtl';f.font=`700 ${FW*.082}px Alexandria,sans-serif`;f.fillText('حط اللوجو هنا',FW/2,Y+H*.72)}
  // مقبض التكبير في ركن الجزء المختار
  const G=q('.grip'),px=(X,Y)=>{const p=c.map(Math.min(1,Math.max(0,X/FW)),Math.min(1,Math.max(0,Y/FH)));return[p[0]/c.w*cv.clientWidth,p[1]/c.h*cv.clientHeight]};
  function grip(b){G.hidden=!b;if(!b)return;const p=px(b[0]-12,b[1]+b[3]+12);G.style.left=cv.offsetLeft+p[0]+'px';G.style.top=cv.offsetTop+p[1]+'px'}
  const size=v=>{s.o[s.sel].s=Math.min(4,Math.max(.2,v));Z.value=s.o[s.sel].s*100;heat();go()};
  let ht;const heat=()=>{s.hot=1;clearTimeout(ht);ht=setTimeout(()=>{s.hot=0;go()},6000)};
  function draw(){busy=0;if(!L.img)return;const a=A.value.trim(),b=B.value.trim(),im=s.pic.img.img,bg=s.pic.bg?.img,empty=!a&&!b&&!im&&!bg;s.box={};f.clearRect(0,0,FW,FH);if(s.cloth&&s.cloth[1]!=='#ffffff'){f.fillStyle=s.cloth[1];f.fillRect(0,0,FW,FH)}
    for(const n of['bg','img']){const S=s.pic[n],m=S?.img;if(!m)continue;const o=s.o[n],r=m.width/m.height;let w,h,y;if(S.full){w=Math.max(FW,FH*r)*o.s;h=w/r;y=.5}else{const mw=FW*(c.tall?.8:a||b?.52:.68),mh=FH*(n==='bg'?.3:a||b?.44:.62);w=Math.min(mw,mh*r)*o.s;h=w/r;y=Q[n][a||b?1:0]}const X=FW/2+o.x-w/2,Y=y*FH+o.y-h/2;f.drawImage(m,X,Y,w,h);s.box[n]=[X,Y,w,h]}
    const low=im&&!s.pic.img.full;if(s.turn){const y=low?.68:.55,len=FH*(low?.44:.66);if(a)tallText(a,b?.4:.5,y,len,FW*(b?.42:.52),700,s.o.a,'a');if(b)tallText(b,a?.76:.5,y,len,FW*.2,500,s.o.b,'b')}else{if(a)text(a,low?Q.a[0]:b?Q.a[1]:Q.a[2],FH*(low?.13:.2),700,s.o.a,'a');if(b)text(b,low?Q.b[0]:a?Q.b[1]:Q.a[2],FH*.09,500,s.o.b,'b')}if(empty&&!c.clean)spot();const hb=s.hot&&s.box[s.sel];grip(hb);if(hb)dash(hb[0]-12,hb[1]-12,hb[2]+24,hb[3]+24,'#c98a1b');el.classList.toggle('has',!empty);
    x.globalCompositeOperation='source-over';x.drawImage(L.img,0,0);
    const g=warp(c,fc);if(g){t.globalCompositeOperation='source-over';t.clearRect(0,0,c.w,c.h);t.drawImage(g,0,0);t.globalCompositeOperation='source-atop';x.globalCompositeOperation='source-over';
      // ضل المنتج نفسه بينزل على التصميم
      t.globalCompositeOperation='multiply';t.drawImage(L.shade,0,0);if(L.ink){t.globalCompositeOperation='source-atop';t.drawImage(...L.ink)}t.globalCompositeOperation='destination-in';t.drawImage(g,0,0);t.drawImage(L.mask,0,0);if(L.top){t.globalCompositeOperation='source-atop';t.drawImage(L.top,0,0)}x.globalAlpha=c.tee?.95:1;x.drawImage(tc,0,0);x.globalAlpha=1}
    const say=['عايز '+(c.item||c.title),s.cloth&&'لون العلم: '+s.cloth[0],a&&'مكتوب: '+a,b&&'والسطر التاني: '+b,(a||b)&&'لون الكلام: '+s.ink[0],(a||b)&&s.turn&&'الكلام بالطول',(im||bg)&&(im&&bg?'ومعايا لوجو وصورة هبعتهم هنا':'ومعايا تصميم هبعته هنا')].filter(Boolean).join('، ');s.say=say;if(c.tee){el.part=empty?'':'\n'+c.side+': '+(say.split('، ').slice(1).join('، ')||'سادة');for(const o of document.querySelectorAll('[data-try^=tee]'))o.mine?.();return}q('[data-a=ask]').href=`https://wa.me/${PHONE}?text=`+encodeURIComponent(say)}
  if(c.tee)el.mine=()=>{const p=[...document.querySelectorAll('[data-try^=tee]')].map(o=>o.part||'').join('');s.say='عايز تيشرت تخرج أبيض'+p;q('[data-a=ask]').href=`https://wa.me/${PHONE}?text=`+encodeURIComponent(s.say)};
  const go=()=>{if(!busy)busy=requestAnimationFrame(draw)};
  const pick=n=>{s.sel=n;Z.value=s.o[n].s*100;heat()};
  A.oninput=()=>{pick('a');go()};B.oninput=()=>{pick('b');go()};Z.oninput=()=>{s.o[s.sel].s=Z.value/100;heat();go()};
  function key(m,on){const[d,g]=mk(m.width,m.height);g.drawImage(m,0,0);if(on){const D=g.getImageData(0,0,d.width,d.height),p=D.data;for(let i=0;i<p.length;i+=4){const lo=Math.min(p[i],p[i+1],p[i+2]);if(lo>215)p[i+3]=Math.min(p[i+3],Math.max(0,(250-lo)*7.3))}g.putImageData(D,0,0)}return d}
  const ups=()=>{for(const n of slots){const S=s.pic[n],T=q(`.tbox[data-n=${n}]`),w=a=>T.querySelector(`[data-a=${a}]`);T.classList.toggle('pic',!!S.img);for(const a of['full','white','del'])w(a).hidden=!S.img;w('full').textContent=S.full?(n==='bg'||c.tee?'خليها صورة صغيرة':'خليه لوجو في النص'):c.tee?'كبّرها على قد الطباعة':'املا المنتج كله';w('white').textContent=S.key?'رجّع الخلفية البيضا':'شيل الخلفية البيضا';T.querySelector('b').textContent=ask[n][S.img?1:0]}};
  const take=async(F,n)=>{const S=s.pic[n];if(!F)return;let m=null;try{m=await createImageBitmap(F)}catch{const u=URL.createObjectURL(F);m=await pic(u);URL.revokeObjectURL(u)}if(!m){msg.textContent='الصورة دي مفتحتش. جرّب صورة PNG أو JPG.';return}
    msg.textContent='الصورة بتفضل على جهازك، ومش بتترفع في أي مكان.';const z=Math.min(1,1600/Math.max(m.width,m.height)),[d,g]=mk(Math.max(1,m.width*z|0),Math.max(1,m.height*z|0));g.drawImage(m,0,0,d.width,d.height);S.raw=S.img=d;S.key=false;s.o[n]={x:0,y:0,s:1};pick(n);ups();go();const r=cv.getBoundingClientRect();if(r.bottom<200||r.top>innerHeight-200)cv.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'})};
  const inp=q('#'+id('img'));for(const n of slots)q('#'+id(n)).onchange=e=>{const F=e.target.files[0];e.target.value='';take(F,n)};
  const over=t=>{for(const T of el.querySelectorAll('.tbox'))T.classList.toggle('over',T===t)},to=e=>e.target.closest?.('.tbox')||q('.tbox');
  el.ondragover=e=>{e.preventDefault();over(to(e))};el.ondragleave=e=>{if(!el.contains(e.relatedTarget))over()};el.ondrop=e=>{e.preventDefault();over();take(e.dataTransfer.files[0],to(e).dataset.n)};
  // لون القماش: لو لون الكلام مش هيبان عليه بيتبدّل لوحده، إلا لو العميل اختاره بنفسه
  const val=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.3+(n>>8&255)*.59+(n&255)*.11},setCloth=v=>{s.cloth=v;if(!s.own){s.ink=INK[val(v[1])>125?1:0];for(const o of q('[data-s=ink]').querySelectorAll('button'))o.setAttribute('aria-pressed',o.dataset.c===s.ink[1])}go()};
  const any=q('.anyc input');if(any)any.oninput=()=>{for(const o of q('[data-s=cloth]').querySelectorAll('button'))o.setAttribute('aria-pressed',false);any.parentNode.classList.add('on');any.parentNode.style.setProperty('--c',any.value);setCloth(['لون خاص '+any.value,any.value])};
  el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const S=b.closest('[data-s]');
    if(S){for(const o of S.querySelectorAll('button'))o.setAttribute('aria-pressed',o===b);const v=[b.dataset.n,b.dataset.c];if(S.dataset.s==='cloth'){any.parentNode.classList.remove('on');return setCloth(v)}s.ink=v;s.own=true;return go()}
    const a=b.dataset.a,n=b.closest('.tbox')?.dataset.n,I=s.pic[n];if(a==='full'){I.full=!I.full;s.o[n]={x:0,y:0,s:1};pick(n)}else if(a==='turn'){s.turn=!s.turn;b.setAttribute('aria-pressed',s.turn);b.textContent=s.turn?'رجّع الكلام بالعرض':'اكتب الكلام بالطول';for(const n of['a','b'])s.o[n]={x:0,y:0,s:1};pick('a')}else if(a==='white'){I.key=!I.key;I.img=key(I.raw,I.key)}else if(a==='del'){I.img=I.raw=null;I.full=n==='bg'&&!c.tee;msg.textContent='';pick('a')}
    else if(a==='save'){s.hot=0;draw();const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.92)),file=new File([bl],c.tee?`shehab-tshirt-${k==='tee'?'front':'back'}.jpg`:'shehab-design.jpg',{type:'image/jpeg'});
      if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],text:s.say})}catch{}}else{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download=file.name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),2e3);msg.textContent='الصورة اتحفظت. ابعتها لنا في محادثة الواتساب.'}return}
    ups();go()};
  if(top_){const b=q('[data-a=save]');b.hidden=false;if(matchMedia('(pointer:coarse)').matches&&navigator.share)b.textContent='ابعت الصورة'}
  /* سحب التصميم على المنتج */
  const at=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*c.w,Y=(e.clientY-r.top)/r.height*c.h;let m=1e9,o;for(let i=0;i<=50;i++)for(let j=0;j<=50;j++){const p=c.map(i/50,j/50),d=(p[0]-X)**2+(p[1]-Y)**2;if(d<m){m=d;o=[i/50,j/50]}}if(m>=3600)return null;for(let g=.02;g>.0004;g/=3){const[u,v]=o;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const U=u+i*g/3,V=v+j*g/3,p=c.map(U,V),d=(p[0]-X)**2+(p[1]-Y)**2;if(d<m){m=d;o=[U,V]}}}return[o[0]*FW,o[1]*FH]};
  const hit=p=>p&&['b','a','img','bg'].find(n=>{const b=s.box[n];return b&&p[0]>b[0]-25&&p[0]<b[0]+b[2]+25&&p[1]>b[1]-25&&p[1]<b[1]+b[3]+25});let d=null;const inHole=p=>p&&!el.classList.contains('has')&&p[0]>hole[0]&&p[0]<hole[0]+hole[2]&&p[1]>hole[1]&&p[1]<hole[1]+hole[3];cv.onclick=e=>{if(inHole(at(e)))inp.click()};
  const pt=new Map();let z2=null;const two=()=>{const[a,b]=[...pt.values()];return{d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),m:at({clientX:(a[0]+b[0])/2,clientY:(a[1]+b[1])/2})}};
  cv.addEventListener('touchstart',e=>{if(e.touches.length>1?el.classList.contains('has'):hit(at(e.touches[0])))e.preventDefault()},{passive:false});
  cv.addEventListener('touchmove',e=>{if((d||z2)&&e.cancelable)e.preventDefault()},{passive:false});
  cv.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);
    // صباعين: تكبير وتصغير وتحريك في نفس الوقت
    if(pt.size===2&&el.classList.contains('has')){const w=two(),n=d?d[1]:hit(w.m)||(s.box[s.sel]?s.sel:Object.keys(s.box)[0]);if(!n)return;d=null;pick(n);z2={...w,n,o:{...s.o[n]}};for(const k of pt.keys())try{cv.setPointerCapture(k)}catch{}q('.tip').hidden=true;return}
    if(pt.size>1)return;const p=at(e),n=hit(p);if(!n){if(s.hot){s.hot=0;clearTimeout(ht);go()}return}pick(n);go();d=[p,n,{...s.o[n]}];cv.setPointerCapture(e.pointerId);q('.tip').hidden=true};
  cv.onpointermove=e=>{if(pt.has(e.pointerId))pt.set(e.pointerId,[e.clientX,e.clientY]);if(z2){if(pt.size<2)return;const w=two(),o=s.o[z2.n];if(w.m&&z2.m){o.x=z2.o.x+w.m[0]-z2.m[0];o.y=z2.o.y+w.m[1]-z2.m[1]}return size(z2.o.s*w.d/z2.d)}
    if(!d){if(e.pointerType==='mouse'){const p=at(e);cv.style.cursor=hit(p)?'grab':inHole(p)?'pointer':''}return}const p=at(e);if(!p)return;const o=s.o[d[1]];o.x=d[2].x+p[0]-d[0][0];o.y=d[2].y+p[1]-d[0][1];if(Math.abs(o.x)<14)o.x=0;heat();go()};
  cv.onpointerup=cv.onpointercancel=e=>{pt.delete(e.pointerId);d=null;if(pt.size<2)z2=null};
  cv.addEventListener('wheel',e=>{const n=hit(at(e));if(!n)return;e.preventDefault();if(s.sel!==n)pick(n);size(s.o[n].s*Math.exp(-e.deltaY*.0015))},{passive:false});
  let gz=null;G.onpointerdown=e=>{const b=s.box[s.sel];if(!b)return;e.preventDefault();const r=cv.getBoundingClientRect(),m=px(b[0]+b[2]/2,b[1]+b[3]/2),x0=r.left+m[0],y0=r.top+m[1];gz=[x0,y0,Math.max(12,Math.hypot(e.clientX-x0,e.clientY-y0)),s.o[s.sel].s];G.setPointerCapture(e.pointerId);q('.tip').hidden=true};
  G.onpointermove=e=>{if(gz)size(gz[3]*Math.hypot(e.clientX-gz[0],e.clientY-gz[1])/gz[2])};G.onpointerup=G.onpointercancel=()=>gz=null;
  const load=async()=>{const n=['img','shade','top','mask','fold'],r=await Promise.all(n.map(k=>c[k]?pic('assets/try/'+c[k]+'.webp'):null));n.forEach((k,i)=>L[k]=r[i]);if(L.fold)L.ink=cloth(c,L.fold);draw();document.fonts?.load('700 40px Alexandria','أ').then(go)};
  const tIO=new IntersectionObserver(e=>{if(e[0].isIntersecting){tIO.disconnect();load()}},{rootMargin:'900px'});tIO.observe(el)}
/* شاشة التصميم: أي زرار عليه data-design بيفتحها على المنتج بتاعه */
const D=document.getElementById('teeDlg');if(D){const T=[...D.querySelectorAll('[data-side]')],B=D.querySelector('.tbody'),N={tee:'صمّم تيشرتك',flag:'صمّم علمك',mug:'صمّم المج',metal:'صمّم البوكس',stamp:'صمّم ختمك'};
  const show=k=>{for(const o of D.querySelectorAll('[data-try],[data-panel]'))o.hidden=(o.dataset.try||o.dataset.panel)!==k;for(const o of T){const on=o.dataset.side===k;o.classList.toggle('is',on);o.setAttribute('aria-pressed',on)}B.scrollTop=0};let side='tee';
  for(const b of document.querySelectorAll('[data-design]'))b.onclick=()=>{const k=b.dataset.design;D.querySelector('.seg').hidden=k!=='tee';document.getElementById('teeT').textContent=N[k];show(k==='tee'?side:k);D.showModal();B.scrollTop=0;document.documentElement.style.overflow='hidden'};
  for(const b of T)b.onclick=()=>show(side=b.dataset.side);
  D.addEventListener('close',()=>document.documentElement.style.overflow='');document.getElementById('teeClose').onclick=()=>D.close()}
}
