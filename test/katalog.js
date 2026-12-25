// Kontrola katalogu: tvar řádků, opakování, známé kategorie. node test/katalog.js
const {KAT,DATA,VIDEA}=require('../app/src/main/assets/katalog.js');let n=0,bad=0;const all=new Map(),arts=new Set();
for(const [k,name] of KAT){if(!DATA[k]){console.log('chybí',k);bad++;continue}let c=0;for(const l of DATA[k].split('\n')){const p=l.split('|');if(p.length!==2||!p[0]||!p[1]){console.log('řádek',l);bad++;continue}arts.add(p[0]);const s=p[1].split(';');for(const t of s){if(!t||t!==t.trim()){console.log('název',l.slice(0,50),JSON.stringify(t));bad++}const q=p[0]+'|'+t;if(all.has(q)&&all.get(q)===k){console.log('dvakrát',k,q);bad++}all.set(q,k);n++;c++}}console.log(name.padEnd(28),c)}
for(const k in VIDEA){if(!all.has(k)){console.log('video bez písničky',k);bad++}if(!/^[\w-]{11}$/.test(VIDEA[k])){console.log('id',k);bad++}}
console.log('celkem různých',all.size,'interpretů',arts.size,'chyb',bad);process.exit(bad?1:0);
