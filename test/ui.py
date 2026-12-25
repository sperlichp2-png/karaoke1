# Projde celé ovládání v prohlížeči s maketou telefonu. python3 test/ui.py [složka na snímky]
import json,sys,pathlib
from playwright.sync_api import sync_playwright
O=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/ui');O.mkdir(exist_ok=True);U=pathlib.Path('app/src/main/assets/index.html').resolve().as_uri()
MOCK="""window.C=[];window.USB=%s;window.HZ=220;window.N=new Proxy({devices:()=>JSON.stringify(USB?[{id:5,in:true,kind:'usb',ch:2,name:'UMC202HD 192k'},{id:6,in:false,kind:'usb',ch:2,name:'UMC202HD 192k'}]:[]),hasMic:()=>true,shared:()=>'',status:()=>JSON.stringify({on:1,lost:0,ch:2,lat:23.4,drops:0,out:.3,m:[[.2,HZ],[0,0]]})},{get:(t,k)=>(...a)=>{if(!['status','devices','hasMic','mic','glob'].includes(k))C.push([k,...a]);if(k==='start')setTimeout(()=>onN('started',''),5);return t[k]?t[k](...a):undefined}})"""
bad=0
def ok(v,n):
    global bad;print('ok ' if v else 'CHYBA',n);bad+=not v
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    def page(w=412,h=915,usb='true'):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5);g=c.new_page();g.route('https://i.ytimg.com/**',lambda r:r.fulfill(status=200,content_type='image/svg+xml',body='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="#46607a"/><circle cx="160" cy="90" r="50" fill="#ddd"/></svg>'));g.err=[];g.on('pageerror',lambda e:g.err.append(str(e)));g.on('console',lambda m:g.err.append(m.text) if m.type=='error' else None);g.add_init_script(MOCK%usb);g.goto(U);g.wait_for_timeout(300);return g
    g=page();calls=lambda:g.evaluate('C');last=lambda k:[x for x in calls() if x[0]==k][-1];say=lambda k,d='':g.evaluate('([k,d])=>onN(k,d)',[k,d])
    fit=lambda n:ok(g.evaluate("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main,.bd,.sc')].every(e=>e.scrollWidth<=e.clientWidth)"),'nic nepřetéká: '+n)
    ok(last('start')==['start',5,6,True],'karta se spustí se dvěma mikrofony');g.screenshot(path=O/'0-domu.png');fit('domů');g.locator('main').evaluate('e=>e.scrollTop=430');g.wait_for_timeout(100);g.screenshot(path=O/'0b-domu.png');g.click('nav >> text=Písničky');g.wait_for_timeout(150);g.screenshot(path=O/'1-pisnicky.png');fit('písničky')
    g.fill('input[type=search]','jozin z bazin');g.wait_for_timeout(100);ok('Jožin z bažin' in g.inner_text('.row'),'hledání bez háčků');g.screenshot(path=O/'2-hledani.png')
    g.click('.row .m');ok(last('find')[1]=='Ivan Mládek a Banjo Band Jožin z bažin karaoke','dotaz na YouTube');g.wait_for_timeout(100);g.screenshot(path=O/'3-vyber.png');fit('výběr videa')
    r=last('find')[2:];ok(r[2]>380 and r[3]>500,'okno hledání je velké')
    say('pick','abcdefghijk');ok(last('player')[1]=='abcdefghijk','vybrané video se pustí');say('yt',json.dumps({'ok':1,'n':'x'}));say('yt',json.dumps({'t':1,'d':100,'s':1}));g.wait_for_timeout(5000);g.screenshot(path=O/'4-zpivam.png');fit('zpívání');ok(g.get_attribute('#pp','aria-label')=='Pauza','tlačítko pauza');ok(g.inner_text('.cas')[:4]=='0:01','čas písničky')
    g.click('#pp');ok(last('go')[1]=='pause','pauza')
    say('yt',json.dumps({'end':1}));g.wait_for_timeout(2900);g.screenshot(path=O/'5-body.png');n=int(g.inner_text('.pt b'));ok(n>=90,f'čistý zpěv {n} bodů');ok(g.locator('.pt').count()==1,'druhý mikrofon mlčel, nehodnotí se')
    g.click('text=Zazpívat znovu');ok(last('player')[1]=='abcdefghijk','video si pamatuje');g.evaluate('HZ=0')
    say('yt',json.dumps({'e':150}));ok(last('watch')[1]=='abcdefghijk','nevložitelné video jde na stránku YouTube');say('back');ok(g.locator('#scr').is_hidden(),'zpět zavře přehrávač')
    say('back');ok(g.input_value('input[type=search]')=='','zpět smaže hledání');g.click('.chips >> text=Pro děti');g.locator('.row').nth(2).locator('[aria-label="Přidat do fronty"]').click()
    g.click('nav >> text=Fronta')
    for n in('Pavel','Zuzka'): g.fill('input[type=text]',n);g.click('text=Přidat')
    g.click('nav >> text=Písničky')
    for i in range(3): g.locator('.row').nth(i+4).locator('[aria-label="Přidat do fronty"]').click()
    g.click('nav >> text=Fronta');g.wait_for_timeout(3700);g.screenshot(path=O/'6-fronta.png');fit('fronta');ok([x for x in g.locator('.row .q').all_inner_texts()]==['Kdo?','Pavel','Zuzka','Pavel'],'zpěváci se střídají')
    g.click('text=Začít zpívat');ok(last('find')!=None and g.evaluate('st.q.length')==3,'fronta začne');say('pick','bbbbbbbbbbb');g.click('.ct >> text=Další');ok(g.evaluate('st.q.length')==2,'další z fronty');say('back')
    g.click('nav >> text=Mikrofony');g.wait_for_timeout(300);g.screenshot(path=O/'7-mikrofony.png');fit('mikrofony');g.locator('main').evaluate('e=>e.scrollTop=1e5');g.screenshot(path=O/'8-mikrofony.png');g.click('text=Přímo z karty');ok(g.evaluate('zv.prim')==1,'přímý odposlech')
    say('share','https://youtu.be/ccccccccccc?si=x');ok(last('player')[1]=='ccccccccccc','sdílení z YouTube');say('yt',json.dumps({'ok':1,'n':'Moje <b>video</b>'}));ok(g.inner_text('#scr .hd b')=='Moje <b>video</b>','název z YouTube je jen text')
    say('yt',json.dumps({'e':100}));ok('už na YouTube není' in g.inner_text('.vid'),'smazané video');say('back')
    g.reload();g.wait_for_timeout(300);ok(g.evaluate('st.my.length')==1 and g.evaluate("st.vid['Ivan Mládek a Banjo Band|Jožin z bažin']")=='abcdefghijk','po restartu vše zůstává');ok(not g.err,'bez chyb '+str(g.err))
    g.evaluate('st.q=[];stranka("dom")');g.wait_for_timeout(300);g.screenshot(path=O/'0c-domu-po.png')
    g=page(usb='false');ok(not [x for x in calls() if x[0]=='start'],'bez karty se mikrofon nepouští');g.click('nav >> text=Mikrofony');ok('není připojená' in g.inner_text('main'),'hláška o kartě');ok(not g.err,'bez chyb')
    g=page(915,412);g.evaluate("zpivej(song('Wohnout|Svaz českých bohémů'))");say('yt',json.dumps({'ok':1,'n':'x'}));g.wait_for_timeout(200);r=last('player')[2:];ok(r[2]>560 and r[3]>400,f'na šířku je video velké {r}');g.screenshot(path=O/'9-nasirku.png');fit('na šířku')
    g=page(360,640);g.evaluate("zpivej(song('Wohnout|Svaz českých bohémů'))");fit('malý telefon');say('back');g.click('nav >> text=Mikrofony');fit('malý telefon, mikrofony');ok(not g.err,'bez chyb '+str(g.err))
print('chyb',bad);sys.exit(bad>0)
