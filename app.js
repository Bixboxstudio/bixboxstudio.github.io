(()=>{
const ITEMS=window.ITEMS,ARTICLES=window.ARTICLES;
const G=id=>document.getElementById(id);
const L=id=>'https://www.etsy.com/listing/'+id;
const IMG=x=>`img/p/${x.id}.${x.x}`;
const BY={};ITEMS.forEach(x=>BY[x.id]=x);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=x=>x.s?`<span class="price">$${x.s}<s>$${x.o}</s></span>`:`<span class="price" style="font-size:.8em">See price on Etsy</span>`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS='http://www.w3.org/2000/svg';
const mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const add=(g,t,a)=>{const e=mk(t,a);(typeof g==='string'?G(g):g).appendChild(e);return e};
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const ridge=(x0,x1,y,amp,steps)=>{let pts=[[x0,y],[x1,y]];for(let s=0;s<steps;s++){const n=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];n.push(pts[i],[(ax+bx)/2,(ay+by)/2+(rnd()-.5)*amp])}n.push(pts[pts.length-1]);pts=n;amp*=.55}return pts};
const toPath=(pts,bottom)=>`M${pts[0][0]} ${bottom} `+pts.map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')+` L${pts[pts.length-1][0]} ${bottom}Z`;
const RUNES='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';

/* frame corners */
document.querySelectorAll('.fx').forEach(el=>['tl','tr','bl','br'].forEach(p=>{const s=document.createElement('span');s.className='c '+p;s.setAttribute('aria-hidden','true');s.innerHTML='<svg><use href="#corner"/></svg>';el.appendChild(s)}));

const intro=G('intro'),art2=G('art2');const art2Ready=(art2.decode?art2.decode():Promise.resolve()).catch(()=>{});

/* ===== menu popup ===== */
const mp=G('mpop'),mbtn=G('menubtn');let lastFocus=null;
const mr=G('mrunes');for(let k=0;k<24;k++){const a=k/24*Math.PI*2;const t=mk('text',{x:200+Math.cos(a)*165,y:207+Math.sin(a)*165});t.textContent=RUNES[k%RUNES.length];mr.appendChild(t)}
mp.querySelectorAll('.mlist a').forEach((a,i)=>a.style.transitionDelay=(.12+i*.05)+'s');
const lockScroll=v=>{document.documentElement.style.overflow=v?'hidden':''};
const setMenu=o=>{mp.classList.toggle('open',o);mp.setAttribute('aria-hidden',!o);mbtn.setAttribute('aria-expanded',o);lockScroll(o);if(o){lastFocus=document.activeElement;setTimeout(()=>G('mclose').focus(),60)}else if(lastFocus)lastFocus.focus({preventScroll:true})};
mbtn.addEventListener('click',()=>setMenu(true));G('mclose').addEventListener('click',()=>setMenu(false));
mp.addEventListener('click',e=>{if(e.target===mp)setMenu(false)});
mp.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href').startsWith('#'))setMenu(false)}));

/* ===== intro enter ===== */
const heroGo=()=>{const h=document.querySelector('.hero');h.querySelectorAll('.w').forEach((w,i)=>w.style.transitionDelay=(.15+i*.12)+'s');h.classList.add('go')};
lockScroll(true);
let entered=false;
const finish=then=>{intro.classList.add('done');lockScroll(false);scrollTo(0,0);setTimeout(heroGo,150);setTimeout(()=>{intro.remove();if(then)then()},720)};
const enter=then=>{if(entered)return;entered=true;if(reduce){finish(then);return}
 art2Ready.then(()=>{intro.classList.add('open');setTimeout(()=>intro.classList.add('dive'),1500);setTimeout(()=>finish(then),2750)})};
