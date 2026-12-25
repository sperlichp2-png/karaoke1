'use strict';
const $=(s,r=document)=>r.querySelector(s),load=(k,d)=>{try{return Object.assign(d,JSON.parse(localStorage.getItem(k)))}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function el(t,c,...k){const e=document.createElement(t);if(c)e.className=c;e.append(...k);return e}
const bt=(t,f,c='btn')=>{const b=el('button',c,t);b.type='button';b.onclick=f;return b};
const IC={srdce:'<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',plus:'<path d="M12 5v14M5 12h14"/>',zpet:'<path d="M15 5l-7 7 7 7"/>',kos:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',nahoru:'<path d="M12 19V6M6 11l6-6 6 6"/>',domu:'<path d="M12 3l9 8v10h-6v-6H9v6H3V11z"/>',nota:'<circle cx="7" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M10 18V6l10-2v12"/>',fronta:'<path d="M4 6h16M4 12h10M4 18h7M17 13v7l5-3.5z"/>',mik:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',hraj:'<path d="M6 3l15 9-15 9z"/>',pauza:'<rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/>',znovu:'<path d="M4 12a8 8 0 1 0 2.5-5.8M4 3.5V8h4.5"/>',dal:'<path d="M5 5l10 7-10 7zM19 5v14"/>',konec:'<rect x="6" y="6" width="12" height="12" rx="2"/>'};
const ic=i=>{const x=el('span');x.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg>`;return x.firstChild},ibt=(i,t,f,c)=>{const b=bt('',f,c);b.append(ic(i),t);return b};
const ib=(i,l,f,c='i')=>{const b=el('button',c);b.type='button';b.innerHTML=`<svg class="${i==='srdce'?'f':''}" viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg>`;b.setAttribute('aria-label',l);b.onclick=f;return b};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
let tT;function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(tT);tT=setTimeout(()=>e.hidden=true,3500)}
// ---------- data ----------
const st=load('stav',{fav:[],last:[],vid:{},my:[],q:[],kdo:[],kat:'cz',suf:'karaoke',rady:0});const ulozit=()=>save('stav',st);
const S=[],BY=new Map();for(const [k] of KAT)for(const l of DATA[k].split('\n')){const [a,t]=l.split('|');for(const n of t.split(';')){const id=a+'|'+n,o=BY.get(id);if(o){o.k.push(k);continue}const s={id,a,n,k:[k],s:norm(n+' '+a)};BY.set(id,s);S.push(s)}}
const myS=m=>({id:'my:'+m.id,a:m.a||'Moje videa',n:m.n||'Video z YouTube',k:['my'],s:norm((m.n||'')+' '+(m.a||'')),my:m});
const song=id=>id.startsWith('my:')?(m=>m&&myS(m))(st.my.find(m=>'my:'+m.id===id)):BY.get(id);
const vidOf=s=>s.my?s.my.id:st.vid[s.id]||VIDEA[s.id]||'';
const LIDE=['Česká lidová','Moravská lidová','Slovenská lidová','Hospodské','Dechovky','Různí','Dětské písničky','České koledy','Slovenské koledy','Vánoční a zimní','Anglické koledy','Anglické pro děti'];
const dotaz=s=>s.my?s.n+' '+st.suf:(LIDE.includes(s.a)?'':s.a+' ')+s.n+' '+st.suf;
// ---------- zvuk ----------
const FX=[['Čistý',0],['Sbor',1],['Veverka',2],['Obr',3],['Robot',4],['Rádio',5]];
// ---------- obrázky ----------
const cis=t=>{let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h};
// Když má písnička vybrané video, ukáže se jeho náhled z YouTube, jinak kreslený obrázek skupiny.
function foto(s,velka){const i=el('img'),z=obraz(s.k[0],cis(s.id)),v=vidOf(s);i.alt='';i.loading='lazy';if(!v||navigator.onLine===false){i.src=z;return i}const u=k=>`https://i.ytimg.com/vi/${v}/${k}.jpg`;let zk=velka?['maxresdefault','mqdefault']:['mqdefault'];const dal=()=>{const k=zk.shift();i.src=k?u(k):z};i.onerror=()=>{if(i.src!==z)dal()};i.onload=()=>{if(i.src!==z&&i.naturalWidth<=120)dal()};dal();return i}
const zv=load('zvuk',{on:1,prim:0,master:1,echo:.2,ms:280,rev:.3,size:.5,vid:80,m:[{vol:1,bass:0,treble:2,comp:.5,gate:.2,fx:0,mute:0},{vol:1,bass:0,treble:2,comp:.5,gate:.2,fx:0,mute:0}]});
const MP=['vol','bass','treble','comp','gate','fx','mute'],GP=['master','echo','ms','rev','size','prim'];
function posli(){zv.m.forEach((m,i)=>MP.forEach((p,k)=>N.mic(i,k,+m[p])));GP.forEach((p,k)=>N.glob(k,+zv[p]))}
const setM=(i,p,v)=>{zv.m[i][p]=v;N.mic(i,MP.indexOf(p),+v);save('zvuk',zv)},setG=(p,v)=>{zv[p]=v;if(p==='vid')N.go('vol',v);else N.glob(GP.indexOf(p),+v);save('zvuk',zv)};
let dev=[],usb=null,stat={on:0,m:[[0,0],[0,0]]},chyba='',wantT;
function karta(){try{dev=JSON.parse(N.devices())}catch(e){dev=[]}usb=dev.find(d=>d.in&&d.kind==='usb')||null}
// Bez karty se mikrofon telefonu nepouští: z reproduktoru by se rozpískal.
function zvukJed(){clearTimeout(wantT);karta();chyba='';if(!usb||!zv.on){N.stop();return kresliZvuk()}if(!N.hasMic())return kresliZvuk();posli();const o=dev.find(d=>!d.in&&d.kind==='usb');N.start(usb.id,o?o.id:0,usb.ch>1)}
function stavZvuku(){if(!usb)return['Zvuková karta není připojená','Připoj Behringer do USB-C telefonu. Sluchátka nebo bedny patří do karty.'];if(!N.hasMic())return[usb.name+' je připojená','Povol appce mikrofon, bez toho tě neuslyší.'];if(!zv.on)return['Mikrofony jsou vypnuté','Video hraje normálně dál.'];if(chyba)return['Mikrofony se nespustily',chyba];if(!stat.on)return['Spouštím mikrofony…',''];return[usb.name+' běží',(stat.lat>0?`Zpoždění hlasu zhruba ${Math.round(stat.lat)} ms. `:'')+(stat.ch>1?'Dva mikrofony.':'Jeden mikrofon.')]}
let drawZ=()=>{};const kresliZvuk=()=>drawZ();
function sld(l,v,a,b,f,set){const r=el('label','sl'),i=el('input'),o=el('output');i.type='range';i.min=a;i.max=b;i.step=b-a>300?10:b-a>20?1:.01;i.value=v;const p=()=>{i.style.setProperty('--v',(i.value-a)/(b-a)*100+'%');o.textContent=f(+i.value)};i.oninput=()=>{p();set(+i.value)};p();r.append(l,i,o);return r}
const pc=v=>Math.round(v*100)+' %',dbs=v=>(v>0?'+':'')+Math.round(v)+' dB';
const chips=(l,on,f,c='chips')=>{const r=el('div',c);for(const [n,v] of l){const b=bt(n,()=>f(v),v===on?'on':'');b.setAttribute('aria-pressed',v===on);r.append(b)}return r};
function mikrofon(i,plne){const m=zv.m[i],B=el('div','box m'+(i+1)),h=el('div','mh',el('b','','Mikrofon '+(i+1))),t=el('div','mt',el('i'));t.dataset.m=i;const mu=bt(m.mute?'Zapnout':'Ztlumit',()=>{setM(i,'mute',m.mute?0:1);mu.textContent=m.mute?'Zapnout':'Ztlumit'});h.append(mu);B.append(h,t,sld('Hlasitost',m.vol,0,3,pc,v=>setM(i,'vol',v)));
 const C=el('div'),dr=()=>C.replaceChildren(chips(FX,m.fx,v=>{setM(i,'fx',v);dr()},'chips wr'));dr();B.append(C);
 if(plne)B.append(sld('Hloubky',m.bass,-12,12,dbs,v=>setM(i,'bass',v)),sld('Výšky',m.treble,-12,12,dbs,v=>setM(i,'treble',v)),sld('Vyrovnání',m.comp,0,1,pc,v=>setM(i,'comp',v)),sld('Potlačit šum',m.gate,0,1,pc,v=>setM(i,'gate',v)));return B}
const spolecne=plne=>{const b=el('div','box');b.append(sld('Dozvuk',zv.rev,0,1,pc,v=>setG('rev',v)),sld('Ozvěna',zv.echo,0,.8,v=>pc(v/.8),v=>setG('echo',v)));if(plne)b.append(sld('Velikost sálu',zv.size,0,1,pc,v=>setG('size',v)),sld('Rozestup',zv.ms,80,700,v=>Math.round(v)+' ms',v=>setG('ms',v)),sld('Zpěv celkem',zv.master,0,2,pc,v=>setG('master',v)));return b};
// ---------- stránky ----------
let pg='dom',hled='',scr=null;
function stranka(p){pg=p;const P=$('#pg');P.onscroll=null;$('#nav').replaceChildren(...[['dom','Domů','domu'],['pis','Písničky','nota'],['fro','Fronta'+(st.q.length?` (${st.q.length})`:''),'fronta'],['mik','Mikrofony','mik']].map(([k,n,i])=>{const b=ibt(i,el('span','',n),()=>{if(pg!==k)P.scrollTop=0;stranka(k)},k===p?'on':'');if(k===p)b.setAttribute('aria-current','page');return b}));drawZ=()=>{};({dom:domu,pis:pisnicky,fro:fronta,mik:mikrofony})[p](P)}
// ---------- úvod ----------
const doSkupiny=k=>{st.kat=k;hled='';ulozit();$('#pg').scrollTop=0;stranka('pis')};
// Tipy se mění jednou za den, ať se úvod nepřeskládá při každém otevření.
const tipy=(k,n)=>{const l=S.filter(s=>s.k.includes(k)),d=new Date().toDateString();return l.map(s=>[cis(d+s.id),s]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1])};
function karticka(s,pod){const b=bt('',()=>zpivej(s),'kt');b.append(foto(s),el('b','',s.n),el('small','',pod||s.a));return b}
const rada=(t,l,akce,f)=>{const d=document.createDocumentFragment(),h=el('div','rh',el('h2','',t));if(f)h.append(bt(akce,f,''));d.append(h,el('div','rada',...l.map(s=>karticka(s))));return d};
function domu(P){const q=st.q.map(x=>[song(x.id),x]).find(x=>x[0]),l=st.last.map(song).filter(Boolean),m=new Date().getMonth(),zima=m===11||(m===0&&new Date().getDate()<7),s=q?q[0]:l[0]||null,H=el('div','hero'),T=el('div','t'),hd=el('header','',el('span','','PvS Karaoke')),k=bt('',()=>stranka('mik'),'kar');
 drawZ=()=>{const o=!!(usb&&zv.on&&stat.on&&!chyba);k.textContent=o?'Mikrofony běží':usb?'Zkontroluj mikrofony':'Bez zvukové karty';k.classList.toggle('on',o)};drawZ();hd.append(k);
 const im=el('img');im.alt='';im.src=PODIUM;const fo=s&&vidOf(s);if(fo)H.classList.add('fo');H.append(fo?foto(s,1):im,hd,T);const B=el('div','bb');
 if(q){T.append(el('h1','',s.n),el('p','',(q[1].kdo?'Na řadě je '+q[1].kdo+', ':'Na řadě, ')+s.a));B.append(ibt('hraj','Zpívat',dalsi,'btn zl'),bt('Fronta',()=>stranka('fro')))}
 else if(s){T.append(el('h1','',s.n),el('p','','Naposledy zpívané, '+s.a));B.append(ibt('hraj','Zpívat znovu',()=>zpivej(s),'btn zl'),bt('Náhodně',nahoda))}
 else{T.append(el('h1','','Co si dneska zazpíváme?'),el('p','',`${Math.floor(S.length/100)*100}+ písniček, hudba a text z YouTube`));B.append(ibt('hraj','Vybrat písničku',()=>stranka('pis'),'btn zl'),bt('Náhodně',nahoda))}T.append(B);
 const K=[...KAT];if(zima)K.unshift(...K.splice(K.findIndex(x=>x[0]==='van'),1));const G=el('div','sk',...K.map(([c,n])=>{const b=bt('',()=>doSkupiny(c),''),i=el('img');i.alt='';i.src=obraz(c);b.append(i,el('span','',n));return b}));
 const fav=st.fav.map(song).filter(Boolean);P.replaceChildren(H);if(l.length>1)P.append(rada('Naposledy zpívané',l.slice(q?0:1,16),'Vše',()=>doSkupiny('last')));if(fav.length)P.append(rada('Oblíbené',fav.slice(0,15),'Vše',()=>doSkupiny('fav')));if(st.my.length)P.append(rada('Moje videa',st.my.slice(0,15).map(myS),'Vše',()=>doSkupiny('my')));
 P.append(el('div','rh',el('h2','','Skupiny')),G);for(const [c,t] of[...(zima?[['van','Na Vánoce']]:[]),['det','Pro děti'],['cz','České hity'],['s80','Osmdesátky']])P.append(rada(t,tipy(c,12),'Vše',()=>doSkupiny(c)))}
const nahoda=()=>zpivej(S[Math.random()*S.length|0]);
const doFronty=s=>{const k=st.kdo.length?st.kdo[(st.q.length?st.kdo.indexOf(st.q[st.q.length-1].kdo)+1:0)%st.kdo.length]:'';st.q.push({id:s.id,kdo:k});ulozit();toast(`${s.n} je ve frontě${k?', zpívá '+k:''}.`)};
function radek(s){const r=el('div','row'),m=bt('',()=>zpivej(s),'m');m.append(foto(s),el('span','',el('b','',s.n),el('small','',s.a)));const f=ib('srdce','Oblíbená',()=>{const i=st.fav.indexOf(s.id);if(i<0)st.fav.unshift(s.id);else st.fav.splice(i,1);ulozit();f.classList.toggle('on',i<0);f.setAttribute('aria-pressed',i<0)},'i'+(st.fav.includes(s.id)?' on':''));f.setAttribute('aria-pressed',st.fav.includes(s.id));r.append(m,f,ib('plus','Přidat do fronty',()=>{doFronty(s);if(pg==='pis')navCnt()}));return r}
const navCnt=()=>{$('#nav').children[2].lastChild.textContent='Fronta'+(st.q.length?` (${st.q.length})`:'')};
function vyber(){const w=norm(hled).split(' ').filter(Boolean);if(w.length){const all=[...st.my.map(myS),...S];const r=all.filter(s=>w.every(x=>s.s.includes(x))),q=w.join(' ');return r.sort((a,b)=>b.s.startsWith(q)-a.s.startsWith(q))}
 const k=st.kat;if(k==='fav')return st.fav.map(song).filter(Boolean);if(k==='last')return st.last.map(song).filter(Boolean);if(k==='my')return st.my.map(myS);return S.filter(s=>s.k.includes(k))}
function pisnicky(P){const T=el('div','top'),r=el('div','sr'),i=el('input'),L=el('div');i.type='search';i.placeholder='Písnička nebo interpret';i.setAttribute('aria-label','Hledat písničku');i.value=hled;i.enterKeyHint='search';
 const kat=chips([['Oblíbené','fav'],['Naposledy','last'],['Moje','my'],...KAT.map(([k,n])=>[n,k])],st.kat,v=>{const x=kat.scrollLeft;st.kat=v;ulozit();P.scrollTop=0;pisnicky(P);$('.chips',P).scrollLeft=x});
 let list=[],n=0;const dal=()=>{const c=list.slice(n,n+60);n+=c.length;L.append(...c.map(radek))};
 const fill=()=>{list=vyber();n=0;L.replaceChildren();kat.hidden=!!hled.trim();const c=list.length;L.append(el('p','cnt',c?(c===1?'1 písnička':c<5?c+' písničky':c+' písniček'):hled.trim()?`„${hled.trim()}“ v seznamu není, na YouTube ale být může.`:{fav:'Srdíčkem u písničky si ji uložíš sem.',last:'Tady uvidíš, co jste zpívali.',my:'Najdi písničku na YouTube nahoře, nebo v aplikaci YouTube dej Sdílet a vyber PvS Karaoke.'}[st.kat]||''));dal();if(hled.trim())L.prepend(bt(`Hledat „${hled.trim()}“ na YouTube`,()=>najdi(null,hled.trim()),'btn w'))};
 i.oninput=()=>{hled=i.value;P.scrollTop=0;fill()};i.onkeydown=e=>{if(e.key==='Enter'){i.blur()}};
 P.onscroll=()=>{if(pg==='pis'&&n<list.length&&P.scrollTop+P.clientHeight>P.scrollHeight-900)dal()};
 r.append(i,bt('Náhodně',()=>{if(!list.length)return;zpivej(list[Math.random()*list.length|0])}));T.append(r,kat);P.replaceChildren(T,L);fill()}
function fronta(P){P.onscroll=null;const H=el('div','top',el('h1','','Fronta')),L=el('div');
 st.q.forEach((q,i)=>{const s=song(q.id);if(!s)return;const r=el('div','row'),m=bt('',()=>{st.q.splice(i,1);ulozit();zpivej(s,q.kdo)},'m');m.append(foto(s),el('span','',el('b','',s.n),el('small','',s.a)));r.append(m);if(st.kdo.length){const k=bt(q.kdo||'Kdo?',()=>{q.kdo=st.kdo[(st.kdo.indexOf(q.kdo)+1)%st.kdo.length];ulozit();fronta(P)},'q');k.setAttribute('aria-label','Změnit zpěváka, teď '+(q.kdo||'nikdo'));r.append(k)}if(i)r.append(ib('nahoru','Posunout nahoru',()=>{st.q.splice(i-1,0,...st.q.splice(i,1));ulozit();fronta(P)}));r.append(ib('kos','Odebrat',()=>{st.q.splice(i,1);ulozit();stranka('fro')}));L.append(r)});
 if(st.q.length)L.append(ibt('hraj','Začít zpívat',dalsi,'btn zl w'));else L.append(el('p','','Fronta je prázdná. Písničky do ní přidáš tlačítkem plus v seznamu.'));
 const j=el('div','sr'),i=el('input');i.type='text';i.placeholder='Jméno';i.maxLength=20;i.setAttribute('aria-label','Jméno zpěváka');const add=()=>{const v=i.value.trim();if(!v||st.kdo.includes(v))return;st.kdo.push(v);ulozit();fronta(P)};i.onkeydown=e=>{if(e.key==='Enter')add()};j.append(i,bt('Přidat',add));
 L.append(el('h2','sek','Kdo dnes zpívá'),el('p','','Písničky ve frontě se mezi vás rozdělí popořadě. Zpěváka změníš klepnutím na jméno u písničky.'),j);if(st.kdo.length){L.append(chips(st.kdo.map(k=>[k+' ×',k]),null,k=>{st.kdo=st.kdo.filter(x=>x!==k);st.q.forEach(q=>{if(q.kdo===k)q.kdo=''});ulozit();fronta(P)},'chips wr'))}P.replaceChildren(H,L)}
function mikrofony(P){P.onscroll=null;const Z=el('div','box');
 drawZ=()=>{const [a,b]=stavZvuku();Z.replaceChildren(el('h2','',a));if(b)Z.append(el('p','',b));if(usb&&!N.hasMic())Z.append(bt('Povolit mikrofon',()=>N.askMic(),'btn zl w'));else if(usb)Z.append(bt(zv.on?'Vypnout mikrofony':'Zapnout mikrofony',()=>{zv.on=zv.on?0:1;save('zvuk',zv);zvukJed()},'btn w'));if(usb&&chyba)Z.append(bt('Zkusit znovu',zvukJed,'btn zl w'))};drawZ();
 const O=el('div','box'),od=()=>{O.replaceChildren(el('h2','','Kudy se slyšíš'),(c=>{c.className='sg';return c})(chips([['Přes appku',0],['Přímo z karty',1]],zv.prim,v=>{setG('prim',v);od()})),el('p','',zv.prim?'Na kartě zapni Direct Monitor. Hlas slyšíš bez zpoždění a appka k němu přidává jen dozvuk a ozvěnu. Efekty hlasu tu nejsou.':'Na kartě vypni Direct Monitor, jinak se uslyšíš dvakrát. Fungují všechny efekty.'))};od();
 P.replaceChildren(el('div','top',el('h1','','Mikrofony')),Z,mikrofon(0,1),mikrofon(1,1),spolecne(1),O,el('h2','sek','Hudba z videa'),el('div','box',sld('Hlasitost',zv.vid,0,100,v=>Math.round(v)+' %',v=>setG('vid',v))));}
// ---------- zpívání ----------
let hra=null;const obdelnik=()=>{const r=$('#scr .vid').getBoundingClientRect();return[r.left,r.top,r.width,r.height,innerWidth]};
function otevri(c,...k){const s=$('#scr');s.className=c;s.hidden=false;s.replaceChildren(...k)}
function zavri(){N.close();clearTimeout(hra&&hra.w);hra=null;scr=null;$('#scr').hidden=true;$('#scr').replaceChildren();stranka(pg)}
const hlava=(a,b,...x)=>{const d=el('div','',el('b','',a),el('small','',b));return el('div','hd',ib('zpet','Zpět',zpet),d,...x)};
const SUF=[['Karaoke','karaoke'],['Bez zpěvu','instrumental karaoke'],['S textem i zpěvem','text lyrics'],['Nižší tónina','karaoke nižší tónina'],['Vyšší tónina','karaoke vyšší tónina']];
// výběr videa přímo na YouTube; vybrané si appka u písničky zapamatuje
function najdi(s,text,kdo){const h=s?dotaz(s):text+' '+st.suf;scr='find';hra={s,text,kdo};otevri('',hlava(s?s.n:text,'Vyber na YouTube video, appka si ho zapamatuje'),chips(SUF,st.suf,v=>{st.suf=v;ulozit();najdi(s,text,kdo)}),el('div','vid vel',el('p','','Otevírám YouTube…')));const c=$('#scr .chips');c.style.margin='8px 0';if(navigator.onLine===false)return pryc('Telefon není připojený k internetu.',()=>najdi(s,text,kdo));N.find(h,...obdelnik())}
function pryc(t,znovu){N.close();const v=$('#scr .vid');if(!v)return;v.replaceChildren(el('p','',t));if(znovu)v.append(bt('Zkusit znovu',znovu,'btn zl'))}
function vybrano(id){if(scr!=='find'||!hra)return;let {s,text,kdo}=hra;if(!s){if(!st.my.some(m=>m.id===id))st.my.unshift({id,n:text});s=song('my:'+id)}else if(s.my){s.my.id=id}else st.vid[s.id]=id;ulozit();zpivej(s,kdo)}
function zpivej(s,kdo=''){const id=vidOf(s);if(!id)return najdi(s,'',kdo);
 st.last=[s.id,...st.last.filter(x=>x!==s.id)].slice(0,100);ulozit();clearTimeout(hra&&hra.w);scr='hra';hra={s,kdo,id,s1:-1,b:[novyBod(),novyBod()],t:0,d:0};
 const p=bt('',()=>N.go(hra.s1===1||hra.s1===3?'pause':'play',0),'');p.id='pp';p.append(ic('pauza'));p.setAttribute('aria-label','Pauza');const B=el('div','bd'),dl=st.q.length,c=el('div','ct',ibt('znovu','Od začátku',()=>{hra.b=[novyBod(),novyBod()];N.go('seek',0);N.go('play',0)},''),p,ibt(dl?'dal':'konec',dl?'Další':'Konec',()=>konec(1),''));
 const cs=el('div','cas',el('span','','0:00'),el('input'),el('span','','0:00')),tk=cs.children[1];tk.type='range';tk.min=0;tk.max=1000;tk.value=0;tk.style.setProperty('--v','0%');tk.setAttribute('aria-label','Místo v písničce');tk.oninput=()=>{hra.tah=1;tk.style.setProperty('--v',tk.value/10+'%')};tk.onchange=()=>{hra.tah=0;if(hra.d)N.go('seek',tk.value/1000*hra.d)};B.append(cs);
 B.append(c);if(!usb)B.append(el('p','',stavZvuku()[1]));else{B.append(mikrofon(0),mikrofon(1),spolecne())}B.append(sld('Hudba z videa',zv.vid,0,100,v=>Math.round(v)+' %',v=>setG('vid',v)),bt('Vybrat jiné video',()=>najdi(s,'',kdo),'btn w'));if(s.my)B.append(bt('Odebrat z mých',()=>{st.my=st.my.filter(m=>m!==s.my);st.q=st.q.filter(q=>q.id!==s.id);ulozit();zavri()},'btn w'));
 otevri('hr',hlava(s.n,(kdo?'Zpívá '+kdo+', ':'')+s.a),el('div','vid',el('p','','Načítám video…')),B);pust()}
function pust(){const h=hra;if(navigator.onLine===false)return pryc('Telefon není připojený k internetu.',pust);N.player(h.id,...obdelnik());N.go('vol',zv.vid);clearTimeout(h.w);h.w=setTimeout(()=>{if(hra===h&&!h.ok)pryc('Video se nenačetlo.',pust)},15000)}
// video, které se nesmí vkládat, se pustí na stránce YouTube. Ta appce nehlásí konec, proto se končí ručně.
function nahradne(){hra.web=1;clearTimeout(hra.w);$('#scr .vid').classList.add('web');N.watch(hra.id,...obdelnik());$('#pp').hidden=true;$('.ct').firstChild.hidden=true;$('.cas').hidden=true;const hu=[...document.querySelectorAll('#scr .sl')].pop();if(hu)hu.hidden=true;toast('Tohle video hraje jen na stránce YouTube, ovládej ho přímo v obraze.')}
function onYt(j){let o;try{o=JSON.parse(j)}catch(e){return}if(!hra||scr!=='hra'||hra.web||!o||typeof o!=='object')return;const n=x=>typeof x==='number'&&isFinite(x)?x:0;
 if(o.e){const e=String(o.e);console.log('yt chyba '+e+' '+hra.id);if(e==='101'||e==='150'||e==='153')return nahradne();if(e==='net'&&hra.ok)return;clearTimeout(hra.w);if(e==='100'||e==='2'){delete st.vid[hra.s.id];ulozit();const {s,kdo}=hra;pryc('Tohle video už na YouTube není.');if(!s.my)$('#scr .vid').append(bt('Vybrat jiné',()=>najdi(s,'',kdo),'btn zl'));return}return pryc(e==='net'?'Nedostanu se na YouTube. Zkontroluj internet.':'Video se nepodařilo přehrát.',pust)}
 if(o.ok){hra.ok=1;clearTimeout(hra.w);const m=hra.s.my;if(m&&!m.n&&typeof o.n==='string'&&o.n){m.n=o.n.slice(0,90);ulozit();$('#scr .hd b').textContent=m.n}}
 if('t'in o){hra.t=n(o.t);hra.d=n(o.d);const s=n(o.s);if(s!==hra.s1){hra.s1=s;const h=s===1||s===3,p=$('#pp');p.replaceChildren(ic(h?'pauza':'hraj'));p.setAttribute('aria-label',h?'Pauza':'Přehrát')}const c=$('.cas');if(c&&!hra.tah&&hra.d){c.children[0].textContent=mmss(hra.t);c.children[2].textContent=mmss(hra.d);c.children[1].value=hra.t/hra.d*1000;c.children[1].style.setProperty('--v',hra.t/hra.d*100+'%')}}if(o.end)konec()}
const mmss=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
// ---------- body ----------
// Melodii písničky appka nezná. Hodnotí, jak čistě tóny sedí na půltóny a kolik se zpívalo.
const novyBod=()=>({n:0,c:0,p:0,l:0});
function bod(b,hz,pk){if(hz>70&&pk>.01){const x=69+12*Math.log2(hz/440),d=Math.abs(x-Math.round(x));if(b.l&&Math.abs(x-b.l)<.6){b.n++;b.c+=1-2*d}b.l=x}else b.l=0;b.p++}
const body=b=>b.n<30?0:Math.round(100*(.7*Math.min(1,Math.max(0,(b.c/b.n-.42)/.32))+.3*Math.min(1,b.n/b.p/.25)));
const rec=p=>p>=90?'Hvězda večera':p>=75?'Paráda':p>=55?'Pěkně zazpíváno':p>=30?'Dobrý základ':'Hlavně že byla zábava';
function konec(preskoc){const h=hra;clearTimeout(h.w);N.close();const v=h.b.map(body);if(preskoc&&!st.q.length&&!v.some(Boolean))return zavri();if(preskoc&&!v.some(Boolean))return dalsi();
 scr='body';const Z=el('div','sc'),H=el('div','hero'),im=el('img'),C=el('div','in');im.alt='';im.src=PODIUM;H.append(im);Z.append(H,C);const dal=st.q.map(q=>[song(q.id),q.kdo]).find(x=>x[0]);C.append(el('div','wp',h.s.n));if(h.kdo)C.append(el('p','','Zpívá '+h.kdo));v.forEach((x,i)=>{if(x){const p=el('div','pt m'+(i+1),el('b','','0'),el('span','',(v[1]?'Mikrofon '+(i+1)+': ':'')+rec(x)));C.append(p);const t0=performance.now(),k=t=>{const q=Math.min(1,(t-t0)/1500);p.firstChild.textContent=Math.round(x*q);if(q<1)requestAnimationFrame(k)};requestAnimationFrame(k)}});
 if(v.some(Boolean))C.append(el('p','','Body jsou jen pro zábavu: počítá se čistota tónů a kolik jsi zpíval.'));if(dal){C.append(el('h2','sek','Na řadě'+(dal[1]?' je '+dal[1]:'')),el('p','',dal[0].n+', '+dal[0].a),ibt('hraj','Zpívat',dalsi,'btn zl w'))}C.append(bt('Zazpívat znovu',()=>zpivej(h.s,h.kdo),'btn w'),bt('Domů',()=>{pg='dom';$('#pg').scrollTop=0;zavri()},'btn w'));otevri('',Z)}
function dalsi(){while(st.q.length){const q=st.q.shift(),s=song(q.id);ulozit();if(s)return zpivej(s,q.kdo)}zavri()}
function zpet(){if(scr==='find'&&hra&&hra.s&&vidOf(hra.s))return zpivej(hra.s,hra.kdo);if(scr)return zavri();if(pg==='pis'&&hled){hled='';return stranka('pis')}if(pg!=='dom'){$('#pg').scrollTop=0;return stranka('dom')}N.leave()}
// ---------- zprávy z telefonu ----------
const idZ=t=>{const m=String(t).match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})(?![\w-])/);return m?m[1]:''};
function sdileno(t){const id=idZ(t);if(!id)return toast('Ve sdíleném textu není odkaz na video z YouTube.');if(!st.my.some(m=>m.id===id))st.my.unshift({id,n:''});st.kat='my';ulozit();stranka('dom');zpivej(song('my:'+id))}
function onN(k,d){if(k==='yt')onYt(d);else if(k==='pick')vybrano(d);else if(k==='back')zpet();else if(k==='share')sdileno(d);else if(k==='net'){if(scr==='find'){const {s,text,kdo}=hra;pryc('YouTube se nenačetl. Zkontroluj internet.',()=>najdi(s,text,kdo))}else if(hra&&hra.web)pryc('Video se nenačetlo.',nahradne)}
 else if(k==='dev'||k==='resume'){const u=usb&&usb.id;karta();if(k==='resume'||(usb&&usb.id)!==u)zvukJed()}else if(k==='mic'){if(d==='1')zvukJed();else toast('Mikrofon není povolený. Povolíš ho v nastavení telefonu u téhle appky.');kresliZvuk()}else if(k==='started'){chyba=d;if(d)stat.on=0;kresliZvuk()}}
window.onN=onN;
let naz='';setInterval(()=>{if(!usb||!zv.on)return;let s;try{s=JSON.parse(N.status())}catch(e){return}if(!s||s.busy)return;stat=s;if(s.lost){stat.on=0;clearTimeout(wantT);wantT=setTimeout(zvukJed,700)}for(const e of document.querySelectorAll('.mt')){const p=s.m[e.dataset.m][0];e.firstChild.style.transform=`scaleX(${p>0?Math.min(1,Math.max(0,1+20*Math.log10(p)/50)):0})`}
 if(scr==='hra'&&hra&&s.on&&hra.s1===1)s.m.forEach(([p,hz],i)=>bod(hra.b[i],zv.m[i].mute?0:hz,p));const z=stavZvuku().join();if(z!==naz){naz=z;kresliZvuk()}},100);
let mT;addEventListener('resize',()=>{if(scr==='hra'||scr==='find'){clearTimeout(mT);mT=setTimeout(()=>{if($('#scr .vid'))N.move(...obdelnik())},60);N.move(...obdelnik())}});
stranka('dom');karta();if(usb&&!N.hasMic())N.askMic();zvukJed();{const t=N.shared();if(t)sdileno(t)}
