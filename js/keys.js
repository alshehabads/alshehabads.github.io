/* الكتابة على الموبايل: لما الكيبورد تطلع، الشاشة بتاخد المساحة الفاضية بس، والصورة بتقرّب على مكان الكلام */
(()=>{const D=document.getElementById('teeDlg'),V=window.visualViewport;if(!D||!V)return;
const small=matchMedia('(max-width:900px) and (pointer:coarse)'),body=D.querySelector('.tbody'),TXT='.fld input:not([type=file]):not([type=range]),.fld textarea';
// w: جزء الصورة اللي يبان بالعرض، c: مكان الكلام لو لسه مفيش كلام
const VIEW={tee:{w:.6,c:[.5,.47]},teeback:{w:.6,c:[.5,.42]},flag:{w:.46,c:[.56,.42]},mug:{w:.72,c:[.57,.52]},stamp:{w:.6,c:[.372,.86]},metal:{w:.62,c:[.5,.5]}};
let F=null,P=null,top0=0,full=0,shut=false,tm;
for(const i of D.querySelectorAll(TXT))if(i.tagName==='INPUT')i.enterKeyHint='done';
function fit(){if(!P)return;const s=P.querySelector('.tscene'),n=s.querySelector('canvas,.mscene'),k=VIEW[P.dataset.try||P.dataset.panel],W=s.clientWidth,H=s.clientHeight,A=n.tagName==='CANVAS'?n.height/n.width:1420/1199;let c=P.spot||k.c,w=W/k.w;
  if(P.id==='mbox')c=n.classList.contains('v2')?[.54,F.id==='mNum'?.77:.56]:[.5,F.id==='mNum'?.78:.7];
  if(P.spot?.[2])w=Math.min(w,H/(P.spot[2]*1.12)/A);if(P.id==='stampBox')w=Math.min(w,H/.33/A);w=Math.max(w,Math.min(W,H/A));const h=w*A,at=(v,S,B)=>S<=B?(B-S)/2:Math.min(0,Math.max(B-S,B/2-v*S));
  Object.assign(n.style,{width:w+'px',height:h+'px',left:at(c[0],w,W)+'px',top:at(c[1],h,H)+'px'})}
function lay(){if(!F)return;const h=V.height;full=Math.max(full,h);D.style.setProperty('--kh',h+'px');D.style.top=V.offsetTop+'px';body.scrollTop=0;fit();if(h<full*.8)shut=true;else if(shut&&h>full*.92)F.blur()}
function on(f){const first=!F;clearTimeout(tm);if(first){top0=body.scrollTop;full=Math.max(V.height,innerHeight);shut=false}else P.fit=null;for(const o of D.querySelectorAll('.kcur'))o.classList.remove('kcur');F=f;P=f.closest('.try');for(let o=f;o&&!o.classList.contains('ctl');o=o.parentElement)o.classList.add('kcur');D.classList.add('kb');P.fit=fit;lay()}
function off(){if(!F)return;const s=P.querySelector('.tscene canvas,.mscene'),o1=P;s.removeAttribute('style');P.fit=null;requestAnimationFrame(()=>o1.redraw?.());F=P=null;D.classList.remove('kb');for(const o of D.querySelectorAll('.kcur'))o.classList.remove('kcur');D.style.removeProperty('--kh');D.style.top='';body.scrollTop=top0}
D.addEventListener('focusin',e=>{if(small.matches&&e.target.matches(TXT))on(e.target)});
D.addEventListener('focusout',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!document.activeElement?.matches(TXT))off()},80)});
D.addEventListener('keydown',e=>{if(F&&e.key==='Enter'&&F.tagName==='INPUT'&&!e.isComposing){e.preventDefault();F.blur()}});
D.addEventListener('input',()=>{if(F)requestAnimationFrame(fit)});
D.addEventListener('close',off);document.getElementById('kDone').onclick=()=>F?.blur();
// لمسة على الصورة بتقفل الكيبورد
D.addEventListener('pointerdown',e=>{if(F&&e.target.closest('.tscene')){e.preventDefault();e.stopPropagation();F.blur()}},true);
V.addEventListener('resize',lay);V.addEventListener('scroll',lay)})();