G('enter').addEventListener('click',()=>enter(()=>setMenu(true)));
G('introMenu').addEventListener('click',()=>{entered=true;finish(()=>setMenu(true))});
G('skip').addEventListener('click',()=>{entered=true;finish()});
intro.querySelectorAll('.inav button').forEach(b=>b.addEventListener('click',()=>{entered=true;finish(()=>document.querySelector(b.dataset.to).scrollIntoView())}));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!entered){entered=true;finish()}else if(mp.classList.contains('open'))setMenu(false);else if(lb.classList.contains('open'))closeLb();}});
G('enter').focus({preventScroll:true});

/* ===== hero + marquee ===== */
const MQ=['Character Sheets','Spell Cards','D&D Coloring Books','The Mega Bundle','40% Off on Etsy','Printable A4 PDFs','Instant Download','Druid and Cleric Decks','Halloween Coloring','11 Themes, 71 Pages'];
G('track2').innerHTML=[...MQ,...MQ].map(s=>`<span>${esc(s)}</span>`).join('');
const TH=["Shieldbearer's Pride","Royal Scroll","Celestial Botanist","Tactician's Block","Candlelight Scholar","Dragon's Legacy","Minimalist Master","Cozy Sky","Feywild Butterfly","Druid's Grove","Ancient Epic"];
const th=G('themes');th.innerHTML=TH.map(t=>`<span>${esc(t)}</span>`).join('');
const sp=[...th.children];let ti=0;const tick=()=>{sp.forEach((s,k)=>s.classList.toggle('on',k===ti));ti=(ti+1)%sp.length};tick();if(!reduce)setInterval(tick,1300);

/* ===== inventory ===== */
const R={L:['Legendary','#f0cf8a'],E:['Epic','#c3a6ff'],R:['Rare','#8fc2ff'],U:['Uncommon','#9fd99a']};
const KIND={sheet:'Character sheet',bundle:'Bundle',spell:'Spell cards',color:'D&D coloring book',halloween:'Halloween coloring',kawaii:'Kawaii coloring'};
const inv=G('inv');
inv.innerHTML=ITEMS.map((x,n)=>{const [rn,rc]=R[x.r];return `<div class="card" data-g="${x.g}" data-n="${n}" data-q="${esc((x.t+' '+x.d+' '+KIND[x.g]).toLowerCase())}">
<div class="inr">
 <div class="face front" role="button" tabindex="0" aria-label="${esc(x.t)}: show details"><div class="slot"><img src="${IMG(x)}" alt="${esc(x.t)} listing photo" loading="lazy"></div><h3>${esc(x.t)}</h3><p class="meta">${KIND[x.g]} · <span class="rar r-${x.r}">${rn}</span></p><div class="row">${P(x)}<span style="display:flex;gap:8px;align-items:center"><span class="tap">Flip</span><button class="zoom" data-z="${x.id}" aria-label="See ${esc(x.t)} big"><svg><use href="#mag"/></svg></button></span></div></div>
 <div class="face back" role="button" tabindex="-1" aria-label="${esc(x.t)} details: flip back"><span class="kind">${KIND[x.g]}</span><h3>${esc(x.t)}</h3><p class="d">${esc(x.d)}</p><ul>${x.b.map(v=>`<li>${esc(v)}</li>`).join('')}</ul><div class="bottom">${P(x)}<a class="pill gold sm" href="${L(x.id)}">View on Etsy</a></div></div>
</div></div>`}).join('');
const cards=[...inv.children];
inv.addEventListener('click',e=>{if(e.target.closest('a'))return;const z=e.target.closest('.zoom');if(z){e.stopPropagation();openLb(z.dataset.z);return}const c=e.target.closest('.card');if(!c)return;const on=c.classList.toggle('on');c.querySelector('.front').tabIndex=on?-1:0;c.querySelector('.back').tabIndex=on?0:-1;(on?c.querySelector('.back'):c.querySelector('.front')).focus({preventScroll:true})});
inv.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('face')){e.preventDefault();e.target.click()}});
const TABS=[['all','All'],['sheet','Character Sheets'],['bundle','Bundles'],['spell','Spell Cards'],['color','D&D Coloring'],['halloween','Halloween'],['kawaii','Kawaii']];
const tabs=G('tabs');tabs.innerHTML=TABS.map(([k,l],n)=>`<button data-f="${k}" aria-pressed="${n===0}">${l}<b>${k==='all'?ITEMS.length:ITEMS.filter(x=>x.g===k).length}</b></button>`).join('');
let F='all',Q='',S='shop',limit=16;const moreBtn=G('moreBtn');
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');cio.unobserve(e.target)}}),{threshold:.05});
const render=animate=>{let list=cards.filter(c=>(F==='all'||c.dataset.g===F)&&(!Q||c.dataset.q.includes(Q)));
 const price=c=>{const x=ITEMS[c.dataset.n];return x.s?+x.s:(S==='low'?999:-1)};
 if(S!=='shop')list.sort((a,b)=>S==='low'?price(a)-price(b):price(b)-price(a));else list.sort((a,b)=>a.dataset.n-b.dataset.n);
 const capped=F==='all'&&!Q;const show=capped?list.slice(0,limit):list;
 cards.forEach(c=>c.classList.add('hide'));
 show.forEach((c,i)=>{inv.appendChild(c);c.classList.remove('hide');if(animate&&!reduce){c.classList.remove('shown');c.style.transitionDelay=(i%8*.05)+'s';requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add('shown')))}else{c.style.transitionDelay=(i%4*.09)+'s';cio.observe(c)}});
 let em=inv.querySelector('.empty');if(!show.length){if(!em){em=document.createElement('p');em.className='empty';em.textContent='No loot matches that search. Try another word.';inv.appendChild(em)}}else if(em)em.remove();
 moreBtn.parentNode.hidden=!(capped&&list.length>limit);moreBtn.textContent=`Show all ${list.length} items`};
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;F=b.dataset.f;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));render(true)});
G('q').addEventListener('input',e=>{Q=e.target.value.trim().toLowerCase();render(true)});
G('sort').addEventListener('change',e=>{S=e.target.value;render(true)});
moreBtn.addEventListener('click',()=>{limit=999;render(false)});
render(false);

