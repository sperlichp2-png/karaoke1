'use strict';
// Katalog písniček. Řádek: Interpret|Písnička;Písnička;… Kategorie se jmenují v KAT.
const KAT=[['cz','České hity'],['czr','Český rock a pop dneška'],['sk','Slovensky'],['tab','Táborák a folk'],['lid','Lidovky'],['det','Pro děti'],['poh','Z pohádek a filmů'],['van','Vánoce'],['s60','Svět 50.–70. léta'],['s80','Svět 80. léta'],['s90','Svět 90. léta'],['s00','Svět 2000–2010'],['s10','Svět novější'],['rock','Rock a metal'],['due','Duety']];
const DATA={
cz:`Karel Gott|Včelka Mája;Lady Carneval;Když muž se ženou snídá;Trezor;Být stále mlád;Kávu si osladím;Pábitelé;Oči sněhem zaváté;Bílé Vánoce;Jdi za štěstím;Stokrát chválím čas;C'est la vie;Zvonky štěstí;Paganini;Ta pravá;Od Tater k Dunaji;Konec ptačích árií;Beatles;Měl jsem rád a mám;Cesta rájem;Kam tenkrát šel můj bratr Jan;Mám rozprávkový dom;Když milenky pláčou;Korunou si hážu;Pošli to dál;Pojď se mnou, lásko má;Tak plač;Posel dobrých zpráv
Helena Vondráčková|Přejdi Jordán;Lásko má, já stůňu;Sladké mámení;Dlouhá noc;Malovaný džbánku;Čas je proti nám;Vzdálený hlas;Růže kvetou dál;Nedoufej;A ty se ptáš, co já;Léto je léto;To se nikdo nedoví;Chytila jsem na pasece motýlka;Kam zmizel ten starý song
Hana Zagorová|Maluj zase obrázky;Můj čas;Biograf láska;Setkání;Benjamín;Kostky jsou vrženy;Skončili jsme, jasná zpráva;Mys dobrých nadějí;Nešlap, nelásko, na paty;Cesta ke štěstí;Rokle;Je naprosto nezbytné;Málokdo ví;Černý páv;Gvendolína;Bludička Julie;Tisíc nových jmen
Marie Rottrová|Lásko, voníš deštěm;Řeka lásky;Markétka;Ten vůz už jel;Lásko, vypráví se;To mám tak ráda;Kůň bílý;Lady Blues;Všem láskám
Michal David|Nonstop;Decibely lásky;Největší z nálezů a ztrát;Poupata;Céčka;Discopříběh;Pár přátel;Děti ráje;Třetí galaxie;Každý mi tě, lásko, závidí;Ruská Máša;Kroky Františka Janečka;Vítej mezi muže;Gól;Ona se brání;To zas bude den;Bláznivá noc;Já zůstanu svůj;Mám rád všechno, co máš ty
Václav Neckář|Stín katedrál;Půlnoční;Tu kytaru jsem koupil kvůli tobě;Mýdlový princ;Lékořice;Kdo vchází do tvých snů, má lásko;Podej mi ruku a projdem Václavák;Čaroděj Dobroděj;Suzanne;Dům č. 5;Dr. Dam di dam
Marta Kubišová|Modlitba pro Martu;Tak dej se k nám a projdem svět;Magdaléna;Lampa;Ring-o-ding;Tajga blues;Nepiš dál;Cesta;Loudá se půlměsíc;Oh, baby, baby
Waldemar Matuška|Slavíci z Madridu;Sbohem, lásko;Růže z Texasu;Eldorádo;Jó, třešně zrály;To všechno odnes čas;Tereza;Když máš v chalupě orchestrion;Nebeskej kovboj;Jsem svým pánem;Sbohem, galánečko;Strážce majáku;Mám malý stan;Vesnička má pod Šumavou;Láska nebeská
Michal Tučný|Všichni jsou už v Mexiku;Báječná ženská;Rovnou, tady rovnou;Poslední kovboj;Prodavač;Tam u nebeských bran;Snídaně v trávě;Boty toulavý;Pověste ho vejš;Blízko little big hornu;Feferonky;Medvědi nevědí
Olympic|Dej mi víc své lásky;Želva;Jasná zpráva;Slzy tvý mámy;Osmý den;Snad jsem to zavinil já;Bláznivej Kiki;Otázky;Dynamit;Okno mé lásky;Proč zrovna ty;Strejček Jonatán;Tobogan;Vlak, co nikde nestaví;Jak to bude dál;Nic nás nezastaví;Pohřeb své vlastní duše;Každý ráno;Když ti svítí zelená;Bon soir, mademoiselle Paris
Jiří Korn|Yvetta;Miss Moskva;Žal se odkládá;Zpívat jako déšť;Karel nese asi čaj;Hod mi laso;Já se vrátím;To pan Chopin
Jiří Schelinger|Holubí dům;Lupič Willy;Šípková Růženka;Což takhle dát si špenát;Švihák lázeňský;Jsem prý blázen jen;Leť, červánku, leť
Karel Zich|Paráda;Máš chuť majoránky;Není všechno paráda;Alenka v říši divů;Mosty;Zapomeň na lásku
Jitka Zelenková|Bez lásky lásku nepoznáš;Květinářka;Zítra tě potkám
Petra Janů|Motorest;Jedeme dál;Buď vůle tvá;Ať mi pan pilot odpustí;Moje malá premiéra;Už nejsem volná
Petr Kotvald a Stanislav Hložek|Holky z naší školky;Kvítek máku;Mumuland;Milujem se čím dál víc;Spáči;Trápím se
Petr Kotvald|Gejzír;Je v tahu;Už je to jízda
Dalibor Janda|Hurikán;Jeden plamen;Kde jsi;Všechno na Mars;Žít jako kaskadér;Povídej, hvězdo;Oheň, voda, vítr;Ty jsi láska;Kolej číslo pět;Padají hvězdy;Těžko říct;Jen se ptej
Iveta Bartošová|Léto;Knoflíky lásky;Tři oříšky;Hej, pane diskžokej;Víno;Java;Bílý kámen;Malinká;Červenám;Já tě přesto mám ráda
Věra Špinarová|Jednoho dne se vrátíš;Meteor lásky;Ty se mi vyhýbáš;Letní ukolébavka;Ohlížím se;Andromeda;Den jako obrázek
Lešek Semelka|Jména;Šaty;Podzimní brána;Křídlo
Marcela Holanová|Jen prachy;Ty a já a náš svět
Hana Hegerová|Čerešně;Levandulová;Rozvod;Potměšilý host;Lásko prokletá;Vana plná fialek;Žárlivost;Obraz Doriana Graye
Jiří Suchý a Jiří Šlitr|Pramínek vlasů;Klokočí;Malé kotě;Tak abyste to věděla;Marnivá sestřenice;Honky tonky blues;Babetta;Dítě školou povinné;Tereza;Krajina posedlá tmou;Ach ta láska nebeská;Co jsem měl dnes k obědu;Léta dozrávání;Jó, to jsem ještě žil;Purpura;Blues pro tebe;Včera neděle byla;Motýl;Život je pes;Zlá neděle;Oči sněhem zaváté
Petr Novák|Já budu chodit po špičkách;Klaunova zpověď;Náhrobní kámen;Povídej;Pokoj č. 26;Vyznání;Hej, páni konšelé
Martha a Tena|Dětské oči;Pár havraních copánků;Atlantis;Hrej dál;Řekni, kde ty kytky jsou;Loučení;Boky jako skříň;Jesse James
Judita Čeřovská|Je po dešti
Eva Pilarová|Rekviem;Montiho čardáš;Ach, ta láska nebeská;Jsem zamilovaná
Yvonne Přenosilová|Roň slzy;Boty proti lásce;Tak prázdná;Málem
Pavel Novák|Vyznání
Viktor Sodoma|Žárlivý kakadu
Ivan Mládek a Banjo Band|Jožin z bažin;Prachovské skály;Láďa jede lodí;Medvědi nevědí;Zkratky;Linda;Vykopávky;Dáša Nováková;Jez;Hlásná Třebáň;Rychlík, který nezastavuje;Pochod Praha–Prčice;V bufetu;Nashledanou;Ujíždí mi čas;Doprava;Ententyky
Jan Werich a Jiří Voskovec|David a Goliáš;Život je jen náhoda;Klobouk ve křoví;Nebe na zemi;Ezop a brabenec;Tři strážníci;Tmavomodrý svět;Strejček Hlad;Svítá;Holduj tanci, pohybu
Karel Hašler|Ta naše písnička česká;Po starých zámeckých schodech;Čí je Praha`,
czr:`Lucie|Medvídek;Amerika;Černí andělé;Chci zas v tobě spát;Šrouby do hlavy;Oheň;Troubit na trumpety by se nám líbilo;Srdce;Sen;Panic;Daniela;Pohyby;Šťastnej chlap;Dotknu se ohně;Krev a rány;Svítání;Lovec střelenejch bizonů
Chinaski|Klára;1. signál;Vedoucí;Tabáček;Zadarmo;Dlouhej kouř;Dobrák od kosti;Láskopad;Drobná paralela;Podléhám;Můžem si za to sami;Víno;Punčocháče;Strojvůdce;Slovenský klín;Každý ráno;Kutil;Potkal jsem tě po letech;Není nám do pláče;Víš jaké to je;Víťa
Kryštof|Cesta;Srdce;Inzerát;Lolita;Obchodník s deštěm;Plán;Ty a já;Tak nějak málo tančím;Křídla z mýdla;Atentát;Rubikon;Zůstaň tu se mnou (Zimní);Šňůry;Milan Baroš;Štěstí;Buď pro mě voda;Ženy;Snad nám naše děti;Svědomí
Tomáš Klus|Až;Nina;Malčik;Panubohudooken;Marie;Pocity;Chybíš mi;Dopis;Do nebe;Ján;Moje malá;Sibyla;Proměnamě;Duše
Lucie Bílá|Láska je láska;Amor magor;Most přes minulost;Trouba;Jsi můj pán;Esemes;Zpívej;Ave Maria;Hvězdy jako hvězdy;Stop;Neposlušné tenisky;Requiem;Tygr z Indie;Desatero
Daniel Landa|Protestsong;Motýlek;1938;Pozdrav z fronty;Klec;Quantum tarantulí;Vltava;Smrtihlav;Morituri te salutant;Anděl;Hajej, dadej;Sbohem a řetěz
Divokej Bill|Znamení;Malování;Čmelák;Plakala;Ring;Síť;Svatá pravda;Vstávej;Alkohol;Rozárka;Sofie;Dolsin;Láska;Batalion;Mezi nima
Wohnout|Svaz českých bohémů;Pasažéři v letu;Gastrosexuál;Rande s panem Bendou;Laskonky
Mig 21|Snadné je žít;Malotraktorem;Slepic pírko;Štěstí;Žaket;Vlkodlak;Pětník
Tři sestry|Modrá;Zelená;Sovy v mazutu;Kovárna;Mexiko;Život je takovej;Na eXX
Mňága a Žďorp|Hodinový hotel;Písek;Nejlíp jim bylo;Měsíc;I cesta může být cíl;Hodina;Výhledově
Buty|František;Mám jednu ruku dlouhou;Nad stádem koní;Vrána;Krtek;Tata;Jednou ráno
Jaromír Nohavica|Kometa;Mikymauz;Darmoděj;Sarajevo;Ladovská zima;Těšínská;Petěrburg;Hlídač krav;Zatanči;Dokud se zpívá;Když mě brali za vojáka;Pochod marodů;Milionář;Až to se mnu sekne;Heřmanice;Zítra ráno v pět;Husita;Přítel;Divoké koně;Mám jizvu na rtu;V jednym dumku na Zarubku;Strakapúd
Richard Müller|Srdce jako kníže Rohan;Nebude to ľahké;Štěstí je krásná věc;Baroko;Milovanie v daždi;Rozeznávám;Po schodoch;Tlaková níž;Nahý II;Cigaretka na dva ťahy
Aneta Langerová|Voda živá;Hříšná těla, křídla motýlí;Vysoké napětí;Vzpomínka;Malá mořská víla;Delta;Dokola
Ewa Farna|Měls mě vůbec rád;Tisíc důvodů;Maska;La la laj;Ty jsi král;Boky jako skříň;Leporelo;Toužím;Znak;Zapadlej krám;Na ostří nože;Cicho;Tělo
Marek Ztracený|Ztrácíš;Léto 95;Naše cesty;Moje milá;V opilosti;Láska je tak zrádná;Tak se nezlob;Dvě láhve vína;Dík za každé ráno;Vlastní svět;Originál;Láska umírá mladá;Dvojníci
Mirai|Když nemůžeš, tak přidej;Anděl;Cesta z města;Pojďme se opít;Chtěl bych se jmenovat
Slza|Lhůta záruční;Celibát;Na srdci;Katarze;Ani vody proud;Holomráz;Bolest na podpatcích;Paravany;Chtěl jsem;Jizvy
Pokáč|Mám doma kočku;Vymlácený entry;Co z tebe bude;Matfyzák na discu;V lese;Právník
Xindl X|Anděl;Mamut;Dysgrafik;Láska v housce;Štědrej večer nastal;Barbína;V blbém věku;Cudzinka v tvojej zemi;Čecháček made;Casio;Nevypnu
Michal Hrůza|Bílá velryba;Zapal ten oheň ve mně;Pro Emu;Noc;Napořád;Den kdy se vítr stočí
Anna K.|Nebe;Musím si pospíšit;Stačí, když se díváš;Noc na Zemi;Kulhavej anděl;Večernice;Nebe je růžový
David Koller|Chci zas v tobě spát;Sametová;Nic není na stálo;Prý se dá láska;Dneska večer
Žlutý pes|Sametová;Náruživá;Modrá je dobrá
Janek Ledecký|Na ptáky jsme krátký;Právě teď;Pěkná, pěkná, pěkná;Sliby se maj plnit o Vánocích;Proklínám;Všechno bude fajn;Insomnie;Mawenzi
Support Lesbiens|Cliché;Bet I'm on;In da yard;Medicine man;Tune da radio
Vypsaná fiXa|Drogový večírek;1982;Antidepresivní rybička;Darling
Jelen|Magdaléna;Jelení;Co bylo dál;Vlčí srdce;Klidná jako voda;Bourák;Stíny;Světlo ve tvých očích
O5 a Radeček|Vydlážděná;Čoudíme;Praha–Paříž;Vlasy
Kabát|Malá dáma;Pohoda;Colorado;Šaman;Žízeň;Dole v dole;Kdoví jestli;Burlaci;Na sever;Bára;V pekle sudy válej;Moderní děvče;Opilci v dějinách;Buldozerem;Piju já, piju rád;Starej bar;Bahno;Joy;Brousíme nože;Banditi di Praga;Corrida
Škwor|Síla starejch vín;Sraž nás na kolena;Vyhlašuju boj;Sympatie pro ďábla;Mý slzy neuvidíš;Ráno, když se probudím;Woe
Harlej|Zfetovaná;Pověste ho vejš;Přirození;Svařák
Arakain|Apage Satanas;Proč;Dotyky;Kolonie termitů;Zapomeň
Citron|Už couvá;Radegast;Revizor;Zahraj na zem;Horší už to nebude
Turbo|Hráč;Chtěl jsem mít;Přestáváš snít;Díky, já jdu dál;Láska z nádraží
Katapult|Až;Hlupák váhá;Vojín XY hlásí příchod;Už se nebojím;Blues;Půlnoční závodní dráha;Stupně vítězů
Nightwork|Tepláky;Globální oteplování
Calin a Viktor Sheen|Safír;Zlatej důl
Ben Cristovao|Asio;Bomby;Zkus zapomenout
Sebastian|Toulavá;Lovesong;Chválabohu;Zejtra
Petr Kolář|Ještě, že tě, lásko, mám
Ivan Hlas|Jednou mi fotr povídal;Aranka umí hula hop
Lenny|Hell.o;Bones
Lake Malawi|Friend of a Friend
Monkey Business|Piece of my life
Rybičky 48|Emarosa;Zůstali jsme doma;Jestli se rozejdeme;Pořád nás to baví;Bavič
Traband|Černej pasažér
Visací zámek|Traktor;Vlasta
Plexis|Půlnoční rebel
Barbora Poláková|Nafrněná;Kráva;Po válce
Tereza Kerndlová|Dál než dál;Have some fun
Kamil Střihavka|Země vzdálená;Jsi můj pán
Bára Basiková|Dávná zem;Gregoriana
Petr Muk|Zrcadlo;Stín katedrál;Oh L'amour
Lunetic|Máma;Chtěl bych tě líbat;Hou hou
Holki|Mý ségře furt je 15;Co říct si mám;S láskou má svět naději;Pro tebe
Wanastowi Vjecy|Šmouhy;Otevřená zlomenina srdečního svalu;Sbírka zvadlejch růží;Tak mi teda řekni;Ukousnu si ze tvý lásky;Vlkodlak;Nahá;Andělé;Vlkocoguar;Tatuáž
Robert Křesťan a Druhá tráva|Pojďme se napít;Ještě jednou;Praha, půl čtvrtý`,
sk:`Elán|Voda, čo ma drží nad vodou;Neviem byť sám;Stužková;Smrtka na pražskom orloji;Ulica;Vymyslená;Zaľúbil sa chlapec;Kráľovná bielych tenisiek;Detektívka;Hodina slovenčiny;Aj tak sme stále frajeri;Nie sme zlí;Láska moja;Tanečnice z Lúčnice;Sestrička z Kramárov;Od Tatier k Dunaju;Ja nie som blázon;Bosorka;Kočka;Ži a nechaj žiť;Čo má čo mať
Peter Nagy|Kristínka iba spí;Profesor Indigo;Sme svoji;Psi sa bránia útokom;Tak som chcel;Láska je tu s nami;Aj tak sme frajeri
Miroslav Žbirka|Balada o poľných vtákoch;Atlantída;V slepých uličkách;Biely kvet;Nechodí;22 dní;Pop sveta;Zažni;Možno, že ma rada máš;Ty a ja;Zlomky poznania
Modus|Úsmev;Vyznanie;Dievčatá;Veľký sen mora;Margaréta;Tajomstvo hier
Marika Gombitová|Vyznanie;Študentská láska;Chcem sa s tebou deliť;Koloseum;Paradiso;Muž nula;Nenápadná;Adresa ja, adresa ty;Zem menom láska;Srdcia dievčat
Pavol Hammel a Prúdy|Zvoňte, zvonky;Čierna ruža;Poď so mnou;Medulienka;Učiteľka tanca
Desmod|Zhorí všetko, čo mám;V dolinách;Pár dní;Na zlom konári;Lavíny;Vyrobená pre mňa;Kráska a zviera;Mandolína;Čiernobiely svet
No Name|Žily;Ty a tvoja sestra;Nie alebo áno;Lekná;Prvá;Starosta;Keď príde láska;Večnosť;Zbytočná
IMT Smile|Veselá pesnička;Nepoznám;Opri sa o mňa;Ľudia nie sú zlí;Hej, sokoly;Niekto to rád slovensky;Exotica;Budúcnosť je krásna
Peha|Za tebou;Spomaľ;Renesancia;Deň medzi nedeľou a pondelkom;Slnečná balada;Diaľkové ovládanie;Muoi
Zuzana Smatanová|Tam, kde sa neumiera;Lietam v tom;Diamant v tme;Ostrov;Mária;Dvere
Kristína|Horehronie;Life is a game;Ešte váham;Navždy;Stonka;Tak si pustím svoje CD
Tublatanka|Dnes;Skúsime to cez vesmír;Pravda víťazí;Láska, drž ma nad hladinou;Kúpim si kilo lásky;Žeravé znamenie osudu
Vašo Patejdl|Umenie žiť;Ak nie si moja
Jana Kirschner|Pokoj v duši;Žienka domáca;Modrá;Na čiernom koni;Líška
Metalinda|Cesta snov;Láska nemá dosť
Gladiator|Medzi nami;Láska;Nechaj ma tak
Team|Držím ti miesto;Reklama na ticho;Je to vo hviezdach;Lietam v tom tiež;Máš moje číslo;Prievan v peňaženke
Banket|Po schodoch;Nudný svet;To je ona
Ivan Tásler|Všetko má svoj čas
Peter Bič Project|Hey now;Say it loud;Milujem ťa
Hex|V piatok podvečer;Nikdy nebolo lepšie;Vankúše;Keď sa láska podarí
Horkýže Slíže|Vlak;R'n'B soul;Silný refrén;Logická hádanka;Malá Žužu;Nazdar;Maštaľ
Polemic|Ja som to vedel;Komplikovaná;Do ska
Iné Kafe|Veci sa menia;Ráno;Úspešne zapojení;Kačička;Ďakujem;Je tu niekto?
Para|Otcova ruža;Keď ťa stretnem;Na na na
Misha|Náladu mi dvíhaš;Čo o mne vieš;Súčasť môjho ja
Karol Duchoň|Čardáš dvoch sŕdc;V dolinách;Zem pamätá;Smútok krásnych dievčat;S úsmevom;Mám ťa rád
Eva Kostolányiová|Kým ťa mám;Aj muži plačú
Marcela Laiferová|Cesta na Mesiac;Poslednýkrát
Dušan Grúň|Išla Marína;Čerešne
Adam Ďurica|Mandolína;Spomienky na jedno leto;Zlatý jeleň;Neľutujem
Kollárovci|Goralu, cy ci ne žal;Vlasy čierne
Kali|Dovidenia;Drahá`,
tab:`Žalman|Jantarová země;Ráno bylo stejný;Hodina usmíření;Všechno bude jako dřív;Zachraňte koně;Divoký horský tymián;Rána v trávě;Jdem zpátky do lesů
Wabi Daněk|Rosa na kolejích;Outsider waltz;Ročník 47;Nevadí;Fotky;Píseň, co mě učil listopad
Wabi Ryvola|Tereza;Zelená vlna;Vlajka;Hudsonský šífy;Zvláštní znamení touha;Tak už mi má holka mává
Brontosauři|Hráz;Na kameni kámen;Valčíček;Hejna včel;Stánky;Ptáčata;Růže z papíru;Zahrádky;Jako nikdo
Nedvědi|Stánky;Podvod;Kamarád;Igelit;Tisíc mil;Dopis;Frankie Dlouhán;Kytka
Spirituál kvintet|Až se k nám právo vrátí;Jednou budem dál;Válka růží;Dvě báby;Starý příběh;Za svou pravdou stát;Křídla;Mlýny
Greenhorni|Zatracenej život;Blues Folsomské věznice;Oranžový expres;El Paso;Rovnou, tady rovnou;Hromskej den;Jižní vítr;Dlouhej Joe
Rangers – Plavci|Zvedněte kotvy;Inženýrská;Dětské lásky;Skládanka;Rozvíjej se, poupátko
Hoboes|Tunel jménem Čas;Zapomenutej vlak;Vlak v 0.05;Zvláštní znamení touha
Pavel Dobeš|Něco o lásce;Jarmila;Žlutý kanárek;Zítra vstanu v 7;Skupinové foto
Karel Plíhal|Nosorožec;Podzimní;Kluziště;Akordeona;Trubadúrská;Ráda se miluje;Nebe počká
Karel Kryl|Bratříčku, zavírej vrátka;Morituri te salutant;Anděl;Salome;Děkuji;Karavana mraků;Král a klaun;Veličenstvo kat;Pieta;Nevidomá dívka;Píseň neznámého vojína;Jeřabiny
Vladimír Mišík|Stříhali dohola malého chlapečka;Variace na renesanční téma;Slunečný hrob;Obelisk;Proč ta růže uvadá;Jednohubky
Blue Effect|Slunečný hrob
Hop Trop|Tři kříže;Amazonka;Bryndův kabriolet;Mrtvej vlak;Obrázek
Asonance|Čarodějnice z Amesbury;Alison Gross;Duby;Ďáblovo stádo;Milá sestro
Kamelot|Honolulu;Zachraňte koně;Kapky z ledu;Slibuju
Pavel Bobek|Veď mě dál, cesto má;Lásko má, já stůňu;Oh, Ruby, nechtěj mi lásku brát;Nedělní ráno;Muž na konci světa
Fešáci|Drobný mince;Cizinec;Každej den se od něčeho spí;Paní v černém
Minnesengři|Sluneční zátoka;Balada o Ondrášovi;Osud smolaře
Různí|Hvězda na vrbě;Niagara;Vlajka vzhůru letí;Okoř;Bedna vod whisky;Dajána;Červená řeka;Tisíc mil;Severní vítr;Sbohem, galánečko;Batalion;Bláznova ukolébavka;Hudsonské šífy;Morava;Petrklíč;Mezi horami;Osm statečných;Tulácký ráno;Zelené pláně;Marnivá sestřenice`,
lid:`Česká lidová|Ach synku, synku;Andulko šafářova;Čtyři koně ve dvoře;Dobrú noc, má milá;Holka modrooká;Kdyby byl Bavorov;Když jsem já sloužil;Já jsem muzikant;Já do lesa nepojedu;Koulelo se, koulelo;Měla babka čtyři jabka;Okolo Hradce;Okolo Frýdku cestička;Okolo Třeboně;Pec nám spadla;Prší, prší;Pásla ovečky;Proč, bychom se netěšili;Rozvíjej se, poupátko;Sedlák, sedlák;Skákal pes;Šla Nanynka do zelí;Strč prst skrz krk;Travička zelená;Už mou milou;Vysoký jalovec;Zelení hájové;Žádnej neví, co sou Domažlice;Červený šátečku;Cib, cib, cibulenka;Hřbitove, hřbitove;Na tom pražským mostě;Pod naším okýnkem;U panského dvora;Ó, řebíčku zahradnický;Beskyde, Beskyde;Ach není tu, není;Šel tudy, měl dudy;Když jsi ty, sedláčku;Kočka leze dírou;Komáři se ženili;Bejvávalo;Chodíme, chodíme;Anička, dušička;Utíkej, Káčo;Sil jsem proso;To je zlaté posvícení;Kdybys měla, má panenko;Vyletěla holubička;Mám já jednu zahrádku;Na Pankráci;Já mám koně;V Praze blaze;Lítala si laštověnka
Moravská lidová|Vínečko bílé;Ej, lásko, lásko;Zasadil jsem lípu;Slunéčko;Když sem šel z Hradišťa;Nedaleko od Trenčína;Ked sa Slovák preč do sveta poberal;Vyletěl sokol;Ej, od Buchlova;Jatelinka drobná;Bude vojna, bude;Čí je to děvečko;Teče voda, teče;Do hory, do lesa;V širém poli studánečka;Zahrajte mi, muzikanti;Ty falešná frajárečko;Ach mamičko, tatíčku;U muziky jsem já byl;Okolo súdu;Vinohrady, vinohrady
Slovenská lidová|Tancuj, tancuj, vykrúcaj;Na Kráľovej holi;Macejko;A ja taká dzivočka;Slovenské mamičky;Prídi ty, šuhajko;Kopala studienku;Čerešničky, čerešničky;Po nábreží koník beží;Išiel Macek do Malacek;Keď sme sa sobášili;Limbora;Prší, prší, len sa leje;Medzi horami;Červené jabĺčko;Hej, sokoly;V richtárovej studni;Pod našimi okny
Dechovky|Škoda lásky;Cikánka;Kde je ta kytice z růží bílých;Nechoď k nám, šohajku;Jetelíčku náš;Až bude padat sníh;Na tu svatbu;Já nejsem chlapec do deště;Česká muzika;Z Prahy do Vídně;Chaloupky pod horami;Ztracená milá;Muziky, muziky;Prajzká;Zpod Vihorlatu;Vysočino má;Sláva nám
Hospodské|Pijeme pivečko;Pivo, pivo, pivečko;Hodně štěstí, zdraví;Živijó;Ještě jsme se nenapili;Na Okoř je cesta;Pějme píseň dokola;To neznáte Hadimršku;Pijte, chlapci, pijte;Kde domov můj;Když se zamiluje kůň;Dej Bůh štěstí;Kolíne, Kolíne;Červená sukénka;Nekamenujte proroky;Zlatá brána otevřená`,
det:`Dětské písničky|Kolo, kolo mlýnské;Kočka leze dírou;Skákal pes přes oves;Prší, prší, jen se leje;Maličká su;Měla babka čtyři jabka;Pec nám spadla;Halí, belí;Spi, děťátko, spi;Běžela ovečka;Houpy, houpy;Jede, jede mašinka;Pásla ovečky;Jedna, dvě, tři, čtyři, pět;Zajíček v své jamce;Zlatá brána;Čáp ztratil čepičku;Had leze z díry;Šnečku, šnečku, vystrč růžky;Dešti, dešti, nepršavej;Adam měl sedm synů;Hlava, ramena, kolena, palce;Pět minut v Africe;Tluče bubeníček;Krávy, krávy;Ježek má mnoho jehliček;Dva mrazíci;Když se u nás chlapci poperou;Když jsi kamarád;Na tom našem dvoře;Jaro dělá pokusy;Bude zima, bude mráz;Foukej, foukej, větříčku;Severní vítr;Statistika;Není nutno;Holka modrooká;Beruška;Travička zelená;Já jsem malý mysliveček;Traktor;Slon a mravenec;Pěkně vítám;Barvy;Abeceda;Dny v týdnu
Zdeněk Svěrák a Jaroslav Uhlíř|Dělání;Není nutno;Holubí dům;Severní vítr;Když se zamiluje kůň;Hajný je lesa pán;Statistika;Mravenčí ukolébavka;Hlupáčku, najdem tě;Mám obě ruce levé;Elce pelce;Krávy, krávy;Dva mrazíci;Dinosaurus;Skřivánek;Jaro dělá pokusy;Život je náhoda;Ani k stáru;Holoubek;Vadí, nevadí;Nemít prachy;Narozeninová;Strašidlo;Archimédes;Šašek a královna;Žádný učený z nebe nespadl;Polámal se mraveneček;Karkulka;O dvanácti měsíčkách;Budulínek;Šípková Růženka
Dáda Patrasová|Pasu, pasu písničky;Já chci žít;Komáři se ženili;Tancovala žížala;Hasiči
Michal Nesvadba|Mašinka;Michalova písnička;Jede vlak
Maxim Turbulenc|Jede, jede mašinka;Muchomůrky bílé;Jája a Pája;Včelka Mája;Asfaltové holky;Vesmírná liga;Letadlo;Jéňa a Kuba
Míša Růžičková|Hýbánky;Zvířátka;Hop hop hop;Skákací písnička;Ruce, ruce, ručičky;Já jsem malá veverka
Štístko a Poupěnka|Ježek;Štístko a Poupěnka;Motýlek;Kouzelná školka;Tancuj se mnou;Dráček;Opičí dráha;Vláček
Karol a Kvído|Pan doktor Zub;Čarodějnice;Pohádkový les;Dinosauři;Hasiči;Kosmonaut
Smejko a Tanculienka|Na koníku;Kohútik;Pláž;Spievankovo
Spievankovo|Dva zajace;Prší, prší;Mám ja kravu;Červík Ervín;Hlava, ramená;Fúkaj, vetríček;Tri prasiatka
Paci Pac|Pac a Pusu;Hasiči;Traktor;Prasátko;Tatínku
Fíha tralala|Fíha tralala;Zubková víla;Slniečko;Dúha;Hop do neba
Anglické pro děti|Baby Shark;Twinkle Twinkle Little Star;The Wheels on the Bus;Old MacDonald Had a Farm;If You're Happy and You Know It;Head Shoulders Knees and Toes;Five Little Monkeys;Row Row Row Your Boat;Itsy Bitsy Spider;ABC Song;London Bridge;Baa Baa Black Sheep`,
poh:`Včelka Mája|Včelka Mája
Arabela|Arabela
Tři oříšky pro Popelku|Kdepak, ty ptáčku, hnízdo máš
Šíleně smutná princezna|Miluju a maluju;Slza z tváře padá;Znám jednu starou zahradu;Kujme pikle;Kdyby se někdo ptal
Noc na Karlštejně|Lásko má, já stůňu;Hoja hoj;Do věží;Už z hor zní zvon
Princové jsou na draka|Kdyby se v komnatách;Dělání, dělání;Princezny jsou vždycky na vdávání;Statistika
S čerty nejsou žerty|S čerty nejsou žerty
Pyšná princezna|Rozvíjej se, poupátko
Ať žijí duchové|Hlásíme se;Jen blázen se žení v létě;Ať žijí duchové;Pramínek vlasů
Starci na chmelu|Den je krásný;Bossa nova;Milenci v texaskách;Chmel;Pšenice;Dva modré balónky
Kdyby tisíc klarinetů|Tak abyste to věděla;Babetta;Tereza;Dotýkat se hvězd
Limonádový Joe|Sou fár tu jú aj méj;Když v báru houstne dým;Můj bože, můj bože;Whisky, to je moje gusto;Arizona;Horácova píseň
Trhák|Už mi, lásko, není dvacet let;Trhák;Cesta domů
Šakalí léta|Šakalí léta
Rebelové|Pátá;Stín katedrál;Oliver Twist;Sní motýl;Letkis;Žárlivý kakadu
Lotrando a Zubejda|Lotrando;Hajnej je lesa pán
Tři veteráni|Tři veteráni
Nesmrtelná teta|Nesmrtelná teta
Večerníčky|Znělka Večerníčku;Krteček;Maxipes Fík;Mach a Šebestová;Bob a Bobek;Rákosníček;Štaflík a Špagetka;Křemílek a Vochomůrka;Pat a Mat;Jája a Pája;Káťa a Škubánek;Pojďte, pane, budeme si hrát;Potkali se u Kolína;Krkonošské pohádky
Ledové království|Najednou;Postavíme sněhuláka;Láska dveře otevírá;Poprvé v životě;Léto;Do neznáma;Ukaž se
Frozen|Let It Go;Do You Want to Build a Snowman;For the First Time in Forever;Into the Unknown;Show Yourself
Lví král|Koloběh života;Hakuna Matata;Láska je tu s námi;Já už se těším, až králem budu;Připravme se
The Lion King|Circle of Life;Can You Feel the Love Tonight;I Just Can't Wait to Be King
Na vlásku|Už tu září;Já mám svůj sen;Kdy už konečně začnu žít
Vaiana|Kam až půjdu;Děkuj;Kdo jsem já
Moana|How Far I'll Go;You're Welcome
Malá mořská víla|Tam bych chtěla žít;Tam pod vodou;Tak už ji líbej
The Little Mermaid|Part of Your World;Under the Sea
Kráska a zvíře|Kráska a zvíře;Náš host;Gaston
Aladin|Nový svět;Já byl tvůj džin;Princ Alí
Encanto|We Don't Talk About Bruno;Surface Pressure;Dos Oruguitas
Coco|Remember Me
Toy Story|You've Got a Friend in Me
Mamma Mia|Mamma Mia;Honey, Honey;Slipping Through My Fingers
Pomáda|Summer Nights;You're the One That I Want;Greased Lightnin';Hopelessly Devoted to You
The Greatest Showman|A Million Dreams;This Is Me;Never Enough;Rewrite the Stars;The Greatest Show
Trolls|Can't Stop the Feeling;True Colors
Wicked|Defying Gravity;Popular
KPop Demon Hunters|Golden;Soda Pop;How It's Done;Takedown
Shrek|All Star;I'm a Believer;Hallelujah
Hříšný tanec|(I've Had) The Time of My Life;She's Like the Wind;Hungry Eyes`,
van:`České koledy|Narodil se Kristus Pán;Nesem vám noviny;Půjdem spolu do Betléma;Pásli ovce valaši;Tichá noc;Štědrej večer nastal;Veselé vánoční hody;Dej Bůh štěstí tomu domu;Chtíc, aby spal;Jak jsi krásné, neviňátko;Den přeslavný jest k nám přišel;Koleda, koleda, Štěpáne;Já bych rád k Betlému;Rolničky, rolničky;Byla cesta, byla ušlapaná;Já malý přicházím;Slyšte, slyšte, pastuškové;Štěstí, zdraví, pokoj svatý;Hajej, nynej, Ježíšku;My tři králové jdeme k vám;Co to znamená medle nového;Povězte nám, Betlémští;Poslouchejte, křesťané;Pochválen buď Ježíš Kristus;Svatá Barborka
Jan Jakub Ryba|Hej, mistře
Karel Gott|Bílé Vánoce;Rolničky;Vánoce ve zlaté Praze;Tichá noc
Karel Gott a Lucie Vondráčková|Čas vánoční
Václav Neckář|Půlnoční
Janek Ledecký|Sliby se maj plnit o Vánocích
Vánoční a zimní|Purpura;Vánoce, Vánoce přicházejí;Sněhulák;Ladovská zima;Vzhůru, bratři milí;Betlémské světlo
Xindl X a Olga Lounová|Štědrej večer nastal
Slovenské koledy|Do hory, do lesa, valasi;Dobrý pastier;Búvaj, dieťa krásne;Čas radosti, veselosti;Do mesta Betlema;Pásli ovce valasi
Wham!|Last Christmas
Mariah Carey|All I Want for Christmas Is You
Chris Rea|Driving Home for Christmas
Bobby Helms|Jingle Bell Rock
Brenda Lee|Rockin' Around the Christmas Tree
José Feliciano|Feliz Navidad
John Lennon|Happy Xmas (War Is Over)
Shakin' Stevens|Merry Christmas Everyone
Band Aid|Do They Know It's Christmas
Dean Martin|Let It Snow
Frank Sinatra|Have Yourself a Merry Little Christmas;Santa Claus Is Coming to Town
Bing Crosby|White Christmas
Michael Bublé|It's Beginning to Look a Lot Like Christmas;Holly Jolly Christmas
Paul McCartney|Wonderful Christmastime
Ariana Grande|Santa Tell Me
Kelly Clarkson|Underneath the Tree
Sia|Snowman
Elton John|Step into Christmas
Melanie Thornton|Wonderful Dream
Leona Lewis|One More Sleep
Queen|Thank God It's Christmas
Pentatonix|Mary, Did You Know?
Eartha Kitt|Santa Baby
Anglické koledy|Silent Night;Jingle Bells;We Wish You a Merry Christmas;O Holy Night;Joy to the World;Deck the Halls;Little Drummer Boy;Carol of the Bells;Rudolph the Red-Nosed Reindeer;Frosty the Snowman;The First Noel;Hark! The Herald Angels Sing`,
s60:`Elvis Presley|Can't Help Falling in Love;Jailhouse Rock;Suspicious Minds;Always on My Mind;Love Me Tender;Hound Dog;Blue Suede Shoes;Burning Love;In the Ghetto;Are You Lonesome Tonight;All Shook Up;Heartbreak Hotel;Return to Sender
The Beatles|Let It Be;Hey Jude;Yesterday;Help!;Yellow Submarine;Here Comes the Sun;All You Need Is Love;Twist and Shout;She Loves You;I Want to Hold Your Hand;Come Together;Ob-La-Di, Ob-La-Da;Eleanor Rigby;Michelle;Blackbird;While My Guitar Gently Weeps;A Hard Day's Night;Something;In My Life;Love Me Do;Eight Days a Week;Penny Lane
ABBA|Dancing Queen;Mamma Mia;Waterloo;Money, Money, Money;The Winner Takes It All;Fernando;Take a Chance on Me;Super Trouper;Gimme! Gimme! Gimme!;SOS;Knowing Me, Knowing You;Chiquitita;I Have a Dream;Thank You for the Music;Voulez-Vous;Lay All Your Love on Me;Does Your Mother Know;Happy New Year
Queen|Bohemian Rhapsody;Don't Stop Me Now;Somebody to Love;We Are the Champions;We Will Rock You;Crazy Little Thing Called Love;Killer Queen;You're My Best Friend;Love of My Life;Fat Bottomed Girls;Bicycle Race
Frank Sinatra|My Way;New York, New York;Fly Me to the Moon;Strangers in the Night;That's Life;The Way You Look Tonight;Come Fly with Me
Louis Armstrong|What a Wonderful World;Hello, Dolly!
John Denver|Take Me Home, Country Roads;Annie's Song;Leaving on a Jet Plane
Creedence Clearwater Revival|Have You Ever Seen the Rain;Bad Moon Rising;Proud Mary;Fortunate Son;Down on the Corner;Lookin' Out My Back Door
Simon & Garfunkel|The Sound of Silence;Mrs. Robinson;The Boxer;Bridge over Troubled Water;Cecilia;Scarborough Fair
The Rolling Stones|(I Can't Get No) Satisfaction;Paint It Black;Angie;Sympathy for the Devil;Wild Horses;Brown Sugar;You Can't Always Get What You Want;Ruby Tuesday
Bob Dylan|Knockin' on Heaven's Door;Blowin' in the Wind;Like a Rolling Stone;Mr. Tambourine Man
Johnny Cash|Ring of Fire;I Walk the Line;Folsom Prison Blues;Hurt;A Boy Named Sue
Eagles|Hotel California;Desperado;Take It Easy;Lyin' Eyes;One of These Nights;Tequila Sunrise
Elton John|Your Song;Rocket Man;Tiny Dancer;Crocodile Rock;Candle in the Wind;Goodbye Yellow Brick Road;Don't Go Breaking My Heart;Daniel
David Bowie|Space Oddity;Heroes;Life on Mars?;Starman;Changes
Bee Gees|Stayin' Alive;How Deep Is Your Love;Night Fever;Massachusetts;Words;To Love Somebody;More Than a Woman;Tragedy
Gloria Gaynor|I Will Survive
Boney M.|Rasputin;Daddy Cool;Rivers of Babylon;Ma Baker;Sunny;Hooray! Hooray! It's a Holi-Holiday
Village People|Y.M.C.A.;Macho Man;In the Navy
Neil Diamond|Sweet Caroline;Song Sung Blue;Cracklin' Rosie
Ben E. King|Stand by Me
The Animals|The House of the Rising Sun
Procol Harum|A Whiter Shade of Pale
The Mamas & the Papas|California Dreamin';Monday, Monday
Roy Orbison|Oh, Pretty Woman;Crying;Only the Lonely
Tom Jones|Delilah;It's Not Unusual;Green, Green Grass of Home;She's a Lady;What's New Pussycat?
Smokie|Living Next Door to Alice;Lay Back in the Arms of Someone;I'll Meet You at Midnight;Oh Carol;Mexican Girl;Needles and Pins
Suzi Quatro|If You Can't Give Me Love;Can the Can;Stumblin' In;She's in Love with You
T. Rex|Get It On;Children of the Revolution
Slade|Far Far Away;Cum On Feel the Noize;Coz I Luv You
Sweet|The Ballroom Blitz;Fox on the Run;Love Is Like Oxygen
Middle of the Road|Chirpy Chirpy Cheep Cheep;Tweedle Dee, Tweedle Dum;Soley Soley
Fleetwood Mac|Dreams;Go Your Own Way;Landslide;Everywhere;The Chain
Bill Withers|Ain't No Sunshine;Lean on Me;Lovely Day
Dolly Parton|Jolene;9 to 5;I Will Always Love You
Aretha Franklin|Respect;I Say a Little Prayer;(You Make Me Feel Like) A Natural Woman
Stevie Wonder|Superstition;Isn't She Lovely;I Just Called to Say I Love You;Signed, Sealed, Delivered
Marvin Gaye|I Heard It Through the Grapevine;What's Going On;Ain't No Mountain High Enough
The Temptations|My Girl
Otis Redding|(Sittin' On) The Dock of the Bay
Chuck Berry|Johnny B. Goode;You Never Can Tell
Bill Haley|Rock Around the Clock
Little Richard|Tutti Frutti;Long Tall Sally
Jerry Lee Lewis|Great Balls of Fire
Ritchie Valens|La Bamba
The Everly Brothers|All I Have to Do Is Dream;Bye Bye Love
Nancy Sinatra|These Boots Are Made for Walkin'
Dusty Springfield|Son of a Preacher Man;You Don't Have to Say You Love Me
Bobby Hebb|Sunny
Van Morrison|Brown Eyed Girl;Moondance
Don McLean|American Pie;Vincent
Billy Joel|Piano Man;Just the Way You Are;New York State of Mind
Edith Piaf|Non, je ne regrette rien;La Vie en rose;Milord
Dean Martin|That's Amore;Sway;Volare
Doris Day|Que Sera, Sera
Nat King Cole|L-O-V-E;Unforgettable;Smile
John Lennon|Imagine;Woman;Jealous Guy
Wings|Mull of Kintyre;Live and Let Die;Band on the Run
Carole King|You've Got a Friend;I Feel the Earth Move
Rod Stewart|Sailing;Maggie May;Da Ya Think I'm Sexy?
Albert Hammond|It Never Rains in Southern California
Harry Belafonte|Banana Boat Song (Day-O);Jamaica Farewell
Bob Marley|No Woman, No Cry;Three Little Birds;One Love;Redemption Song;I Shot the Sheriff;Is This Love;Could You Be Loved;Buffalo Soldier`,
s80:`Michael Jackson|Billie Jean;Beat It;Thriller;Bad;Man in the Mirror;The Way You Make Me Feel;Smooth Criminal;Human Nature;Don't Stop 'Til You Get Enough;Rock with You
Madonna|Like a Prayer;Like a Virgin;La Isla Bonita;Material Girl;Papa Don't Preach;Holiday;Into the Groove;Express Yourself;Vogue
Queen|I Want to Break Free;Radio Ga Ga;Another One Bites the Dust;A Kind of Magic;Who Wants to Live Forever;I Want It All;Hammer to Fall;Friends Will Be Friends;One Vision
Whitney Houston|I Wanna Dance with Somebody;Greatest Love of All;Saving All My Love for You;How Will I Know;One Moment in Time
Cyndi Lauper|Girls Just Want to Have Fun;Time After Time;True Colors
George Michael|Careless Whisper;Faith;Father Figure
Wham!|Wake Me Up Before You Go-Go;Freedom;Club Tropicana
Bon Jovi|Livin' on a Prayer;You Give Love a Bad Name;Wanted Dead or Alive;I'll Be There for You;Bad Medicine
Journey|Don't Stop Believin';Faithfully;Open Arms
Toto|Africa;Hold the Line;Rosanna
a-ha|Take On Me;The Sun Always Shines on T.V.;Hunting High and Low
Eurythmics|Sweet Dreams (Are Made of This);There Must Be an Angel;Here Comes the Rain Again
Tina Turner|The Best;What's Love Got to Do with It;Private Dancer;We Don't Need Another Hero;Proud Mary
Alphaville|Forever Young;Big in Japan;Sounds Like a Melody
Modern Talking|You're My Heart, You're My Soul;Cheri, Cheri Lady;Brother Louie;Atlantis Is Calling
Sandra|Maria Magdalena;In the Heat of the Night;Everlasting Love
C. C. Catch|I Can Lose My Heart Tonight;Strangers by Night;Heartbreak Hotel
Bad Boys Blue|You're a Woman;Pretty Young Girl
Kim Wilde|Kids in America;You Keep Me Hangin' On;Cambodia
Rick Astley|Never Gonna Give You Up;Together Forever;Whenever You Need Somebody
Survivor|Eye of the Tiger;Burning Heart
Europe|The Final Countdown;Carrie;Rock the Night
Foreigner|I Want to Know What Love Is;Cold as Ice;Waiting for a Girl Like You
Scorpions|Still Loving You;Rock You Like a Hurricane;Holiday
Phil Collins|In the Air Tonight;Another Day in Paradise;Against All Odds;You Can't Hurry Love;Easy Lover
Lionel Richie|Hello;All Night Long;Say You, Say Me;Dancing on the Ceiling
The Police|Every Breath You Take;Roxanne;Message in a Bottle;Don't Stand So Close to Me
U2|With or Without You;I Still Haven't Found What I'm Looking For;Where the Streets Have No Name;Sunday Bloody Sunday;Desire;Pride
Depeche Mode|Personal Jesus;Enjoy the Silence;Just Can't Get Enough;People Are People;Strangelove;Never Let Me Down Again;Everything Counts
Tears for Fears|Everybody Wants to Rule the World;Shout;Mad World
Duran Duran|Rio;Hungry Like the Wolf;The Wild Boys;A View to a Kill
Culture Club|Karma Chameleon;Do You Really Want to Hurt Me
Bonnie Tyler|Total Eclipse of the Heart;Holding Out for a Hero;It's a Heartache
Nena|99 Luftballons
Falco|Rock Me Amadeus;Der Kommissar;Jeanny
Opus|Live Is Life
Limahl|The NeverEnding Story
Irene Cara|Flashdance... What a Feeling;Fame
Kenny Loggins|Footloose;Danger Zone
Berlin|Take My Breath Away
Starship|Nothing's Gonna Stop Us Now;We Built This City
Bryan Adams|Summer of '69;Heaven;Run to You
Bruce Springsteen|Born in the U.S.A.;Dancing in the Dark;I'm on Fire;The River
Dire Straits|Sultans of Swing;Money for Nothing;Walk of Life;Brothers in Arms;Romeo and Juliet
Simple Minds|Don't You (Forget About Me);Alive and Kicking
Chris de Burgh|The Lady in Red;Don't Pay the Ferryman
Chris Rea|Josephine;On the Beach;The Road to Hell
Ultravox|Dancing with Tears in My Eyes;Vienna
Pet Shop Boys|West End Girls;It's a Sin;Always on My Mind;Go West
Soft Cell|Tainted Love
Laura Branigan|Self Control;Gloria
Ray Parker Jr.|Ghostbusters
Stevie Wonder|Part-Time Lover
Prince|Purple Rain;Kiss;When Doves Cry
Kate Bush|Running Up That Hill;Wuthering Heights
Belinda Carlisle|Heaven Is a Place on Earth;Circle in the Sand
The Bangles|Eternal Flame;Walk Like an Egyptian;Manic Monday
Bobby McFerrin|Don't Worry, Be Happy
Sabrina|Boys (Boys, Boys, Boys)
Al Bano a Romina Power|Felicità;Sharazan;Libertà;Ci sarà
Ricchi e Poveri|Sarà perché ti amo;Mamma Maria;Voulez-vous danser
Toto Cutugno|L'Italiano
Kaoma|Lambada
Gipsy Kings|Bamboléo;Volare;Djobi Djoba
Dschinghis Khan|Dschinghis Khan;Moskau
Status Quo|In the Army Now;Rockin' All Over the World;Whatever You Want
Earth, Wind & Fire|September;Boogie Wonderland
Blondie|Call Me;Heart of Glass;One Way or Another
Joan Jett|I Love Rock 'n' Roll;Bad Reputation
Pat Benatar|Hit Me with Your Best Shot;Love Is a Battlefield
Billy Idol|Rebel Yell;White Wedding;Eyes Without a Face;Dancing with Myself
Kenny Rogers|The Gambler;Lady;Coward of the County`,
s90:`Céline Dion|My Heart Will Go On;The Power of Love;Because You Loved Me;It's All Coming Back to Me Now;All by Myself;Think Twice;Pour que tu m'aimes encore
Whitney Houston|I Will Always Love You;I Have Nothing;Run to You;My Love Is Your Love;I'm Every Woman
Mariah Carey|Hero;Without You;Always Be My Baby;Fantasy;Emotions
Backstreet Boys|I Want It That Way;Everybody (Backstreet's Back);As Long as You Love Me;Quit Playing Games (with My Heart);Show Me the Meaning of Being Lonely;Larger than Life
Spice Girls|Wannabe;2 Become 1;Say You'll Be There;Stop;Viva Forever;Spice Up Your Life
Britney Spears|...Baby One More Time;(You Drive Me) Crazy;Sometimes;Born to Make You Happy
Robbie Williams|Angels;Let Me Entertain You;She's the One;Strong;No Regrets;Millennium
Take That|Back for Good;Relight My Fire;How Deep Is Your Love
Boyzone|No Matter What;Words;Love Me for a Reason
Roxette|It Must Have Been Love;Joyride;Listen to Your Heart;The Look;Spending My Time;Dressed for Success;How Do You Do!;Fading Like a Flower;Milk and Toast and Honey;Sleeping in My Car
Ace of Base|All That She Wants;The Sign;Beautiful Life;Happy Nation;Cruel Summer
Aqua|Barbie Girl;Doctor Jones;Turn Back Time;My Oh My
Vengaboys|Boom, Boom, Boom, Boom!!;We're Going to Ibiza!;We Like to Party!
Eiffel 65|Blue (Da Ba Dee);Move Your Body
Haddaway|What Is Love;Life
Dr. Alban|It's My Life;Sing Hallelujah
2 Unlimited|No Limit;Tribal Dance
Corona|The Rhythm of the Night
Snap!|Rhythm Is a Dancer;The Power
Los del Río|Macarena
Ricky Martin|Livin' la Vida Loca;La Copa de la Vida;Maria;She Bangs
Lou Bega|Mambo No. 5
Cher|Believe;Strong Enough;The Shoop Shoop Song;If I Could Turn Back Time
Shania Twain|You're Still the One;Man! I Feel Like a Woman!;That Don't Impress Me Much;From This Moment On
The Cranberries|Zombie;Linger;Dreams;Ode to My Family;Just My Imagination
Alanis Morissette|Ironic;You Oughta Know;Hand in My Pocket;Thank U;Uninvited
No Doubt|Don't Speak;Just a Girl;It's My Life
4 Non Blondes|What's Up?
Natalie Imbruglia|Torn
Sinéad O'Connor|Nothing Compares 2 U
Joan Osborne|One of Us
The Cardigans|Lovefool;My Favourite Game;Erase/Rewind
Meredith Brooks|Bitch
Toni Braxton|Un-Break My Heart
Bryan Adams|(Everything I Do) I Do It for You;Please Forgive Me;Have You Ever Really Loved a Woman?;Cloud Number Nine;18 til I Die
Eric Clapton|Tears in Heaven;Wonderful Tonight;Layla;Change the World;Cocaine
Oasis|Wonderwall;Don't Look Back in Anger;Champagne Supernova;Live Forever;Stand by Me;Stop Crying Your Heart Out
Blur|Song 2;Girls & Boys;Parklife
R.E.M.|Losing My Religion;Everybody Hurts;Man on the Moon;Shiny Happy People;Imitation of Life
Radiohead|Creep;Karma Police;No Surprises;High and Dry
Goo Goo Dolls|Iris;Slide;Name
Extreme|More Than Words
Mr. Big|To Be with You;Wild World
Scorpions|Wind of Change;Send Me an Angel;You and I
Meat Loaf|I'd Do Anything for Love
Seal|Kiss from a Rose;Crazy
Sting|Englishman in New York;Fields of Gold;Shape of My Heart;Fragile;Desert Rose
Elton John|Can You Feel the Love Tonight;Sacrifice;I'm Still Standing;Something About the Way You Look Tonight
Michael Jackson|Black or White;Heal the World;You Are Not Alone;Earth Song;They Don't Care About Us;Remember the Time;Will You Be There
Queen|The Show Must Go On;These Are the Days of Our Lives;Innuendo;Too Much Love Will Kill You
Savage Garden|Truly Madly Deeply;I Knew I Loved You;To the Moon and Back
Westlife|Swear It Again;Flying Without Wings;Uptown Girl;My Love
Chumbawamba|Tubthumping
Hanson|MMMBop
Lisa Loeb|Stay (I Missed You)
Sheryl Crow|All I Wanna Do;If It Makes You Happy;The First Cut Is the Deepest
Des'ree|You Gotta Be;Life;Kissing You
Coolio|Gangsta's Paradise
Fugees|Killing Me Softly;Ready or Not
TLC|No Scrubs;Waterfalls
Vanilla Ice|Ice Ice Baby
MC Hammer|U Can't Touch This
Fools Garden|Lemon Tree
Scatman John|Scatman (Ski-Ba-Bop-Ba-Dop-Bop)
Rednex|Cotton Eye Joe;Wish You Were Here
Eros Ramazzotti|Cose della vita;Più bella cosa;Se bastasse una canzone
Laura Pausini|La solitudine;Strani amori
Andrea Bocelli|Con te partirò;Vivo per lei
Zucchero|Senza una donna;Baila morena
Lucio Dalla|Caruso
Patricia Kaas|Mademoiselle chante le blues;Mon mec à moi
Era|Ameno
Enigma|Return to Innocence
Bloodhound Gang|The Bad Touch
Smash Mouth|All Star
Third Eye Blind|Semi-Charmed Life
The Verve|Bitter Sweet Symphony;The Drugs Don't Work
Lenny Kravitz|Are You Gonna Go My Way;Fly Away;It Ain't Over 'til It's Over;American Woman
Garth Brooks|Friends in Low Places;If Tomorrow Never Comes
Billy Ray Cyrus|Achy Breaky Heart`,
s00:`Adele|Someone Like You;Chasing Pavements;Make You Feel My Love;Hometown Glory
Amy Winehouse|Valerie;Back to Black;Rehab;You Know I'm No Good;Tears Dry on Their Own;Love Is a Losing Game
Avril Lavigne|Complicated;Sk8er Boi;I'm with You;Girlfriend;My Happy Ending;When You're Gone;What the Hell
Beyoncé|Halo;If I Were a Boy;Single Ladies;Crazy in Love;Irreplaceable;Listen;Love on Top
Britney Spears|Toxic;Oops!... I Did It Again;Everytime;Lucky;Womanizer;Stronger;Gimme More
Christina Aguilera|Beautiful;Hurt;Fighter;Genie in a Bottle;Candyman;Ain't No Other Man
Coldplay|Yellow;The Scientist;Fix You;Clocks;Viva la Vida;In My Place;Trouble;Paradise
Dido|Thank You;White Flag;Here with Me
Duffy|Mercy;Warwick Avenue;Stepping Stone
Enrique Iglesias|Hero;Bailamos;Bailando;Escape;Addicted
Evanescence|My Immortal;Bring Me to Life;Going Under;Everybody's Fool
Gwen Stefani|The Sweet Escape;Hollaback Girl;Cool
James Blunt|You're Beautiful;Goodbye My Lover;1973;Same Mistake;Bonfire Heart
Jason Mraz|I'm Yours;I Won't Give Up;Lucky
Justin Timberlake|Cry Me a River;What Goes Around... Comes Around;SexyBack;Mirrors
Kelly Clarkson|Because of You;Since U Been Gone;Behind These Hazel Eyes;Breakaway;Stronger (What Doesn't Kill You)
Kylie Minogue|Can't Get You Out of My Head;Spinning Around;Love at First Sight;The Loco-Motion
Lady Gaga|Poker Face;Bad Romance;Just Dance;Paparazzi;Alejandro;Telephone;Speechless
Leona Lewis|Bleeding Love;Run;Better in Time
Maroon 5|This Love;She Will Be Loved;Sunday Morning;Makes Me Wonder;Won't Go Home Without You
Michael Bublé|Feeling Good;Home;Haven't Met You Yet;Everything;Sway
Nelly Furtado|I'm Like a Bird;Say It Right;Maneater;Turn Off the Light;All Good Things (Come to an End)
Norah Jones|Don't Know Why;Come Away with Me;Sunrise
OneRepublic|Apologize;Stop and Stare;All the Right Moves;Secrets
P!nk|So What;Just Like a Pill;Who Knew;Sober;Please Don't Leave Me;Family Portrait;Don't Let Me Get Me;Get the Party Started;Dear Mr. President;U + Ur Hand
Rihanna|Umbrella;Don't Stop the Music;Take a Bow;Unfaithful;Disturbia;SOS;Russian Roulette;Only Girl (In the World)
Robbie Williams|Feel;Supreme;Rock DJ;Come Undone;Tripping;Something Beautiful;Better Man;Eternity
Ronan Keating|When You Say Nothing at All;Life Is a Rollercoaster;If Tomorrow Never Comes
Shakira|Whenever, Wherever;Hips Don't Lie;Underneath Your Clothes;Waka Waka (This Time for Africa);Loca;She Wolf;La Tortura
Snow Patrol|Chasing Cars;Run;Signal Fire
Taylor Swift|Love Story;You Belong with Me;Teardrops on My Guitar;Fifteen
The Black Eyed Peas|I Gotta Feeling;Where Is the Love?;Shut Up;Don't Phunk with My Heart;Pump It
The Fray|How to Save a Life;You Found Me
Katy Perry|I Kissed a Girl;Hot n Cold;Thinking of You;Teenage Dream;Firework;California Gurls;Last Friday Night
Miley Cyrus|Party in the U.S.A.;The Climb;7 Things
Nickelback|How You Remind Me;Photograph;Far Away;Rockstar;Someday;If Everyone Cared;Savin' Me
Daniel Powter|Bad Day
Vanessa Carlton|A Thousand Miles
Michelle Branch|Everywhere
Alicia Keys|Fallin';If I Ain't Got You;No One;Girl on Fire;Empire State of Mind (Part II)
t.A.T.u.|All the Things She Said;Not Gonna Get Us
O-Zone|Dragostea Din Tei;Despre tine
Las Ketchup|The Ketchup Song (Aserejé)
Alexander Rybak|Fairytale
Lordi|Hard Rock Hallelujah
Helena Paparizou|My Number One
Ruslana|Wild Dances
Eminem|Lose Yourself;Without Me;The Real Slim Shady;Stan;Mockingbird
OutKast|Hey Ya!;Ms. Jackson
Gnarls Barkley|Crazy
Mika|Grace Kelly;Relax, Take It Easy;Happy Ending;Love Today
Keane|Somewhere Only We Know;Everybody's Changing
Travis|Sing;Why Does It Always Rain on Me?
Train|Hey, Soul Sister;Drops of Jupiter;Drive By
Plain White T's|Hey There Delilah
Eva Cassidy|Songbird;Over the Rainbow
Israel Kamakawiwoʻole|Somewhere over the Rainbow
KT Tunstall|Suddenly I See;Black Horse and the Cherry Tree
Anastacia|I'm Outta Love;Left Outside Alone;Sick and Tired;Paid My Dues
Jennifer Lopez|On the Floor;Jenny from the Block;Let's Get Loud;Ain't It Funny
Atomic Kitten|Whole Again;The Tide Is High;Eternal Flame
Sugababes|Push the Button;About You Now
Destiny's Child|Survivor;Say My Name;Bootylicious
Sarah Connor|From Sarah with Love;Just One Last Dance
Tokio Hotel|Durch den Monsun;Monsoon
Juanes|La camisa negra;A Dios le pido
Tiziano Ferro|Perdono
Carla Bruni|Quelqu'un m'a dit
Zaz|Je veux;On ira
Florence + the Machine|You've Got the Love;Dog Days Are Over;Shake It Out`,
s10:`Adele|Rolling in the Deep;Set Fire to the Rain;Skyfall;Hello;When We Were Young;Easy on Me;Send My Love;Rumour Has It
Ed Sheeran|Perfect;Shape of You;Thinking Out Loud;Photograph;Castle on the Hill;The A Team;Bad Habits;Shivers;Galway Girl;Happier;Azizam
Bruno Mars|Just the Way You Are;Grenade;When I Was Your Man;The Lazy Song;Locked Out of Heaven;Treasure;Marry You;Count on Me;24K Magic
Mark Ronson a Bruno Mars|Uptown Funk
Lady Gaga|Always Remember Us This Way;Million Reasons;Born This Way;The Edge of Glory;I'll Never Love Again
Sia|Chandelier;Elastic Heart;Cheap Thrills;Unstoppable;Alive
Taylor Swift|Shake It Off;Blank Space;Bad Blood;Anti-Hero;Cruel Summer;We Are Never Ever Getting Back Together;I Knew You Were Trouble;22;Style;Wildest Dreams;Cardigan;All Too Well;The Fate of Ophelia
Miley Cyrus|Wrecking Ball;Flowers;Midnight Sky;We Can't Stop
Rihanna|Diamonds;We Found Love;Stay;Love on the Brain;Work;Lift Me Up
Katy Perry|Roar;Dark Horse;The One That Got Away;Part of Me;Wide Awake;Unconditionally
P!nk|Just Give Me a Reason;Try;What About Us;Fuckin' Perfect;Raise Your Glass;Blow Me (One Last Kiss);Never Gonna Not Dance Again;Cover Me in Sunshine;A Million Dreams
Billie Eilish|bad guy;Ocean Eyes;Happier Than Ever;Birds of a Feather;What Was I Made For?;Lovely;Everything I Wanted;Wildflower;When the Party's Over
Dua Lipa|New Rules;Don't Start Now;Levitating;IDGAF;Be the One;Houdini;Dance the Night;Training Season
Ariana Grande|thank u, next;7 rings;Problem;Break Free;One Last Time;Dangerous Woman;No Tears Left to Cry;We Can't Be Friends
Olivia Rodrigo|drivers license;good 4 u;vampire;deja vu;traitor;Happier
Harry Styles|As It Was;Watermelon Sugar;Sign of the Times;Adore You;Falling
One Direction|What Makes You Beautiful;Story of My Life;Night Changes;Little Things;Best Song Ever;Drag Me Down
Shawn Mendes|Stitches;Treat You Better;There's Nothing Holdin' Me Back;In My Blood;Mercy
Justin Bieber|Baby;Love Yourself;Sorry;What Do You Mean?;Ghost;Peaches;Boyfriend
Lewis Capaldi|Someone You Loved;Before You Go;Bruises;Forget Me;Wish You the Best
Sam Smith|Stay with Me;I'm Not the Only One;Too Good at Goodbyes;Lay Me Down;Writing's on the Wall
John Legend|All of Me;Ordinary People
Passenger|Let Her Go
Hozier|Take Me to Church;Too Sweet;Work Song
George Ezra|Shotgun;Budapest;Blame It on Me;Green Green Grass
Imagine Dragons|Radioactive;Demons;Believer;Thunder;Bad Liar;Whatever It Takes;Enemy;Bones
Coldplay|A Sky Full of Stars;Something Just Like This;Hymn for the Weekend;Magic;My Universe;Higher Power
Maroon 5|Moves Like Jagger;Sugar;Payphone;One More Night;Memories;Girls Like You;Maps
OneRepublic|Counting Stars;I Ain't Worried;Good Life;Love Runs Out;Rescue Me
The Weeknd|Blinding Lights;Save Your Tears;Starboy;Can't Feel My Face;The Hills;Die for You;Earned It
Pharrell Williams|Happy
Psy|Gangnam Style
Gotye|Somebody That I Used to Know
Carly Rae Jepsen|Call Me Maybe
Avicii|Wake Me Up;Hey Brother;The Nights;Waiting for Love;Without You;Levels
David Guetta|Titanium;I'm Good (Blue);When Love Takes Over;Without You
Clean Bandit|Rather Be;Symphony;Rockabye
Kygo|Firestone;It Ain't Me;Stole the Show
Alan Walker|Faded;Alone
Lost Frequencies|Reality;Are You with Me;Where Are You Now
Robin Schulz|Prayer in C;Sugar;Waves
Milky Chance|Stolen Dance
Lukas Graham|7 Years;Love Someone
James Arthur|Say You Won't Let Go;Impossible;Train Wreck
Calum Scott|You Are the Reason;Dancing on My Own
Christina Perri|A Thousand Years;Jar of Hearts;Human
Birdy|Skinny Love;People Help the People;Wings
Lana Del Rey|Summertime Sadness;Video Games;Young and Beautiful;Born to Die;Blue Jeans
Lorde|Royals;Green Light;Team
Tones and I|Dance Monkey
Meghan Trainor|All About That Bass;Dear Future Husband;Like I'm Gonna Lose You
Jessie J|Price Tag;Flashlight;Domino;Bang Bang;Masterpiece
Ellie Goulding|Love Me Like You Do;Burn;Lights;How Long Will I Love You
Rachel Platten|Fight Song;Stand by You
Ava Max|Sweet but Psycho;Kings & Queens
Bebe Rexha|Meant to Be;I'm a Mess
Rag'n'Bone Man|Human;Skin
Tom Odell|Another Love
Vance Joy|Riptide
Aloe Blacc|I Need a Dollar
Luis Fonsi|Despacito
Loreen|Euphoria;Tattoo
Måns Zelmerlöw|Heroes
Netta|Toy
Duncan Laurence|Arcade
Käärijä|Cha Cha Cha
Conchita Wurst|Rise Like a Phoenix
Rosé a Bruno Mars|APT.
BTS|Dynamite;Butter
Blackpink|How You Like That;Pink Venom;Kill This Love;Jump
Sabrina Carpenter|Espresso;Please Please Please;Taste;Manchild
Chappell Roan|Pink Pony Club;Good Luck, Babe!;Hot to Go!
Benson Boone|Beautiful Things;In the Stars;Slow It Down;Mystical Magical
Teddy Swims|Lose Control;The Door;Bad Dreams
Alex Warren|Ordinary;Carry You Home
Gracie Abrams|That's So True;I Love You, I'm Sorry
Gigi Perez|Sailor Song
Doechii|Anxiety
Lola Young|Messy
Sombr|Back to Friends;Undressed
Shaboozey|A Bar Song (Tipsy)
Noah Kahan|Stick Season;Dial Drunk
Stephen Sanchez|Until I Found You
Zach Bryan|Something in the Orange;I Remember Everything
Chris Stapleton|Tennessee Whiskey;Broken Halos
Luke Combs|Beautiful Crazy;Fast Car
Lil Nas X|Old Town Road;Montero
Glass Animals|Heat Waves
Måneskin|Beggin';Zitti e buoni;I Wanna Be Your Slave
Damiano David|Born with a Broken Heart
Raye|Escapism;Where Is My Husband!
Ruth B.|Dandelions;Lost Boy
Conan Gray|Heather;Maniac
Lizzo|About Damn Time;Good as Hell;Juice
Doja Cat|Say So;Kiss Me More;Paint the Town Red
SZA|Kill Bill;Snooze`,
rock:`AC/DC|Highway to Hell;Back in Black;Thunderstruck;You Shook Me All Night Long;T.N.T.;Hells Bells;Whole Lotta Rosie;It's a Long Way to the Top
Metallica|Nothing Else Matters;Enter Sandman;The Unforgiven;Fade to Black;One;Master of Puppets;Sad but True;Whiskey in the Jar;Turn the Page;Mama Said;The Memory Remains;For Whom the Bell Tolls;Wherever I May Roam
Guns N' Roses|Sweet Child o' Mine;November Rain;Paradise City;Welcome to the Jungle;Don't Cry;Knockin' on Heaven's Door;Patience;You Could Be Mine
Nirvana|Smells Like Teen Spirit;Come as You Are;Lithium;Heart-Shaped Box;In Bloom;About a Girl;The Man Who Sold the World;All Apologies
Pearl Jam|Alive;Black;Jeremy;Even Flow;Last Kiss
Red Hot Chili Peppers|Californication;Under the Bridge;Otherside;Scar Tissue;Can't Stop;By the Way;Snow (Hey Oh);Dani California;Give It Away
Linkin Park|In the End;Numb;Crawling;What I've Done;Faint;One Step Closer;Breaking the Habit;Somewhere I Belong;Leave Out All the Rest;Castle of Glass;The Emptiness Machine
Green Day|Boulevard of Broken Dreams;Basket Case;Good Riddance (Time of Your Life);Wake Me Up When September Ends;American Idiot;Holiday;21 Guns;When I Come Around
Foo Fighters|Everlong;The Pretender;Best of You;Learn to Fly;My Hero;Times Like These
System of a Down|Chop Suey!;Toxicity;Aerials;Lonely Day;B.Y.O.B.
Deep Purple|Smoke on the Water;Child in Time;Black Night;Highway Star;Soldier of Fortune;Perfect Strangers;Hush
Led Zeppelin|Stairway to Heaven;Whole Lotta Love;Black Dog;Rock and Roll;Immigrant Song;Kashmir;Going to California
Pink Floyd|Wish You Were Here;Another Brick in the Wall;Comfortably Numb;Money;Time;Hey You;Mother
Black Sabbath|Paranoid;Iron Man;War Pigs;Changes
Ozzy Osbourne|Crazy Train;Mama, I'm Coming Home;Dreamer;No More Tears;Perry Mason
Iron Maiden|The Trooper;Fear of the Dark;Run to the Hills;The Number of the Beast;Wasted Years;2 Minutes to Midnight
Judas Priest|Breaking the Law;Living After Midnight;Painkiller
Motörhead|Ace of Spades
Kiss|I Was Made for Lovin' You;Rock and Roll All Nite;Detroit Rock City;Beth
Aerosmith|I Don't Want to Miss a Thing;Dream On;Crazy;Cryin';Walk This Way;Jaded;Amazing;Janie's Got a Gun
Bon Jovi|It's My Life;Always;Bed of Roses;Keep the Faith;Have a Nice Day;Runaway;These Days;Thank You for Loving Me
Whitesnake|Here I Go Again;Is This Love;Fool for Your Loving
Van Halen|Jump;Runnin' with the Devil;Panama;Why Can't This Be Love
Def Leppard|Pour Some Sugar on Me;Hysteria;Love Bites
Alice Cooper|Poison;School's Out
Twisted Sister|We're Not Gonna Take It;I Wanna Rock
Rainbow|Since You Been Gone;Stargazer;Temple of the King
Dio|Holy Diver;Rainbow in the Dark
Nazareth|Love Hurts;Hair of the Dog;Dream On
Uriah Heep|Lady in Black;Easy Livin';July Morning
Steppenwolf|Born to Be Wild;Magic Carpet Ride
Lynyrd Skynyrd|Sweet Home Alabama;Simple Man;Free Bird
ZZ Top|Gimme All Your Lovin';Sharp Dressed Man;La Grange
Jimi Hendrix|Hey Joe;Purple Haze;All Along the Watchtower;Little Wing
Janis Joplin|Piece of My Heart;Mercedes Benz;Me and Bobby McGee
The Doors|Light My Fire;Riders on the Storm;Break On Through;People Are Strange;Roadhouse Blues;Hello, I Love You
The Clash|Should I Stay or Should I Go;London Calling
Ramones|Blitzkrieg Bop;I Wanna Be Sedated;Pet Sematary
Sex Pistols|Anarchy in the U.K.;God Save the Queen
The Offspring|Self Esteem;Why Don't You Get a Job?;Pretty Fly (for a White Guy);The Kids Aren't Alright;Come Out and Play
Blink-182|All the Small Things;What's My Age Again?;I Miss You;First Date
Sum 41|In Too Deep;Fat Lip;Still Waiting;Pieces
Limp Bizkit|Behind Blue Eyes;Rollin';Take a Look Around;My Way;Break Stuff
Papa Roach|Last Resort;Scars
Korn|Freak on a Leash;Falling Away from Me;Coming Undone
Slipknot|Snuff;Duality;Psychosocial;Vermilion
Disturbed|The Sound of Silence;Down with the Sickness;Stricken
Rammstein|Du hast;Sonne;Engel;Ohne dich;Mein Herz brennt;Amerika;Deutschland;Ich will;Mutter;Feuer frei!
HIM|Join Me in Death;Wicked Game;Wings of a Butterfly;The Funeral of Hearts
Nightwish|Nemo;Wish I Had an Angel;Over the Hills and Far Away;Sleeping Sun;Élan;Amaranth
Within Temptation|Ice Queen;Angels;Mother Earth;Memories
Sabaton|Primo Victoria;Ghost Division;Bismarck;The Last Stand;To Hell and Back
Volbeat|Still Counting;For Evigt;Lola Montez;Fallen
Ghost|Square Hammer;Mary on a Cross;Dance Macabre
Muse|Starlight;Supermassive Black Hole;Time Is Running Out;Uprising;Hysteria
Placebo|Every You Every Me;The Bitter End;Meds;Pure Morning
The Killers|Mr. Brightside;Somebody Told Me;Human;When You Were Young;All These Things That I've Done
Arctic Monkeys|Do I Wanna Know?;I Wanna Be Yours;R U Mine?;I Bet You Look Good on the Dancefloor;505
The White Stripes|Seven Nation Army;Fell in Love with a Girl
Kings of Leon|Use Somebody;Sex on Fire
Franz Ferdinand|Take Me Out;Do You Want To
3 Doors Down|Here Without You;Kryptonite;When I'm Gone
Creed|With Arms Wide Open;My Sacrifice;One Last Breath;Higher
Hoobastank|The Reason
Staind|It's Been Awhile;Outside
My Chemical Romance|Welcome to the Black Parade;Helena;Teenagers;I'm Not Okay (I Promise)
Fall Out Boy|Sugar, We're Goin Down;Centuries;Thnks fr th Mmrs
Paramore|Misery Business;Still into You;Ain't It Fun;The Only Exception;Decode
Panic! at the Disco|I Write Sins Not Tragedies;High Hopes;Victorious
Twenty One Pilots|Stressed Out;Ride;Heathens;Car Radio
Thirty Seconds to Mars|The Kill;Closer to the Edge;Kings and Queens;From Yesterday
Bring Me the Horizon|Can You Feel My Heart;Throne;Drown
Chris Isaak|Wicked Game;Blue Hotel
INXS|Need You Tonight;Never Tear Us Apart
Soundgarden|Black Hole Sun;Fell on Black Days
Alice in Chains|Man in the Box;Rooster;Nutshell;Would?
Stone Temple Pilots|Plush;Interstate Love Song;Creep
Rage Against the Machine|Killing in the Name
Faith No More|Easy;Epic
The Cure|Friday I'm in Love;Boys Don't Cry;Lovesong;Just Like Heaven;Lullaby
Dropkick Murphys|I'm Shipping Up to Boston
Halestorm|I Miss the Misery;Here's to Us
Evanescence|Lithium;Call Me When You're Sober`,
due:`Karel Gott a Lucie Bílá|Co sudičky přály nám
Karel Gott a Charlotte Ella Gottová|Srdce nehasnou
Karel Gott a Darinka Rolincová|Zvonky štěstí
Helena Vondráčková a Jiří Korn|Já půjdu tam a ty tam
Hana Zagorová a Petr Rezek|Asi, asi;Duhová víla;Diskohrátky
Hana Zagorová, Petr Kotvald a Standa Hložek|Můj čas;Spěchám;Jinak to nejde
Helena Vondráčková a Václav Neckář|Proč mě nikdo nemá rád
Waldemar Matuška a Helena Vondráčková|To se nikdo nedoví
Waldemar Matuška a Eva Pilarová|Ach ta láska nebeská;Tam za vodou v rákosí
Kryštof a Tomáš Klus|Cesta
Marika Gombitová a Miro Žbirka|V slepých uličkách;Nespáľme to krásne v nás
Iveta Bartošová a Petr Sepéši|Knoflíky lásky
Michal Tučný a Tomáš Linka|Rovnou, tady rovnou
Lady Gaga a Bradley Cooper|Shallow
Lady Gaga a Bruno Mars|Die with a Smile
Elton John a Kiki Dee|Don't Go Breaking My Heart
Elton John a Dua Lipa|Cold Heart
Kenny Rogers a Dolly Parton|Islands in the Stream
Sonny & Cher|I Got You Babe
Lionel Richie a Diana Ross|Endless Love
Joe Cocker a Jennifer Warnes|Up Where We Belong
Queen a David Bowie|Under Pressure
Freddie Mercury a Montserrat Caballé|Barcelona
Nick Cave a Kylie Minogue|Where the Wild Roses Grow
Robbie Williams a Nicole Kidman|Somethin' Stupid
Robbie Williams a Kylie Minogue|Kids
Andrea Bocelli a Sarah Brightman|Time to Say Goodbye
Andrea Bocelli a Céline Dion|The Prayer
Andrea Bocelli a Ed Sheeran|Perfect Symphony
Céline Dion a Peabo Bryson|Beauty and the Beast
P!nk a Nate Ruess|Just Give Me a Reason
Rihanna a Mikky Ekko|Stay
Eminem a Rihanna|Love the Way You Lie
Jay-Z a Alicia Keys|Empire State of Mind
Shawn Mendes a Camila Cabello|Señorita
Justin Bieber a The Kid Laroi|Stay
Jason Mraz a Colbie Caillat|Lucky
Zayn a Taylor Swift|I Don't Wanna Live Forever
John Travolta a Olivia Newton-John|You're the One That I Want;Summer Nights
Bill Medley a Jennifer Warnes|(I've Had) The Time of My Life
Tina Turner a Eros Ramazzotti|Cose della vita (Can't Stop Thinking of You)
Roxette|Listen to Your Heart
Chris Norman a Suzi Quatro|Stumblin' In
Zac Efron a Zendaya|Rewrite the Stars
Billie Eilish a Khalid|Lovely
Ariana Grande a John Legend|Beauty and the Beast
Evanescence a Paul McCoy|Bring Me to Life
Metallica a Marianne Faithfull|The Memory Remains`};
// Videa nalezená předem: "interpret|písnička" → id
const VIDEA={'Wohnout|Svaz českých bohémů':'TSAmBKcdujY','Karol a Kvído|Pan doktor Zub':'GBB7iCoq3BE','Karel Gott a Lucie Bílá|Co sudičky přály nám':'m5oWctV6490','Karel Gott|Ta pravá':'EN865_gFezc','Karel Gott a Lucie Vondráčková|Čas vánoční':'tVrwFUoAl5U','Karel Hašler|Ta naše písnička česká':'smVkI8gw0aQ'};
if(typeof module!=='undefined')module.exports={KAT,DATA,VIDEA};
