# PvS Karaoke
Domácí karaoke do Androidu: mikrofony → USB zvuková karta (Behringer UMC202HD) → telefon → sluchátka nebo bedny z karty. Hudbu a text dodává YouTube.

- **Katalog přes 3 200 písniček** v 15 skupinách (`app/src/main/assets/katalog.js`). Je v něm jen název a interpret, video se vybírá živě na YouTube a appka si ho u písničky zapamatuje
- **Video** hraje v oficiálním vloženém přehrávači, nic se nestahuje. Co se vkládat nesmí, pustí na stránce YouTube
- **Dva mikrofony**, každý s vlastní hlasitostí, výškami, hloubkami, vyrovnáním, potlačením šumu a efektem; společný dozvuk a ozvěna
- **Přímý odposlech**: hlas jde bez zpoždění rovnou kartou (Direct Monitor) a appka přidává jen dozvuk
- **Fronta** se střídáním zpěváků, oblíbené, naposledy zpívané, vlastní videa přes Sdílet z YouTube
- **Body** pro zábavu: čistota tónů proti půltónům a kolik se zpívalo. Melodii písničky appka nezná

## Kde co je
- `app/src/main/cpp/hlas.h` zpracování hlasu, `native.cpp` napojení na Android (Oboe)
- `app/src/main/java/…/Okno.java` okno s YouTube, `MainActivity.java` most mezi stránkou a telefonem
- `app/src/main/assets/app.js` ovládání
- Testy: `g++ -std=c++17 -O2 test/unit.cpp -o /tmp/unit && /tmp/unit`, `node test/katalog.js`, `python3 test/ui.py`

## Sestavení a podpis
APK sestaví GitHub Actions po každé změně větve `main`. Bez klíče v tajných nastaveních (`KLIC_BASE64`, `KLIC_HESLO`, alias `studio`) vyjde jen předběžná verze a trvalým klíčem ji podepíše a zveřejní `tools/podepsat.sh`. Klíč do repozitáře nepatří.

## Licence
Kód je pod GPL v3 (soubor LICENSE), navazuje na Aparátové studio. Knihovna [Oboe](https://github.com/google/oboe) (Apache 2.0), písmo [Archivo](https://github.com/Omnibus-Type/Archivo) (OFL).