/* lightbox */
const lb=G('lb');let lbFrom=null;
const openLb=id=>{const x=BY[id];lbFrom=document.activeElement;G('lbImg').src=IMG(x);G('lbImg').alt=x.t+' listing photo';G('lbT').textContent=x.t;G('lbP').innerHTML=P(x);G('lbA').href=L(x.id);lb.classList.add('open');lockScroll(true);setTimeout(()=>G('lbClose').focus(),50)};
const closeLb=()=>{lb.classList.remove('open');lockScroll(false);if(lbFrom)lbFrom.focus({preventScroll:true})};
G('lbClose').addEventListener('click',closeLb);lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
document.querySelectorAll('.stack .sc').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openLb(a.href.split('/').pop())}));

/* ===== dice ===== */
const dsvg=G('diesvg'),dn=G('dnum'),res=G('result');let rot=0,busy=false;
const POOL=ITEMS.filter(x=>x.s);
const roll=()=>{if(busy)return;busy=true;const r=1+Math.floor(Math.random()*20);rot+=720+Math.floor(Math.random()*160);dsvg.style.transform=`rotate(${rot}deg)`;let n=0;
 const t=setInterval(()=>{dn.textContent=1+Math.floor(Math.random()*20);if(++n>(reduce?0:16)){clearInterval(t);dn.textContent=r;busy=false;
  const it=r===20?BY['4581552760']:POOL[1+Math.floor(Math.random()*(POOL.length-1))];
  const note=r===20?'Natural 20 · Critical success':r>=10?'Success · you rolled '+r:r===1?'Natural 1 · the loot pities you':'You rolled '+r+' · still a find';
  res.innerHTML=`<div class="slot"><img src="${IMG(it)}" alt="${esc(it.t)} listing photo"></div><div><p class="rn">${note}</p><h3>${esc(it.t)}</h3><p class="rkind" style="font-size:16px;margin:2px 0 8px">${KIND[it.g]}</p><p>${P(it)}</p><a class="pill gold sm" style="margin-top:12px" href="${L(it.id)}">Claim it on Etsy</a></div>`}},65)};
