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

const intro=G('intro'),scene=G('scene'),bgv=G('bgv');
[scene,bgv].forEach(v=>{v.playbackRate=.8;if(reduce){v.removeAttribute('autoplay');v.pause()}});
/* title letters */
const tt=G('introTitle');tt.innerHTML='Bixbox Studio'.split('').map((c,i)=>c===' '?' ':`<span aria-hidden="true" style="animation-delay:${(1.3+i*.07).toFixed(2)}s">${c}</span>`).join('');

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
const finish=then=>{intro.classList.add('done');lockScroll(false);scrollTo(0,0);setTimeout(heroGo,150);setTimeout(()=>{scene.pause();intro.remove();if(then)then()},650)};
const enter=then=>{if(entered)return;entered=true;if(reduce){finish(then);return}intro.classList.add('go');setTimeout(()=>finish(then),1350)};
G('enter').addEventListener('click',()=>enter(()=>setMenu(true)));
G('introMenu').addEventListener('click',()=>{entered=true;finish(()=>setMenu(true))});
G('skip').addEventListener('click',()=>{entered=true;finish()});
intro.querySelectorAll('.inav button').forEach(b=>b.addEventListener('click',()=>{entered=true;finish(()=>document.querySelector(b.dataset.to).scrollIntoView())}));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!entered){entered=true;finish()}else if(mp.classList.contains('open'))setMenu(false);else if(lb.classList.contains('open'))closeLb();else if(reader.classList.contains('open'))closeReader()}});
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
 <div class="face front" role="button" tabindex="0" aria-label="${esc(x.t)}: show details"><div class="slot"><img src="${IMG(x)}" alt="${esc(x.t)} listing photo" loading="lazy"></div><h3>${esc(x.t)}</h3><p class="meta">${KIND[x.g]} · <span style="color:${rc}">${rn}</span></p><div class="row">${P(x)}<span style="display:flex;gap:8px;align-items:center"><span class="tap">Flip</span><button class="zoom" data-z="${x.id}" aria-label="See ${esc(x.t)} big"><svg><use href="#mag"/></svg></button></span></div></div>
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
  res.innerHTML=`<div class="slot"><img src="${IMG(it)}" alt="${esc(it.t)} listing photo"></div><div><p class="rn">${note}</p><h3>${esc(it.t)}</h3><p style="color:#b4a8b8;font-size:16px;margin:2px 0 8px">${KIND[it.g]}</p><p>${P(it)}</p><a class="pill gold sm" style="margin-top:12px" href="${L(it.id)}">Claim it on Etsy</a></div>`}},65)};
G('die').onclick=roll;G('rollbtn').onclick=roll;