G('die').onclick=roll;G('rollbtn').onclick=roll;

/* ===== lore: guide book ===== */
const ICON={sheet:'<svg viewBox="0 0 24 24" fill="none" stroke="#f3d79c" stroke-width="1.6" stroke-linecap="round"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11h7M9 14h7M9 17h5"/></svg>',
 color:'<svg viewBox="0 0 24 24" fill="none" stroke="#f3d79c" stroke-width="1.6" stroke-linecap="round"><path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12l-2 6 6-2"/><path d="M4 20c1-1 2-1 2-1"/></svg>',
 spell:'<svg viewBox="0 0 24 24" fill="none" stroke="#f3d79c" stroke-width="1.6" stroke-linecap="round"><path d="M12 2l2.2 5.6L20 9l-4.6 3.6L17 19l-5-3.2L7 19l1.6-6.4L4 9l5.8-1.4z"/></svg>'};
const KEYS=['sheet','color','spell'],RN=['I','II','III'];
const img=id=>BY[id]?IMG(BY[id]):'';
let gi=0,view='guide',turning=false;
const bkt=G('bktabs'),pgL=G('pgL'),rbody=G('rbody'),rfoot=G('rfoot'),flip=G('flip'),book=G('book');
bkt.innerHTML=ARTICLES.map((a,i)=>`<button role="tab" aria-selected="${i===0}" aria-label="${esc(a.cat)} guide" title="${esc(a.cat)}" data-i="${i}">${ICON[KEYS[i]]}</button>`).join('');
const drawL=()=>{const a=ARTICLES[gi];pgL.innerHTML=`<div class="ribbon"><b>${RN[gi]}</b><span>${esc(a.cat)}</span></div><p class="rank">Chapter ${RN[gi]} · Guide</p><div class="cov"><img src="${img(a.cover)}" alt="${esc(BY[a.cover]?BY[a.cover].t:'')} listing photo"></div><h3>${esc(a.title)}</h3><p class="mins">${a.read} min read · by BX</p>`};
const drawR=()=>{const a=ARTICLES[gi];
 rbody.innerHTML=view==='guide'?`<p class="lead">${esc(a.lead)}</p>${a.body}`:`<p class="lead">Items from this chapter, ready to download on Etsy.</p><div class="loot">${a.loot.filter(id=>BY[id]).map(id=>{const x=BY[id];return `<a href="${L(id)}"><img src="${IMG(x)}" alt="${esc(x.t)} listing photo" loading="lazy"><span><b>${esc(x.t)}</b>${P(x)}</span></a>`}).join('')}</div>`;
 rbody.scrollTop=0;const f=BY[a.loot[0]];rfoot.innerHTML=f?`<img src="${IMG(f)}" alt=""><span class="price">$${f.s}<s>$${f.o}</s></span><a class="pill gold sm" href="${L(f.id)}">Get it on Etsy</a>`:''};
drawL();drawR();
const wide=()=>innerWidth>820&&!reduce;
const turn=fn=>{if(turning)return;
 if(!wide()){fn();drawL();drawR();[pgL,rbody,rfoot].forEach(el=>el.animate&&el.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'}));return}
 turning=true;const D=1150,E='cubic-bezier(.35,.05,.25,1)';
 [rbody,rfoot].forEach(el=>el.animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards'}));
 flip.style.visibility='visible';
 const faces=[...flip.children];faces.forEach(f=>f.animate([{opacity:0},{opacity:1}],{duration:140,fill:'forwards'}));
 setTimeout(()=>{fn();drawR();[rbody,rfoot].forEach(el=>el.animate([{opacity:0},{opacity:1}],{duration:500,delay:180,fill:'forwards'}))},150);
 const an=flip.animate([
  {transform:'rotateY(0deg) skewY(0deg)','--sh':0},
  {transform:'rotateY(-35deg) skewY(-2.5deg) scaleX(.97)','--sh':.4,offset:.25},
  {transform:'rotateY(-90deg) skewY(0deg) scaleX(.94)','--sh':1,offset:.5},
  {transform:'rotateY(-145deg) skewY(2deg) scaleX(.97)','--sh':.5,offset:.75},
  {transform:'rotateY(-180deg) skewY(0deg)','--sh':0}],{duration:D,delay:120,easing:E,fill:'forwards'});
 G('bshade').animate([{opacity:0},{opacity:.7,offset:.5},{opacity:0}],{duration:D,delay:120,easing:'ease-in-out'});
 setTimeout(()=>pgL.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}),120+D*.55);
 an.onfinish=()=>{drawL();pgL.animate([{opacity:0},{opacity:1}],{duration:380,fill:'forwards'});
  faces.forEach(f=>f.animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'}));setTimeout(()=>{flip.getAnimations({subtree:true}).forEach(x=>x.cancel());flip.style.visibility='hidden';turning=false},270)}};
bkt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||+b.dataset.i===gi)return;const n=+b.dataset.i;turn(()=>{gi=n;view='guide';bkt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));book.querySelectorAll('.rtabs button').forEach(x=>x.setAttribute('aria-selected',x.dataset.v==='guide'))})});
book.querySelector('.rtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.v===view)return;view=b.dataset.v;book.querySelectorAll('.rtabs button').forEach(x=>x.setAttribute('aria-selected',x===b));drawR();rbody.animate&&rbody.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300})});

/* ===== contact ===== */
const note=G('cnote');
G('cform').addEventListener('submit',e=>{e.preventDefault();const n=G('cName').value.trim(),m=G('cEmail').value.trim(),t=G('cMsg').value.trim();
 if(!t){note.textContent='Write a message first.';G('cMsg').focus();return}
 const body=`${t}\n\n${n||''}${m?' · '+m:''}`;
 location.href='mailto:bixboxstudioshop@gmail.com?subject='+encodeURIComponent('Hello from '+(n||'an adventurer'))+'&body='+encodeURIComponent(body);
 note.textContent='Opening your email app…'});
G('copyMail').addEventListener('click',async e=>{try{await navigator.clipboard.writeText('bixboxstudioshop@gmail.com');e.target.textContent='Copied'}catch(_){e.target.textContent='Select the address'}setTimeout(()=>e.target.textContent='Copy',1800)});

/* ===== reveals, counters, scroll ===== */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>rv.observe(el));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target,raw=b.dataset.count,end=parseFloat(raw),dec=raw.includes('.')?1:0,suf=b.dataset.suffix||'',st=end>1000?end-60:0;let s=null;
 const step=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/1400,1),v=st+(end-st)*(1-Math.pow(1-p,3));b.textContent=v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);nio.unobserve(b)}),{threshold:.5});
if(!reduce)document.querySelectorAll('[data-count]').forEach(b=>nio.observe(b));
const layers={},order=[];document.querySelectorAll('.bgl').forEach(l=>{layers[l.dataset.k]=l;order.push(l.dataset.k)});let curBg='hero';
const load=k=>{const l=layers[k];if(l&&l.dataset.src){l.style.backgroundImage=`url(${l.dataset.src})`;delete l.dataset.src}};
load('hero');load('relic');
const setBg=k=>{if(k===curBg||!layers[k])return;load(k);const n=order[order.indexOf(k)+1];if(n)load(n);layers[curBg].classList.remove('on');layers[k].classList.add('on');curBg=k};
const bio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setBg(e.target.dataset.bg)}),{rootMargin:'-45% 0px -45% 0px'});
document.querySelectorAll('[data-bg]').forEach(el=>bio.observe(el));
const tb=G('themebtn'),root=document.documentElement;
const label=()=>tb.setAttribute('aria-label',root.dataset.theme==='light'?'Switch to dark theme':'Switch to light theme');label();
tb.addEventListener('click',()=>{root.classList.add('tt');root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('bx-theme',root.dataset.theme)}catch(_){}label();setTimeout(()=>root.classList.remove('tt'),600)});
})();