/* ===== stats ===== */
const AB=['STR','DEX','CON','INT','WIS','CHA'],DEF=[10,14,12,11,16,9];
G('abil').innerHTML=AB.map((a,k)=>`<div id="b${k}"><label for="a${k}">${a}</label><input id="a${k}" inputmode="numeric" maxlength="2" placeholder="${DEF[k]}"><small id="m${k}"></small></div>`).join('');
const mod=v=>{const m=Math.floor((v-10)/2);return(m>=0?'+':'')+m};
const ins=AB.map((a,k)=>G('a'+k));
ins.forEach((i,k)=>{const up=()=>{const v=parseInt(i.value||i.placeholder,10);G('m'+k).textContent=isNaN(v)?'':mod(v)};i.addEventListener('input',up);up()});
const d6=()=>1+Math.floor(Math.random()*6),logEl=G('log');
G('rollstats').onclick=()=>{const rs=AB.map(()=>{const r=[d6(),d6(),d6(),d6()].sort((a,b)=>b-a);return{r,sum:r[0]+r[1]+r[2]}});let n=0;
 const t=setInterval(()=>{ins.forEach(i=>i.value=3+Math.floor(Math.random()*16));if(++n>(reduce?0:12)){clearInterval(t);rs.forEach((x,k)=>{ins[k].value=x.sum;ins[k].dispatchEvent(new Event('input'));const b=G('b'+k);b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit')});logEl.textContent=rs.map((x,k)=>AB[k]+' '+x.r.join('·')+' → '+x.sum).join('   ')}},55)};
G('clear').onclick=()=>{ins.forEach(i=>{i.value='';i.dispatchEvent(new Event('input'))});logEl.textContent=''};

/* ===== lore ===== */
const CATS=['All',...new Set(ARTICLES.map(a=>a.cat))];let LC='All';
const FEAT=ARTICLES.filter(a=>a.featured);let fi=0;
const img=id=>BY[id]?IMG(BY[id]):'';
const feat=G('lorefeat');
const drawFeat=()=>{const a=FEAT[fi];feat.querySelectorAll(':scope>:not(.c)').forEach(n=>n.remove());
 feat.insertAdjacentHTML('afterbegin',`<div class="pic"><img src="${img(a.cover)}" alt=""></div><div class="txt"><p class="lbl">Featured · ${esc(a.cat)}</p><h3>${esc(a.title)}</h3><p style="color:#ddd2c1">${esc(a.excerpt)}</p><p style="color:var(--mute);font-size:15px">${a.read} min read</p><div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><button class="pill gold sm" data-read="${a.slug}">Read the guide</button><div class="dots"><button class="xbtn arw" style="position:static" data-f="-1" aria-label="Previous featured guide">‹</button>${FEAT.map((_,i)=>`<button data-d="${i}" aria-pressed="${i===fi}" aria-label="Featured guide ${i+1}"></button>`).join('')}<button class="xbtn arw" style="position:static" data-f="1" aria-label="Next featured guide">›</button></div></div></div>`);
 if(!reduce)feat.querySelector('.pic img').animate([{opacity:0,transform:'rotate(-8deg) scale(.9)'},{opacity:1}],{duration:600,easing:'ease-out'})};
feat.addEventListener('click',e=>{const f=e.target.closest('[data-f]'),d=e.target.closest('[data-d]');if(f){fi=(fi+ +f.dataset.f+FEAT.length)%FEAT.length;drawFeat()}if(d){fi=+d.dataset.d;drawFeat()}});
drawFeat();let fTimer=reduce?0:setInterval(()=>{fi=(fi+1)%FEAT.length;drawFeat()},7000);feat.addEventListener('pointerenter',()=>clearInterval(fTimer));
const lt=G('ltabs');lt.innerHTML=CATS.map((c,i)=>`<button data-c="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join('');
const drawPosts=()=>{G('posts').innerHTML=ARTICLES.filter(a=>LC==='All'||a.cat===LC).map((a,i)=>`<button class="post fx reveal in" data-read="${a.slug}" style="animation:navin .6s ${i*.07}s both;opacity:0;transform:translateY(16px)"><div class="art"><img src="${img(a.cover)}" alt="" loading="lazy"></div><div class="body"><span class="lbl" style="font-size:11px">${esc(a.cat)}</span><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><span class="meta">${a.read} min read · Read more</span></div></button>`).join('');
 G('posts').querySelectorAll('.fx').forEach(el=>['tl','tr','bl','br'].forEach(p=>{const s=document.createElement('span');s.className='c '+p;s.setAttribute('aria-hidden','true');s.innerHTML='<svg><use href="#corner"/></svg>';el.appendChild(s)}))};
lt.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;LC=b.dataset.c;lt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawPosts()});
drawPosts();
const reader=G('reader'),rbox=G('rbox');let rFrom=null;
const openReader=slug=>{const a=ARTICLES.find(x=>x.slug===slug);if(!a)return;rFrom=document.activeElement;
 rbox.querySelectorAll(':scope>:not(.c)').forEach(n=>n.remove());
 rbox.insertAdjacentHTML('afterbegin',`<button class="xbtn" id="rclose" aria-label="Close guide">×</button><p class="lbl">${esc(a.cat)}</p><h2 id="rtitle" style="margin-top:8px">${esc(a.title)}</h2><p class="by">By BX · Bixbox Studio · ${a.read} min read</p><p class="lead">${esc(a.lead)}</p><div class="body">${a.body}</div><p class="lbl" style="margin-top:26px">Loot from this guide</p><div class="loot">${a.loot.filter(id=>BY[id]).map(id=>{const x=BY[id];return `<a href="${L(id)}"><div class="slot"><img src="${IMG(x)}" alt="${esc(x.t)} listing photo" loading="lazy"></div>${esc(x.t)}<br>${P(x)}</a>`}).join('')}</div>`);
 rbox.scrollTop=0;reader.classList.add('open');lockScroll(true);G('rclose').onclick=closeReader;setTimeout(()=>G('rclose').focus(),50)};
const closeReader=()=>{reader.classList.remove('open');lockScroll(false);if(rFrom)rFrom.focus({preventScroll:true})};
reader.addEventListener('click',e=>{if(e.target===reader)closeReader()});
document.addEventListener('click',e=>{const r=e.target.closest('[data-read]');if(r)openReader(r.dataset.read)});

/* ===== contact ===== */
const note=G('cnote');
G('cform').addEventListener('submit',async e=>{e.preventDefault();const n=G('cName').value.trim(),m=G('cEmail').value.trim(),t=G('cMsg').value.trim();
 if(!t){note.textContent='Write a message first.';G('cMsg').focus();return}
 const txt=`Hi BX,\n\n${t}\n\n${n||''}${m?' · '+m:''}`;
 try{await navigator.clipboard.writeText(txt);note.textContent='Copied. Paste it into Etsy messages and send.'}catch(_){note.textContent='Select your message and copy it into Etsy messages.'}});
G('copyMail').addEventListener('click',async e=>{try{await navigator.clipboard.writeText('hello@bixboxstudio.com');e.target.textContent='Copied'}catch(_){e.target.textContent='Select the address'}setTimeout(()=>e.target.textContent='Copy',1800)});

/* ===== reveals, counters, scroll ===== */
const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>rv.observe(el));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const b=e.target,raw=b.dataset.count,end=parseFloat(raw),dec=raw.includes('.')?1:0,suf=b.dataset.suffix||'',st=end>1000?end-60:0;let s=null;
 const step=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/1400,1),v=st+(end-st)*(1-Math.pow(1-p,3));b.textContent=v.toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);nio.unobserve(b)}),{threshold:.5});
if(!reduce)document.querySelectorAll('[data-count]').forEach(b=>nio.observe(b));
const veil=G('veil');let tk=false;
const onScroll=()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;const p=Math.min(scrollY/(innerHeight*.9),1);veil.style.setProperty('--v',(.15+p*.5).toFixed(2))})};
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.addEventListener('visibilitychange',()=>{if(reduce)return;document.hidden?bgv.pause():bgv.play().catch(()=>{})});
})();
